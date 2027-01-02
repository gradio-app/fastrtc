"""YOLOE inference wrapper for text-prompted detection and segmentation."""

from __future__ import annotations

import threading

import numpy as np
from ultralytics import YOLOE

DEFAULT_CLASSES = "person, bus"


def parse_classes(classes: str | list[str]) -> list[str]:
    """Normalize a comma-separated prompt (or sequence of names) into unique class names."""
    if isinstance(classes, str):
        candidates = classes.split(",")
    else:
        candidates = list(classes)
    parsed: list[str] = []
    for candidate in candidates:
        name = candidate.strip()
        if name and name not in parsed:
            parsed.append(name)
    return parsed


class YOLOEDetector:
    """Thread-safe wrapper around Ultralytics YOLOE.

    YOLOE is an open-vocabulary detection and segmentation model: class names are
    supplied as text prompts (e.g. ``"person, bus"``) and encoded with the model's
    text encoder. The prompt embeddings are cached and only recomputed when the
    prompt changes.
    """

    def __init__(self, model_path: str = "yoloe-11s-seg.pt", imgsz: int = 640) -> None:
        self.model = YOLOE(model_path)
        self.imgsz = imgsz
        self._classes: list[str] = []
        self._lock = threading.Lock()

    def _set_classes(self, classes: list[str]) -> None:
        """Set the active text prompt classes. The caller must hold ``self._lock``."""
        if classes == self._classes:
            return
        embeddings = self.model.get_text_pe(classes)
        self.model.set_classes(classes, embeddings)
        self._classes = classes

    def predict(
        self,
        image: np.ndarray,
        classes: str | list[str] = DEFAULT_CLASSES,
        conf_threshold: float = 0.25,
        show_masks: bool = True,
    ) -> np.ndarray:
        """Detect and segment objects matching ``classes`` in a BGR image.

        Args:
            image: BGR frame, as delivered by FastRTC's video stream.
            classes: Comma-separated class names or a sequence of class names.
            conf_threshold: Minimum confidence score in [0, 1].
            show_masks: Whether to draw segmentation masks for ``-seg`` models.

        Returns:
            The annotated BGR frame.
        """
        class_list = parse_classes(classes)
        if not class_list:
            # Nothing to look for: return the frame untouched.
            return image

        with self._lock:
            self._set_classes(class_list)
            result = self.model.predict(
                source=image,
                conf=float(conf_threshold),
                imgsz=self.imgsz,
                verbose=False,
            )[0]
            return result.plot(masks=show_masks)
