import asyncio

import pytest
from aiortc import AudioStreamTrack
from fastrtc.tracks import AsyncStreamHandler, AudioCallback
from fastrtc.utils import Context


class StartupTrackingHandler(AsyncStreamHandler):
    async def receive(self, frame):
        pass

    async def emit(self):
        return None

    async def start_up(self):
        pass

    def copy(self):
        return self


@pytest.mark.asyncio
async def test_audio_startup_runs_without_data_channel():
    callback = AudioCallback(
        AudioStreamTrack(),
        event_handler=StartupTrackingHandler(),
        context=Context(webrtc_id="test"),
    )

    await callback.start()

    assert callback.has_started
    assert callback.channel is None
    assert callback.start_up_task.get_coro().__name__ == "start_up"

    callback.thread_quit.set()
    for task in (
        callback.start_up_task,
        callback.decode_task,
        callback.process_input_task,
    ):
        task.cancel()
    await asyncio.gather(
        callback.start_up_task,
        callback.decode_task,
        callback.process_input_task,
        return_exceptions=True,
    )
