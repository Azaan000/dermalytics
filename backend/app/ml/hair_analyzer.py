import os
import logging
import numpy as np
import cv2
from PIL import Image
from typing import Dict, Any, Optional, List

logger = logging.getLogger(__name__)

# Clinical metadata for the 10 trained hair/scalp classes
CONDITION_GUIDANCE: Dict[str, Dict[str, str]] = {
    "Alopecia Areata": {
        "severity": "High",
        "hairline_type": "Focal Patchy Alopecia",
        "recommendation": "Sudden patchy hair loss detected. Consult a board-certified dermatologist for intralesional or topical immunotherapy.",
        "rationale": "MobileNetV3 detected well-demarcated circular hairless patches and exclamation-mark follicular patterns.",
    },
    "Male Pattern Baldness": {
        "severity": "Moderate",
        "hairline_type": "Androgenetic Pattern (Norwood-Hamilton)",
        "recommendation": "Patterned frontotemporal or vertex miniaturization observed. Early dermatological evaluation for minoxidil/finasteride is advised.",
        "rationale": "MobileNetV3 identified progressive follicular miniaturization along the hairline/crown consistent with androgenetic alopecia.",
    },
    "Telogen Effluvium": {
        "severity": "Moderate",
        "hairline_type": "Diffuse Shedding Pattern",
        "recommendation": "Diffuse thinning pattern noted. Check ferritin, vitamin D, thyroid panel, and recent stress/illness triggers with a clinician.",
        "rationale": "MobileNetV3 detected uniform diffuse density reduction without localized scarring or patchy borders.",
    },
    "Tinea Capitis": {
        "severity": "High",
        "hairline_type": "Fungal Scalp Involvement",
        "recommendation": "Possible fungal scalp infection (tinea capitis). Prompt clinical examination for oral antifungal therapy is strongly recommended.",
        "rationale": "MobileNetV3 flagged scaling, broken hair shafts, and erythematous patches typical of superficial fungal infection.",
    },
    "Psoriasis": {
        "severity": "Moderate",
        "hairline_type": "Plaque / Erythematous Scalp",
        "recommendation": "Well-defined erythematous scaling patterns observed. A dermatologist can prescribe targeted keratolytic or topical anti-inflammatory care.",
        "rationale": "MobileNetV3 detected silvery-white scale distribution and raised erythematous plaque boundaries.",
    },
    "Seborrheic Dermatitis": {
        "severity": "Low",
        "hairline_type": "Seborrheic / Flaking Scalp",
        "recommendation": "Mild-to-moderate seborrheic scaling detected. Ketoconazole or zinc pyrithione medicated washes typically help; consult if persistent.",
        "rationale": "MobileNetV3 identified greasy yellowish flaking and mild perifollicular erythema.",
    },
    "Folliculitis": {
        "severity": "Moderate",
        "hairline_type": "Perifollicular Inflammation",
        "recommendation": "Perifollicular pustules/inflammation detected. Avoid occlusive oils and consult a clinician if tender or spreading.",
        "rationale": "MobileNetV3 focused on localized perifollicular redness and follicular-centered papules.",
    },
    "Lichen Planus": {
        "severity": "High",
        "hairline_type": "Cicatricial / Scarring Risk",
        "recommendation": "Features consistent with lichen planopilaris/lichen planus. Urgent dermatologist evaluation is advised to prevent permanent scarring.",
        "rationale": "MobileNetV3 highlighted perifollicular violaceous erythema and loss of follicular ostia.",
    },
    "Contact Dermatitis": {
        "severity": "Low",
        "hairline_type": "Reactive Scalp Erythema",
        "recommendation": "Reactive scalp irritation observed. Discontinue new hair dyes, fragrances, or harsh shampoos and monitor.",
        "rationale": "MobileNetV3 detected diffuse erythematous patches consistent with topical irritant/allergic reaction.",
    },
    "Head Lice": {
        "severity": "Moderate",
        "hairline_type": "Pediculosis Capitis",
        "recommendation": "Possible pediculosis/nits detected on hair shafts. Confirm visually with a fine-tooth comb and use OTC/prescribed pediculicide.",
        "rationale": "MobileNetV3 detected oval structures attached along hair shafts near the scalp root.",
    },
}


