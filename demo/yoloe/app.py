import json
from pathlib import Path

import gradio as gr
from fastapi import FastAPI
from fastapi.responses import HTMLResponse
from fastrtc import Stream, VideoStreamHandler, get_twilio_turn_credentials
from gradio.utils import get_space
from pydantic import BaseModel, Field

try:
    from demo.yoloe.inference import DEFAULT_CLASSES, YOLOEDetector
except (ImportError, ModuleNotFoundError):
    from inference import DEFAULT_CLASSES, YOLOEDetector


cur_dir = Path(__file__).parent

model = YOLOEDetector("yoloe-11s-seg.pt")


def detection(
    image,
    classes: str = DEFAULT_CLASSES,
    conf_threshold: float = 0.25,
    show_masks: bool = True,
):
    return model.predict(image, classes, conf_threshold, show_masks)


stream = Stream(
    handler=VideoStreamHandler(detection, skip_frames=True),
    modality="video",
    mode="send-receive",
    additional_inputs=[
        gr.Textbox(
            value=DEFAULT_CLASSES,
            label="Classes to detect (comma-separated)",
            placeholder="person, bus, dog",
            info="YOLOE is open-vocabulary: type any objects you want to find.",
        ),
        gr.Slider(
            minimum=0,
            maximum=1,
            step=0.01,
            value=0.25,
            label="Confidence Threshold",
        ),
        gr.Checkbox(value=True, label="Show segmentation masks"),
    ],
    additional_outputs=[
        gr.Markdown(
            """
            # YOLOE Real-Time Detection & Segmentation
            **Open-vocabulary detection and segmentation, powered by [FastRTC](https://fastrtc.org/)**
            """
        )
    ],
    additional_outputs_handler=lambda _: _,
    rtc_configuration=get_twilio_turn_credentials() if get_space() else None,
    concurrency_limit=2 if get_space() else None,
)

app = FastAPI()

stream.mount(app)


@app.get("/")
async def _():
    rtc_config = get_twilio_turn_credentials() if get_space() else None
    html_content = (cur_dir / "index.html").read_text()
    html_content = html_content.replace("__RTC_CONFIGURATION__", json.dumps(rtc_config))
    return HTMLResponse(content=html_content)


class InputData(BaseModel):
    webrtc_id: str
    classes: str = DEFAULT_CLASSES
    conf_threshold: float = Field(ge=0, le=1)
    show_masks: bool = True


@app.post("/input_hook")
async def _(data: InputData):
    stream.set_input(data.webrtc_id, data.classes, data.conf_threshold, data.show_masks)


if __name__ == "__main__":
    import os

    if (mode := os.getenv("MODE")) == "UI":
        stream.ui.launch(server_port=7860)
    elif mode == "PHONE":
        stream.fastphone(host="0.0.0.0", port=7860)
    else:
        import uvicorn

        uvicorn.run(app, host="0.0.0.0", port=7860)
