from pydantic import BaseModel
from enum import Enum

class JobStatus(str, Enum):
    PENDING = "pending"
    PROCESSING = "processing"
    READY = "ready"
    ERROR = "error"

class AudioJob(BaseModel):
    job_id: str
    status: JobStatus
    audio_url: str | None = None
    error: str | None = None

class AudioProcessRequest(BaseModel):
    style_prompt: str = (
        "psychedelic 70s rock, reverb heavy, melancholic, foggy, "
        "saz baglama instrument, minor key, slow tempo, cinematic"
    )
