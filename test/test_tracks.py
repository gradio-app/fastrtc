from unittest.mock import MagicMock

import numpy as np
import pytest
from fastrtc.tracks import ServerToClientAudio, ServerToClientVideo, VideoCallback
from fastrtc.utils import Context, WebRTCData

FRAME = np.zeros((2, 2, 3), dtype=np.uint8)


def _video_callback() -> VideoCallback:
    return VideoCallback(
        track=MagicMock(), event_handler=lambda *a: a, context=Context("abc")
    )


@pytest.mark.parametrize(
    "inputs, expected",
    [
        # set_input_gradio passes only the extra inputs when the value is a webrtc id
        ([], [FRAME]),
        ([0.3], [FRAME, 0.3]),
    ],
)
def test_video_handler_receives_the_frame_and_every_input(inputs, expected):
    callback = _video_callback()
    callback.set_args(inputs)
    args = callback.add_frame_to_payload(callback.latest_args, FRAME)
    assert len(args) == len(expected)
    assert args[0] is FRAME
    assert args[1:] == expected[1:]


def test_video_handler_keeps_a_webrtc_data_value():
    callback = _video_callback()
    value = WebRTCData(webrtc_id="abc", textbox="")
    callback.set_args([value, 0.3])
    assert callback.latest_args == [value, 0.3]


@pytest.mark.parametrize("track_cls", [ServerToClientVideo, ServerToClientAudio])
def test_receive_mode_handler_gets_every_input(track_cls):
    track = track_cls(event_handler=lambda *a: iter([]), context=Context("abc"))
    track.set_args(["first", "second"])
    # receive-mode tracks call the handler with latest_args[1:]
    assert track.latest_args[1:] == ["first", "second"]
