import asyncio

import pytest
from aiortc import AudioStreamTrack
from fastrtc.tracks import AsyncStreamHandler, AudioCallback
from fastrtc.utils import Context


class StartupTrackingHandler(AsyncStreamHandler):
    def __init__(self):
        super().__init__()
        self.started = asyncio.Event()

    async def start_up(self):
        self.started.set()

    async def receive(self, frame):
        pass

    async def emit(self):
        return None

    def copy(self):
        return StartupTrackingHandler()


@pytest.mark.asyncio
async def test_audio_startup_runs_without_data_channel():
    handler = StartupTrackingHandler()
    callback = AudioCallback(
        AudioStreamTrack(), event_handler=handler, context=Context(webrtc_id="test")
    )

    await callback.start()
    await asyncio.wait_for(callback.event_handler.started.wait(), timeout=1)

    callback.stop()
    for task in (
        callback.start_up_task,
        callback.decode_task,
        callback.process_input_task,
    ):
        task.cancel()

    assert callback.event_handler.started.is_set()
