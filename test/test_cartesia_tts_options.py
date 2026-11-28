from types import SimpleNamespace

from fastrtc.text_to_speech.tts import CartesiaTTSModel, CartesiaTTSOptions


class _FakeTTS:
    def __init__(self):
        self.kwargs = None

    def bytes(self, **kwargs):
        self.kwargs = kwargs

        async def chunks():
            for chunk in ():
                yield chunk

        return chunks()


async def test_stream_tts_uses_model_and_language_options():
    model = object.__new__(CartesiaTTSModel)
    fake_tts = _FakeTTS()
    model.client = SimpleNamespace(tts=fake_tts)
    options = CartesiaTTSOptions(model="sonic-3", language="fr", voice="custom")

    async for _ in model.stream_tts("Bonjour.", options):
        pass

    assert fake_tts.kwargs["model_id"] == "sonic-3"
    assert fake_tts.kwargs["language"] == "fr"
