from fastrtc.reply_on_stopwords import ReplyOnStopWords


class FakeModel:
    def vad(self, audio, options):
        return 0.0, []

    def warmup(self):
        pass


def test_stop_word_detection_ignores_punctuation_in_configured_words(monkeypatch):
    monkeypatch.setattr(
        "fastrtc.reply_on_stopwords.get_stt_model", lambda model: object()
    )
    handler = ReplyOnStopWords(
        lambda audio: iter(()), ["stop.", "thank  you"], model=FakeModel()
    )
    assert handler.stop_word_detected("Okay, stop. please")
    assert handler.stop_word_detected("thank you")
