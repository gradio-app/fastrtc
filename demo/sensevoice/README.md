# Local captions with SenseVoice

Get a line of text after each pause in Mandarin, Cantonese, Japanese, Korean
or English. The demo uses [FunASR](https://github.com/modelscope/FunASR)
on CPU. It sends no audio to a transcription API.

From `demo/sensevoice`, in a fresh Python 3.11 or 3.12 environment, run

```bash
python -m pip install -r requirements.txt
python app.py
```

Open the local URL, allow microphone access, and speak a short sentence.
The first start downloads SenseVoiceSmall from ModelScope and Silero VAD
from Hugging Face. Pass `--model /path/to/SenseVoiceSmall` to use an existing
checkpoint. For a first microphone test use localhost. A remote browser
needs HTTPS and may need a TURN server.

## Try a recording first

```bash
curl -fL https://raw.githubusercontent.com/modelscope/FunASR/main/web-pages/product-site/assets/audio/speech-sample.wav -o sample.wav
python app.py --file sample.wav
```

Look for `欢迎大家来体验达摩院推出的语音识别模型。` in the terminal.
File mode runs the same recognizer once, without WebRTC or pause detection.

## Use it with your own handler

```python
from app import SenseVoiceSTT
from fastrtc import AdditionalOutputs

recognizer = SenseVoiceSTT()


def captions(audio):
    yield AdditionalOutputs(recognizer.stt(audio))
```

The adapter takes `(sample_rate, samples)` with mono or channels-first
`int16` or `float32` samples. It downmixes, resamples to 16 kHz and strips
the model's language and audio event markers. The demo splits continuous
speech at 30 seconds. Captions are utterance-level, so text appears after
a pause or a split.
