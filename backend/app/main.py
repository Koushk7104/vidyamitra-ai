from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware

from app.routers import resume   # <-- IMPORTANT
from dotenv import load_dotenv
load_dotenv()

app = FastAPI(title="Vidyamitra API")

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(
    resume.router,
    prefix="/resume",
    tags=["Resume"]
)

@app.get("/")
def home():
    return {"message": "Vidyamitra backend running"}
