
from pathlib import Path
from contextlib import asynccontextmanager
from fastapi.middleware.cors import CORSMiddleware
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel


from fastapi.responses import StreamingResponse
from main import read_pdf, parse_resume, read_profile, ask_candidate

# Resolve file paths relative to the project structure
BASE_DIR = Path(__file__).resolve().parent
# PROJECT_ROOT = BASE_DIR.parent

RESUME_PATH = "Karthick_SDE_Resume().pdf"
PROFILE_PATH = "profile.txt"


# Store the candidate profile in application memory
candidate_profile = None


@asynccontextmanager
async def lifespan(app: FastAPI):
    global candidate_profile

    try:
        resume_text = read_pdf(RESUME_PATH)

        profile_text = read_profile(PROFILE_PATH)

        # Combine both sources before parsing
        combined_text = resume_text + "\n\n" + profile_text

        # Parse everything together
        candidate_profile = parse_resume(combined_text)
        print(candidate_profile.model_dump_json(indent=2))

        print("Candidate profile loaded successfully!")

    except Exception as e:
        raise RuntimeError(f"Failed to load candidate profile: {e}")

    yield
    print("FastAPI application shutting down.")


app = FastAPI(lifespan=lifespan)

app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:5173",
        "http://127.0.0.1:5173",
        "https://portfolio-karthik-ruddy.vercel.app/",
    ],
    allow_methods=["POST"],
    allow_headers=["Content-Type"],
)


class ChatRequest(BaseModel):
    question: str


@app.get("/")
def root():
    return {"message": "Welcome to the Candidate Chat API!"}

@app.get("/health")
def health_check():
    return {"status": "Backend is running"}


@app.post("/chat")
def chat_with_candidate(request: ChatRequest):

    if candidate_profile is None:
        raise HTTPException(
            status_code=503,
            detail="Candidate profile is not loaded."
        )

    return StreamingResponse(
        ask_candidate(request.question, candidate_profile),
        media_type="text/plain"
    )