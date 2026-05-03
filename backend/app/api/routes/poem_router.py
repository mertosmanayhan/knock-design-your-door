from fastapi import APIRouter, HTTPException
from app.models.poem_request import PoemRequest, PoemResponse
from app.services.llm_service import generate_dylan_poem

router = APIRouter(prefix="/api/poem", tags=["poem"])


@router.post("", response_model=PoemResponse)
def create_poem(request: PoemRequest) -> PoemResponse:
    try:
        return generate_dylan_poem(request.user_text)
    except Exception as exc:
        raise HTTPException(status_code=500, detail=str(exc))
