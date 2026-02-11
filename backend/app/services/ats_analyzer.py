import os
import json
import re
import google.generativeai as genai
from dotenv import load_dotenv

load_dotenv()

genai.configure(api_key=os.getenv("GEMINI_API_KEY"))

model = genai.GenerativeModel("gemini-1.5-flash")


def analyze_resume_ats(resume_text: str):
    try:
        prompt = f"""
You are an ATS system.

Analyze the resume and return ONLY valid JSON.

Format:
{{
  "resume_score": number,
  "skills": [],
  "issues": [],
  "improvements": [],
  "recommended_roles": []
}}

Resume:
{resume_text}
"""

        response = model.generate_content(prompt)

        raw = response.text
        cleaned = re.sub(r"```json|```", "", raw).strip()

        return json.loads(cleaned)

    except Exception as e:
        print("Gemini ATS Error:", e)

        return {
            "resume_score": 0,
            "skills": [],
            "issues": ["Failed to analyze resume with AI"],
            "improvements": ["Please try uploading your resume again"],
            "recommended_roles": []
        }
