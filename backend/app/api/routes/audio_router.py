import asyncio
from fastapi import APIRouter, HTTPException
from fastapi.responses import FileResponse
from app.models.audio_job import AudioJob, AudioProcessRequest
from app.services import audio_service

router = APIRouter(prefix="/api/audio", tags=["audio"])


@router.post("/process", response_model=AudioJob)
async def start_audio_processing(request: AudioProcessRequest) -> AudioJob:
    job = audio_service.create_job()
    # Ses işlemeyi arka planda başlat — response hemen döner
    asyncio.create_task(
        audio_service.process_audio_async(job.job_id, request.style_prompt)
    )
    return job


@router.get("/status/{job_id}", response_model=AudioJob)
def get_audio_status(job_id: str) -> AudioJob:
    job = audio_service.get_job(job_id)
    if not job:
        raise HTTPException(status_code=404, detail="Job bulunamadı")
    return job


@router.get("/file/{filename}")
def serve_audio_file(filename: str) -> FileResponse:
    # Güvenlik: path traversal koruması
    if "/" in filename or "\\" in filename or ".." in filename:
        raise HTTPException(status_code=400, detail="Geçersiz dosya adı")

    path = audio_service.get_output_path(filename)
    if not path.exists():
        raise HTTPException(status_code=404, detail="Ses dosyası henüz hazır değil")

    media_type = "audio/mpeg" if filename.endswith(".mp3") else "audio/wav"
    return FileResponse(str(path), media_type=media_type)
