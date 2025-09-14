from fastapi import FastAPI, UploadFile
from pydantic import BaseModel
import requests
import shutil
from rag import build_vector_store, search_answer
from fastapi.middleware.cors import CORSMiddlewar
from fastapi import FastAPI, Depends
from sqlalchemy.orm import Session
from . import models, database

app = FastAPI()

class Question(BaseModel):
    question: str

models.Base.metadata.create_all(bind=database.engine)

def get_db():
    db = database.SessionLocal()
    try:
        yield db
    finally:
        db.close()

@app.post("/chat/")
def chat(username: str, message: str, db: Session = Depends(get_db)):
    response = f"Echo: {message}"  # sau này thay = LLM
    chat_msg = models.ChatMessage(username=username, message=message, response=response)
    db.add(chat_msg)
    db.commit()
    db.refresh(chat_msg)
    return {"id": chat_msg.id, "response": chat_msg.response}

# Upload PDF
@app.post("/upload")
async def upload_file(file: UploadFile):
    file_path = f"temp.pdf"
    with open(file_path, "wb") as buffer:
        shutil.copyfileobj(file.file, buffer)

    build_vector_store(file_path)
    return {"status": "PDF uploaded & indexed"}

# Hỏi & trả lời
@app.post("/ask")
async def ask_question(q: Question):
    context = search_answer(q.question)

    res = requests.post(
        "http://localhost:11434/api/generate",
        json={"model": "llama3", "prompt": f"Context: {context}\nQuestion: {q.question}\nAnswer:"},
        stream=True
    )

    answer = ""
    for line in res.iter_lines():
        if line:
            answer += line.decode("utf-8")

    return {"answer": answer}

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # cho phép frontend React
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)