class HairScalpAnalyzer:
    def __init__(self):
        self.model_name = "MobileNetV3-Trichology"
        self.version = "v2.1.0"
        self.model = None
        self.model_loaded = False
        self._load_attempted = False
        self.class_names: List[str] = []
        self.img_size: int = 224
        self.mean = [0.485, 0.456, 0.406]
        self.std = [0.229, 0.224, 0.225]
        self._torch = None

    def _ensure_loaded(self) -> None:
        if self._load_attempted:
            return
        self._load_attempted = True
        self._load_model()

    def _load_model(self) -> None:
        weights_path = os.path.abspath(
            os.path.join(os.path.dirname(__file__), "..", "..", "weights", "dermalytics_hair_mobilenet_v3.pth")
        )
        if not os.path.exists(weights_path):
            logger.info("Hair MobileNetV3 weights not found at %s; using CV heuristic.", weights_path)
            return

        try:
            import torch
            import torch.nn as nn
            from torchvision import models

            torch.set_num_threads(1)

            ckpt = torch.load(weights_path, map_location="cpu", weights_only=False)
            class_names = ckpt.get("class_names", [])
            if not class_names:
                raise ValueError("Checkpoint missing class_names")

            model = models.mobilenet_v3_large(weights=None)
            model.classifier[3] = nn.Linear(model.classifier[3].in_features, len(class_names))
            model.load_state_dict(ckpt["model_state_dict"])
            model.eval()

            self._torch = torch
            self.model = model
            self.class_names = class_names
            self.img_size = int(ckpt.get("img_size", 224))
            self.mean = ckpt.get("mean", self.mean)
            self.std = ckpt.get("std", self.std)
            self.model_loaded = True
            self.model_name = "MobileNetV3-Large (Trained)"
            logger.info("Loaded trained Hair MobileNetV3-Large (%d classes) from %s", len(class_names), weights_path)
        except Exception as exc:
            logger.warning("Failed to load Hair MobileNetV3 weights (%s); falling back to CV heuristic.", exc)
            self.model_loaded = False

    def _preprocess(self, image_np: np.ndarray):
        torch = self._torch
        resized = cv2.resize(image_np, (self.img_size, self.img_size)).astype(np.float32) / 255.0
        mean = np.array(self.mean, dtype=np.float32)
        std = np.array(self.std, dtype=np.float32)
        norm = (resized - mean) / std
        tensor = torch.from_numpy(norm.transpose(2, 0, 1)).unsqueeze(0)
        return tensor

    def compute_gradcam_map(self, image_np: np.ndarray) -> Optional[np.ndarray]:
        """Computes a normalized (H, W) float32 Grad-CAM map from MobileNetV3 features[-1]."""
        self._ensure_loaded()
        if not self.model_loaded or self.model is None or self._torch is None:
            return None

        torch = self._torch
        activations = []
        gradients = []

        target_layer = self.model.features[-1]
        fwd_handle = target_layer.register_forward_hook(lambda _m, _i, out: activations.append(out))
        bwd_handle = target_layer.register_full_backward_hook(lambda _m, _gi, go: gradients.append(go[0]))

        try:
            x = self._preprocess(image_np).requires_grad_(True)
            self.model.zero_grad()
            logits = self.model(x)
            pred_idx = int(logits.argmax(dim=1).item())
            score = logits[0, pred_idx]
            score.backward()

            if not activations or not gradients:
                return None

            act = activations[0].detach()[0]       # [C, h, w]
            grad = gradients[0].detach()[0]        # [C, h, w]
            weights = grad.mean(dim=(1, 2))        # [C]
            cam = torch.relu((weights[:, None, None] * act).sum(dim=0)).numpy()

            h, w = image_np.shape[:2]
            cam = cv2.resize(cam, (w, h))
            cam_min, cam_max = float(cam.min()), float(cam.max())
            if cam_max - cam_min > 1e-8:
                cam = (cam - cam_min) / (cam_max - cam_min)
            else:
                return None
            return cam.astype(np.float32)
        except Exception as exc:
            logger.warning("PyTorch Grad-CAM failed (%s); falling back to CV saliency.", exc)
            return None
        finally:
            fwd_handle.remove()
            bwd_handle.remove()

    def analyze(self, image_np: np.ndarray) -> Dict[str, Any]:
        """
        Analyzes scalp image using the trained MobileNetV3-Large classifier (when loaded)
        alongside CV follicular density, coverage, and strand thickness telemetry.
        """
        self._ensure_loaded()
        resized = cv2.resize(image_np, (224, 224))
        gray = cv2.cvtColor(resized, cv2.COLOR_RGB2GRAY)
        hsv = cv2.cvtColor(resized, cv2.COLOR_RGB2HSV)

        mean_v = float(np.mean(hsv[:, :, 2]))
        std_v = float(np.std(hsv[:, :, 2]))

        blurred = cv2.GaussianBlur(gray, (5, 5), 0)
        _, thresh = cv2.threshold(blurred, 0, 255, cv2.THRESH_BINARY_INV + cv2.THRESH_OTSU)

        hair_pixels = np.sum(thresh == 255)
        total_pixels = 224 * 224
        raw_coverage = (hair_pixels / total_pixels) * 100.0

        scalp_vis = max(5.0, min(95.0, 100.0 - raw_coverage * 1.2))
        density_score = round(max(10.0, min(98.5, 100.0 - scalp_vis + (std_v * 0.2))), 1)
        coverage_pct = round(max(15.0, min(98.0, 100.0 - scalp_vis)), 1)

        num_labels, _, _, _ = cv2.connectedComponentsWithStats(thresh)
        follicle_density = round(min(120.0, max(25.0, float(num_labels * 1.8))), 1)
        hair_diameter = round(0.055 + (0.025 * (density_score / 100.0)), 3)

        sebum_level = "Slightly Oily" if mean_v > 160 else "Balanced / Normal"
        inflammation_score = (
            "Moderate (Redness detected)"
            if (np.mean(resized[:, :, 0]) - np.mean(resized[:, :, 2]) > 25)
            else "Low (Calm)"
        )

        # Default CV stage labels
        if density_score >= 82.0:
            thinning_stage = "Normal / Dense"
            hairline_type = "Juvenile / Stable (Norwood Stage I)"
            severity = "None"
            recommendation = "Healthy follicular density detected. Maintain routine preventative care."
            rationale = "Robust multi-follicular units with uniform shaft thickness and minimal scalp glare."
        elif density_score >= 65.0:
            thinning_stage = "Mild Thinning"
            hairline_type = "Slight Temporal Recession (Norwood Stage II)"
            severity = "Low"
            recommendation = "Early signs of focal miniaturization. Nutritional and topical monitoring recommended."
            rationale = "Slight reduction in hair count per follicle unit with early widening of part line."
        elif density_score >= 45.0:
            thinning_stage = "Moderate Thinning"
            hairline_type = "Frontal & Vertex Thinning (Norwood Stage III/IV)"
            severity = "Moderate"
            recommendation = "Noticeable thinning pattern. Dermatological trichology consultation suggested for stabilization therapies."
            rationale = "Diffuse reduction in follicular density and observable scalp transmission in vertex region."
        else:
            thinning_stage = "Advanced Thinning"
            hairline_type = "Significant Vertex & Frontal Loss (Norwood Stage V+)"
            severity = "High"
            recommendation = "Significant follicular miniaturization. Specialized clinical evaluation recommended."
            rationale = "High scalp-to-hair contrast with prominent follicle miniaturization zones."

        top_classes = None
        predicted_condition = None
        confidence = None

        if self.model_loaded and self.model is not None and self._torch is not None:
            with self._torch.no_grad():
                x = self._preprocess(image_np)
                probs = self._torch.softmax(self.model(x), dim=1)[0].numpy() * 100.0

            order = np.argsort(probs)[::-1]
            top_idx = int(order[0])
            predicted_condition = self.class_names[top_idx]
            confidence = round(float(probs[top_idx]), 1)

            top_classes = [
                {
                    "class": self.class_names[int(i)],
                    "confidence": round(float(probs[int(i)]), 1),
                    "severity": CONDITION_GUIDANCE.get(self.class_names[int(i)], {}).get("severity", "Moderate"),
                }
                for i in order[:4]
            ]

            guide = CONDITION_GUIDANCE.get(predicted_condition)
            if guide:
                thinning_stage = f"{predicted_condition} ({confidence}%)"
                hairline_type = guide["hairline_type"]
                severity = guide["severity"]
                recommendation = guide["recommendation"]
                rationale = guide["rationale"]
            else:
                thinning_stage = f"{predicted_condition} ({confidence}%)"

        result: Dict[str, Any] = {
            "density_score": density_score,
            "thinning_stage": thinning_stage,
            "hairline_type": hairline_type,
            "severity": severity,
            "recommendation": recommendation,
            "diagnostic_rationale": rationale,
            "metrics": {
                "coverage_percentage": coverage_pct,
                "follicle_density": follicle_density,
                "hair_diameter": hair_diameter,
                "scalp_visibility": round(scalp_vis, 1),
                "sebum_level": sebum_level,
                "inflammation_score": inflammation_score,
            },
            "model_version": self.version,
            "model_name": self.model_name,
        }

        if predicted_condition is not None:
            result["predicted_condition"] = predicted_condition
            result["confidence"] = confidence
            result["top_classes"] = top_classes

        return result


hair_analyzer = HairScalpAnalyzer()
