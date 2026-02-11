from fastapi import APIRouter, File, UploadFile
import pdfplumber

from app.services.ats_analyzer import analyze_resume_ats
from app.services.resume_scorer import score_resume
from app.services.skill_extractor import extract_skills

router = APIRouter()

def _to_string_list(value):
    if isinstance(value, list):
        return [str(item).strip() for item in value if str(item).strip()]
    if isinstance(value, str):
        lines = [line.strip("- ").strip() for line in value.split("\n")]
        return [line for line in lines if line]
    if value is None:
        return []
    as_text = str(value).strip()
    return [as_text] if as_text else []

def _looks_like_ai_failure(items):
    if not items:
        return False
    joined = " ".join(items).lower()
    failure_markers = [
        "failed to analyze resume with ai",
        "please try uploading your resume again",
        "failed to analyze",
    ]
    return any(marker in joined for marker in failure_markers)


@router.post("/parse")
async def parse_resume(file: UploadFile = File(...)):
    """
    Parse PDF resume and return ATS analysis.
    Always returns a usable response even if AI analysis fails.
    """
    text = ""

    try:
        with pdfplumber.open(file.file) as pdf:
            for page in pdf.pages:
                text += page.extract_text() or ""
    except Exception:
        return {
            "error": "Failed to parse PDF file",
            "resume_score": 0,
            "skills": [],
            "issues": ["Invalid or unreadable PDF file"],
            "improvements": ["Upload a text-based PDF resume"],
            "recommended_roles": [],
            "job_links": [],
        }

    text = text.strip()
    skills = extract_skills(text)
    ats_data = analyze_resume_ats(text)
    if not isinstance(ats_data, dict):
        ats_data = {}

    fallback_score = score_resume(skills, text)
    ai_score = ats_data.get("resume_score", fallback_score)
    final_score = ai_score if isinstance(ai_score, (int, float)) and ai_score > 0 else fallback_score

    fallback_issues = []
    if len(text) < 100:
        fallback_issues.append("Very little readable text found in the resume")
    if not skills:
        fallback_issues.append("No common technical skills were detected")

    fallback_improvements = [
        "Add a dedicated skills section with relevant technologies",
        "Use bullet points with measurable impact for projects and experience",
        "Ensure experience, projects, and education are clearly labeled",
    ]

    final_skills = _to_string_list(ats_data.get("skills", skills)) or skills
    final_issues = _to_string_list(ats_data.get("issues", [])) or fallback_issues
    final_improvements = _to_string_list(ats_data.get("improvements", [])) or fallback_improvements
    final_roles = _to_string_list(ats_data.get("recommended_roles", []))

    if _looks_like_ai_failure(final_issues) or _looks_like_ai_failure(final_improvements):
        final_issues = fallback_issues or ["AI analysis unavailable; showing rule-based checks"]
        final_improvements = fallback_improvements

    job_links = []
    for skill in final_skills[:5]:
        job_links.append(f"https://www.google.com/search?q={skill}+jobs")

    return {
        "resume_score": int(max(0, min(100, final_score))),
        "skills": final_skills,
        "issues": final_issues,
        "improvements": final_improvements,
        "recommended_roles": final_roles,
        "job_links": job_links,
    }


@router.get("/health")
async def health_check():
    return {
        "status": "healthy",
        "service": "resume-analyzer",
        "version": "1.0.0",
    }
