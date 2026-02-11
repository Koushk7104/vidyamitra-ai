
Change your function to this:

```python
import json
import re

def analyze_resume_ats(text):

    response = model.generate_content(prompt)

    raw = response.text

    # REMOVE ```json ```
    cleaned = re.sub(r"```json|```", "", raw).strip()

    return json.loads(cleaned)
