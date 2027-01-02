---
title: YOLOE Real-Time Detection & Segmentation
emoji: 👁️
colorFrom: purple
colorTo: red
sdk: gradio
sdk_version: 5.16.0
app_file: app.py
pinned: false
license: mit
short_description: Real-time open-vocabulary detection and segmentation with YOLOE
tags: [webrtc, websocket, gradio, secret|TWILIO_ACCOUNT_SID, secret|TWILIO_AUTH_TOKEN]
---

# YOLOE Real-Time Detection & Segmentation

A real-time webcam demo of [YOLOE](https://github.com/THU-MIG/yoloe) ("Real-Time Seeing Anything"),
an open-vocabulary object detection and instance segmentation model, streamed with
[FastRTC](https://fastrtc.org/).

Type any comma-separated list of objects into the **Classes to detect** box (for example
`person, bus`, `dog, cat, skateboard`, or `coffee cup, laptop`) and YOLOE will find and
segment them in your webcam feed in real time. You can tune the confidence threshold and
toggle the segmentation masks on or off.

YOLOE encodes the class names with its text prompt encoder (`model.get_text_pe`) and sets
them on the model (`model.set_classes`); the demo caches the embeddings and only recomputes
them when the prompt changes. Frames are processed by Ultralytics `YOLOE`
(`yoloe-11s-seg.pt`), which returns both bounding boxes and instance masks.

## Running locally

```bash
pip install -r requirements.txt
python app.py
# then open http://localhost:7860
```

Or use the built-in Gradio UI:

```bash
MODE=UI python app.py
```

From the repository root you can also mount the FastAPI app with uvicorn:

```bash
uvicorn demo.yoloe.app:app --port 7860
```

The first run downloads the `yoloe-11s-seg.pt` checkpoint and the MobileCLIP text encoder
used for text prompts. A CUDA GPU is recommended for higher frame rates; on CPU the demo
skips frames while inference is running so the video stays responsive.

## Notes

- The `-seg` model performs both detection and segmentation. Uncheck **Show segmentation
  masks** if you only need bounding boxes.
- If an object you expect is missing, try a lower confidence threshold (e.g. `0.15`) or a
  more specific/descriptive class name.
- Model links: [YOLOE paper](https://arxiv.org/abs/2503.07465),
  [THU-MIG/YOLOE](https://github.com/THU-MIG/yoloe),
  [original YOLOE Space](https://huggingface.co/spaces/jameslahm/yoloe).
