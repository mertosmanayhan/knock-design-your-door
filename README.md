# KNOCK — Design Your Door

> *"Mama, take this badge off of me / I can't use it anymore"*
> — Bob Dylan, Knockin' on Heaven's Door (1973)

**CSE 358 Introduction to Artificial Intelligence · Creative Project · Spring 2025–2026**
**Mert Osman Ayhan**

---

## Screenshots

| Door Page | Experience Page |
|---|---|
| ![Door](screenshots/door.png) | ![Experience](screenshots/experience.png) |

---

## Artistic Statement

KNOCK is an interactive web experience that transforms personal farewell into poetry and sound.
A stranger types what they cannot let go of. Bob Dylan — as reconstructed through a large
language model — hears them. A poem emerges, line by line, in the dark.

Beneath it, music plays. That music begins with a human hand on strings.

**Mert Osman Ayhan** is a musician who has played the bağlama since childhood. For this project,
he recorded an original bağlama improvisation — slow, melancholic, in a minor key — and fed it
to Suno AI with a carefully crafted prompt: *"1973 psychedelic folk rock, foggy, reverb-heavy,
cinematic western, instrumental."* The AI did not compose the music. It transformed an existing
human performance into something new. The melody is human. The production is machine. The soul
belongs to neither — and both.

The work lives inside the tension between the personal and the universal, the human and the
machine, the moment of goodbye and the silence that follows it.

---

## AI Techniques Used

| # | Technique | Model / Tool | Role |
|---|-----------|-------------|------|
| 1 | **Large Language Model (LLM)** | Meta Llama 3.3 70B via Groq API | Generates a Dylan-style poem from the user's farewell text via a historically grounded system prompt |
| 2 | **Generative Audio / Music Generation** | Suno AI | The artist (a bağlama musician) recorded an original improvisation. This human recording was fed into Suno AI as a melody source and transformed into a 1973 psychedelic folk rock instrumental. Human melody + AI production = the ambient soundtrack of the experience. |

These two techniques interact: the poem arrives in ~2 seconds while the AI-generated music plays
in the background — the stranger reads while the door slowly opens with sound.

---

## Technical Architecture

```
┌──────────────┐     POST /api/poem        ┌─────────────────────────┐
│              │ ────────────────────────► │  llm_service.py         │
│   Angular    │                           │  Groq API / Llama 3.3   │
│   Frontend   │ ◄────────────────────────  poem lines (JSON)        │
│  (port 4200) │                           └─────────────────────────┘
│              │     POST /api/audio/process ┌─────────────────────────┐
│              │ ────────────────────────► │  audio_service.py       │
│              │     job_id (instant)       │  File serving pipeline  │
│              │ ◄────────────────────────  Suno AI generated MP3    │
│              │                           └─────────────────────────┘
│              │   GET /api/audio/status/{id}
│              │ ──────────────────────────►
│              │ ◄── status: ready / audio_url
└──────────────┘
```

---

## Installation & Setup

### Prerequisites
- Python 3.11+
- Node.js 22+

### 1. Clone

```bash
git clone https://github.com/mertosmanayhan/knock-design-your-door.git
cd knock-design-your-door
```

### 2. Backend

```bash
cd backend
cp .env.example .env
# .env dosyasına GROQ_API_KEY değerini gir

python -m venv .venv

# Windows:
.venv\Scripts\activate
# Linux/Mac:
source .venv/bin/activate

pip install -r requirements.txt
uvicorn app.main:app --reload
# → http://localhost:8000
```

### 3. Frontend

```bash
cd frontend
npm install
npx ng serve
# → http://localhost:4200
```

---

## Dependencies & API Requirements

| Dependency | Purpose | Where to get |
|---|---|---|
| `GROQ_API_KEY` | Llama 3.3 70B poem generation | console.groq.com (free) |
| `groq` | Groq Python SDK | pip |
| `fastapi` + `uvicorn` | Backend API server | pip |
| `python-dotenv` | Environment variables | pip |

---

## Project Structure

```
knock-design-your-door/
├── backend/                  # FastAPI + Python AI services
│   ├── app/
│   │   ├── api/              # Routers (poem, audio)
│   │   ├── services/         # llm_service, audio_service
│   │   ├── models/           # Pydantic schemas
│   │   └── config.py
│   └── assets/               # AI-generated music (Suno AI output)
├── frontend/                 # Angular 19 standalone app
│   └── src/app/
│       ├── features/         # door/, experience/ pages
│       ├── core/             # services, models
│       └── styles.scss       # Glassmorphism + 1973 palette
├── manifesto/                # Artist's manifesto
└── README.md
```

---

## Example Output

**User input:** *"İlk aşık olduğum kadına veda edemedim, o anı bir daha yaşamak istiyorum."*

**Generated poem:**
> In the dust of a fading landscape, a door creaks in the dark sky
> the sound of your childhood echoing through the empty streets
> like a gun laid down, the weight of memories still heavy
> in the shadows of what's been lost, a light flickers, refusing to surrender

**Audio:** AI-generated 1973 psychedelic folk rock instrumental, based on artist's original bağlama recording.

---

## Academic Integrity

All AI tools used are listed above. The creative vision, prompt engineering, system prompt
design, UI/UX decisions, and philosophical framing are the student's own work.
The code is original and written for this project.

| Tool | Purpose | Transparency |
|---|---|---|
| Meta Llama 3.3 70B (Groq) | Poem generation | Listed in README + Manifesto |
| Suno AI | Music generation from artist's melody | Listed in README + Manifesto |
| Angular 19 | Frontend framework | Open source |
| FastAPI | Backend framework | Open source |
