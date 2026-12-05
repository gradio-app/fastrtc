import asyncio
import threading

import numpy as np
from fastrtc import ReplyOnPause

RATE = 16_000
FRAME = 1_600  # 0.1 s


class LoudnessVad:
    """Counts every non-zero sample as speech, so a test decides exactly when the user talks."""

    def vad(self, audio, options):
        rate, array = audio
        return float(np.count_nonzero(array)) / rate, []

    def warmup(self):
        pass


def frames(seconds: float, speech: bool):
    value = 1000 if speech else 0
    return [
        (RATE, np.full((1, FRAME), value, dtype=np.int16))
        for _ in range(round(seconds * RATE / FRAME))
    ]


def replying_handler(can_interrupt: bool = True):
    """A handler in the middle of a reply: the generator has produced its first chunk."""
    calls = []

    def reply(audio):
        calls.append(audio)
        for _ in range(100):
            yield (24_000, np.zeros((1, 2_400), dtype=np.int16))

    handler = ReplyOnPause(reply, model=LoudnessVad(), can_interrupt=can_interrupt)
    cleared = []
    handler._clear_queue = lambda: cleared.append(True)
    handler.trigger_response()
    assert handler.emit() is not None
    assert handler.state.responding
    return handler, cleared, calls


def test_speech_interrupts_the_reply_while_the_user_is_still_talking():
    handler, cleared, _ = replying_handler()
    for frame in frames(1.2, speech=True):
        handler.receive(frame)
    assert cleared, (
        "the playback queue is still full while the user talks over the reply"
    )
    assert handler.generator is None
    assert not handler.state.responding
    assert handler.emit() is None, "no new reply before the user stops"


def test_the_reply_to_the_interruption_gets_the_whole_utterance():
    handler, _, calls = replying_handler()
    for frame in frames(1.2, speech=True) + frames(0.6, speech=False):
        handler.receive(frame)
    assert handler.event.is_set()
    assert handler.emit() is not None
    _, audio = calls[-1]
    assert np.count_nonzero(audio) / RATE >= 1.2


def test_without_can_interrupt_speech_does_not_stop_the_reply():
    handler, cleared, _ = replying_handler(can_interrupt=False)
    for frame in frames(1.2, speech=True) + frames(0.6, speech=False):
        handler.receive(frame)
    assert not cleared
    assert handler.generator is not None
    assert handler.emit() is not None


def test_a_chunk_produced_while_the_user_interrupts_is_dropped():
    """emit() runs in a worker thread; the user starts talking while the generator is producing a chunk."""
    producing, release = threading.Event(), threading.Event()
    closed = []

    def reply(audio):
        try:
            yield (24_000, np.zeros((1, 2_400), dtype=np.int16))
            producing.set()
            release.wait(5)
            yield (
                24_000,
                np.ones((1, 48_000), dtype=np.int16),
            )  # a whole sentence of audio
        finally:
            closed.append(True)

    handler = ReplyOnPause(reply, model=LoudnessVad(), can_interrupt=True)
    cleared = []
    handler._clear_queue = lambda: cleared.append(True)
    handler.trigger_response()
    assert handler.emit() is not None

    result = []
    worker = threading.Thread(target=lambda: result.append(handler.emit()))
    worker.start()
    assert producing.wait(5)
    for frame in frames(1.2, speech=True):
        handler.receive(frame)
    release.set()
    worker.join(5)

    assert cleared
    assert result == [None], (
        "the chunk produced during the interruption would be played"
    )
    assert closed, "the interrupted generator is left open"
    assert handler.state.started_talking, "the user's new turn is kept"


def test_an_async_reply_is_interrupted_too():
    """Async reply functions (e.g. realtime APIs) are advanced on the event loop, not in the worker thread."""
    loop = asyncio.new_event_loop()
    runner = threading.Thread(target=loop.run_forever, daemon=True)
    runner.start()
    closed = []

    async def reply(audio):
        try:
            for _ in range(100):
                yield (24_000, np.zeros((1, 2_400), dtype=np.int16))
        finally:
            closed.append(True)

    try:
        handler = ReplyOnPause(reply, model=LoudnessVad(), can_interrupt=True)
        handler._loop = loop
        cleared = []
        handler._clear_queue = lambda: cleared.append(True)
        handler.trigger_response()
        assert handler.emit() is not None
        for frame in frames(1.2, speech=True):
            handler.receive(frame)
        assert cleared
        assert handler.generator is None
        assert closed, "the async generator is left open"
        assert handler.emit() is None
    finally:
        loop.call_soon_threadsafe(loop.stop)
        runner.join(5)
