import uuid
import shutil
from pathlib import Path

from app.config import settings
from app.models.audio_job import AudioJob, JobStatus

_jobs: dict[str, AudioJob] = {}


def create_job() -> AudioJob:
    job_id = str(uuid.uuid4())
    job = AudioJob(job_id=job_id, status=JobStatus.PENDING)
    _jobs[job_id] = job
    return job


def get_job(job_id: str) -> AudioJob | None:
    return _jobs.get(job_id)


async def process_audio_async(job_id: str, style_prompt: str) -> None:
    job = _jobs.get(job_id)
    if not job:
        return

    job.status = JobStatus.PROCESSING
    _jobs[job_id] = job

    try:
        input_path = Path(settings.AUDIO_INPUT_PATH)
        if not input_path.exists():
            raise FileNotFoundError(f"Ses dosyası bulunamadı: {input_path}")

        output_dir = Path(settings.AUDIO_OUTPUT_DIR)
        output_dir.mkdir(exist_ok=True)

        # Uzantıyı koru (mp3 veya wav)
        suffix = input_path.suffix
        output_path = output_dir / f"{job_id}{suffix}"

        shutil.copy2(input_path, output_path)

        job.status = JobStatus.READY
        job.audio_url = f"/api/audio/file/{job_id}{suffix}"

    except Exception as exc:
        job.status = JobStatus.ERROR
        job.error = str(exc)

    _jobs[job_id] = job


def get_output_path(filename: str) -> Path:
    return Path(settings.AUDIO_OUTPUT_DIR) / filename
