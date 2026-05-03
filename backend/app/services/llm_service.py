from groq import Groq
from app.config import settings
from app.models.poem_request import PoemResponse


def generate_dylan_poem(user_text: str) -> PoemResponse:
    client = Groq(api_key=settings.GROQ_API_KEY)

    response = client.chat.completions.create(
        model="llama-3.3-70b-versatile",
        messages=[
            {"role": "system", "content": settings.DYLAN_SYSTEM_PROMPT},
            {
                "role": "user",
                "content": f'The stranger says:\n\n"{user_text}"\n\nWrite the poem now.',
            },
        ],
        max_tokens=300,
        temperature=0.9,
    )

    poem_text: str = response.choices[0].message.content.strip()
    lines = [line for line in poem_text.split("\n") if line.strip()]

    return PoemResponse(poem=poem_text, lines=lines)
