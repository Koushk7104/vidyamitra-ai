COMMON_SKILLS = [
    "python", "java", "c++", "javascript",
    "react", "node", "sql", "mysql",
    "machine learning", "data analysis",
    "html", "css", "flask", "fastapi",
    "aws", "cloud", "docker", "git"
]

def extract_skills(text: str):
    found_skills = []

    text_lower = text.lower()

    for skill in COMMON_SKILLS:
        if skill in text_lower:
            found_skills.append(skill)

    return list(set(found_skills))
