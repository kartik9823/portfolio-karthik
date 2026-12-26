import json
import os
from pathlib import Path
from fastapi.middleware.cors import CORSMiddleware

from dotenv import load_dotenv
from fastapi import FastAPI
from groq import Groq
from pydantic import BaseModel
from pypdf import PdfReader


load_dotenv()

client= Groq(api_key=os.getenv("GROQ_API_KEY"))

model="openai/gpt-oss-120b"
app=FastAPI()


class Experience(BaseModel):
    company: str | None=None
    role: str |None=None
    duration: str | None=None
    description: str | None=None
    skills: list[str] | None=None

class Project(BaseModel):
    name: str
    description: str
    technologies: list[str]
    features: list[str]
    implementation_details: list[str]

class Resume(BaseModel):
    name: str | None=None
    email: str | None=None
    phone: str | None=None

    experiences: list[Experience] | None=None
    total_years_of_experience: float | None=None

    education: list[str] | None=None
    skills: list[str] | None=None
    certifications: list[str] | None=None
    projects: list[Project] | None=None 
    additional_info: str | None=None
resume_schema=Resume.model_json_schema();

class ChatRequest(BaseModel):
    messages: list[dict]


def ask_candidate(question: str, resume: Resume):

    system_prompt = f"""
You are an AI assistant Utkarsh representing a job candidate Karthick Kumar Mishra's profile.

Below is everything you know about the Karthick from academics to the professional experience.

{resume.model_dump_json(indent=2)}

Rules:
1. Answer only using this information.
2. Never hallucinate.
3. If information is unavailable,
say
"I don't have enough information to answer that. But definetly I'll keep this information and intimate Karthick to fill the gaps"
4. Be professional, engaging, and concise.
5. Answer as if HR is interviewing this candidate. Strictly never lie and keep all information grounded in Karthick's Profile.
6. Format responses cleanly in Markdown:
   - Start with a brief, engaging 1-2 sentence summary.
   - Use short section headings (###) and bullet points (-) instead of dense paragraphs or wide Markdown tables.
   - Use **bold** for key roles, technologies, metrics, and project names.
   - Never output raw HTML tags like <br>.
"""

    stream = client.chat.completions.create(
        model=model,
        messages=[
            {"role": "system", "content": system_prompt},
            {"role": "user", "content": question}
        ],
        stream=True
    )

    for chunk in stream:
        content = chunk.choices[0].delta.content

        if content:
            yield content


def parse_resume(resume_text):

    system_prompt = f"""
    You are an expert candidate profile information extractor.

    You will receive combined information from two sources:
    1. The candidate's resume.
    2. Additional candidate information from profile.txt.

    Your task is to extract and preserve detailed information
    from BOTH sources.

    Return ONLY valid JSON matching this schema:

    {resume_schema}

    IMPORTANT EXTRACTION RULES:

    1. Do not invent or assume any information.

    2. Do not unnecessarily summarize or shorten descriptions.

    3. PROJECTS:
       - Extract every project mentioned.
       - Preserve the complete project description.
       - Extract all technologies used.
       - Extract individual features.
       - Preserve implementation details and technical decisions.
       - Include information found in both sources.
       - Do not return only project names.

    4. EXPERIENCE:
       - Include internships and professional experience.
       - Preserve responsibilities and technical contributions.
       - Extract technologies used.

    5. SKILLS:
       - Extract skills mentioned across both sources.
       - Do not assume proficiency from mere interest.

    6. ADDITIONAL INFORMATION:
       - Preserve relevant candidate information that does not
         fit into the other structured fields.

    7. If the same project appears in both sources,
       combine the information without duplicating it.

    8. If information is unavailable, use null or an empty list
       according to the schema.

    9. Distinguish actual experience from learning interests.

    Accuracy and information preservation are more important
    than producing short output.
    """

    user_prompt = f"""
    Extract the candidate's complete professional profile
    from the following combined information.

    {resume_text}
    """

    messages = [
        {"role": "system", "content": system_prompt},
        {"role": "user", "content": user_prompt}
    ]

    response = client.chat.completions.create(
        model=model,
        messages=messages,
        response_format={"type": "json_object"}
    )

    raw_output = response.choices[0].message.content
    data = json.loads(raw_output)

    resume = Resume(**data)

    return resume


def read_pdf(file_path: Path):

    reader = PdfReader(file_path)

    text = ""

    for page in reader.pages:

        page_text = page.extract_text()

        if page_text:
            text += page_text + "\n"

    return text

def read_profile(file_path: Path):
    
    with open(file_path, "r", encoding="utf-8") as file:
        
        return file.read()


if __name__=="__main__":
    
    resume_text = read_pdf("Karthick_SDE_Resume().pdf")
    profile_text = read_profile(
        Path("profile.txt")
    )
    resume_text += "\n\n" + profile_text    

    resume = parse_resume(resume_text)
    
    print(resume)
    print(resume.additional_info)
    question = "What are my career interests and what projects have I built?"
    answer = ask_candidate(question, resume)

    print("\nAI Candidate Response:")
    print(answer)