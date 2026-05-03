from fastapi import FastAPI
from app.api.middleware.cors import setup_cors
from app.api.routes import poem_router, audio_router

app = FastAPI(
    title="KNOCK — Design Your Door",
    description="CSE 358 AI Project — Dylan-style poem generation + generative audio",
    version="1.0.0",
)

setup_cors(app)

app.include_router(poem_router.router)
app.include_router(audio_router.router)


@app.get("/health")
def health() -> dict:
    return {"status": "ok", "project": "KNOCK"}
