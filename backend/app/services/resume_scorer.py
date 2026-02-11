def score_resume(skills, text):
    score = 0

    if len(skills) >= 5:
        score += 20

    if "project" in text.lower():
        score += 20

    if "internship" in text.lower():
        score += 20

    if "experience" in text.lower():
        score += 20

    if "education" in text.lower():
        score += 20

    return min(score, 100)
