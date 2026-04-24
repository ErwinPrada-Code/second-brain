from fastapi import FastAPI
from routes import notes
from dotenv import load_dotenv
import os
import uvicorn

load_dotenv()

app = FastAPI()
app.include_router(notes.router)

if __name__ == "__main__":
    uvicorn.run(app, host=os.getenv("API_HOST"), port=int(os.getenv("API_PORT")))
    print("Funciona")
