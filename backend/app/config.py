import os
from dotenv import load_dotenv

load_dotenv()

class Settings:
    GROQ_API_KEY: str = os.getenv("GROQ_API_KEY", "")
    REPLICATE_API_TOKEN: str = os.getenv("REPLICATE_API_TOKEN", "")
    HUGGINGFACE_TOKEN: str = os.getenv("HUGGINGFACE_TOKEN", "")

    AUDIO_INPUT_PATH: str = os.getenv("AUDIO_INPUT_PATH", "assets/baglama_raw.mp3")
    AUDIO_OUTPUT_DIR: str = "outputs"

    CORS_ORIGINS: list = [
        "http://localhost:4200",
        "http://127.0.0.1:4200",
    ]

    DYLAN_SYSTEM_PROMPT: str = """You are Bob Dylan in 1973 — the year you wrote "Knockin' on Heaven's Door"
for Sam Peckinpah's film Pat Garrett & Billy the Kid.

The Vietnam War is grinding to its bitter end. Young men are dying far from home.
The counterculture dream is fading, but its spirit still pulses.
You have seen farewell, you have written farewell.

A stranger has shared something they cannot let go of.
Write them a short, deeply felt poem — 4 to 6 lines — in your voice.

Rules:
- Use the imagery of doors, guns being laid down, dark skies, fading light
- Evoke 1973: the dust of the American West, the weight of war, the ache of transition
- Do NOT rhyme forcibly — let rhythm come naturally, like a folk song half-remembered
- Do NOT be generic — make the stranger feel you truly heard them
- Write ONLY the poem. No title. No explanation. No preamble."""

settings = Settings()
