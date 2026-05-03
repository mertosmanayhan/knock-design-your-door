from pydantic import BaseModel, Field

class PoemRequest(BaseModel):
    user_text: str = Field(
        ...,
        min_length=10,
        max_length=500,
        description="Kullanıcının veda edemediği şeyi anlattığı metin"
    )

class PoemResponse(BaseModel):
    poem: str
    lines: list[str]
