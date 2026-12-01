from fastrtc import WebRTC
from fastrtc.utils import WebRTCData, WebRTCModel


def test_preprocess_without_a_value_returns_none():
    """Gradio 6 preprocesses a component with no value yet as None."""
    assert WebRTC(modality="audio", mode="send-receive").preprocess(None) is None


def test_preprocess_returns_the_webrtc_id():
    component = WebRTC(modality="audio", mode="send-receive")
    payload = WebRTCModel(WebRTCData(webrtc_id="abc", textbox=""))
    assert component.preprocess(payload) == "abc"
    assert component.preprocess(WebRTCModel("xyz")) == "xyz"
