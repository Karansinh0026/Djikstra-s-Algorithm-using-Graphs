from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from .routers import graph
from .database import engine
from .models import db_models

db_models.Base.metadata.create_all(bind=engine)

app = FastAPI(title="Dijkstra Visualizer API")

# Configure CORS
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow all for dev
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(graph.router)

@app.get("/")
def read_root():
    return {"message": "Dijkstra Visualizer API is running"}
