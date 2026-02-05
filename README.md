# Dijkstra Visualizer

A web-based visualization tool for Dijkstra's Shortest Path Algorithm.

## Features

- **Interactive Graph**: Add nodes and edges dynamically.
- **Drag & Drop**: Move nodes around the canvas; positions are saved.
- **Shortest Path Calculation**: Visual feedback on the shortest path.
- **Persistence**: Graph data is saved to a local SQLite database.
- **Graph Management**: capabilities to delete nodes, delete edges, and clear the entire graph.

## Getting Started

### Backend

1.  Navigate to the project root.
2.  Create a virtual environment (optional but recommended):
    ```bash
    python -m venv venv
    venv\Scripts\activate # On Windows
    ```
3.  Install dependencies:
    ```bash
    pip install -r backend/requirements.txt
    ```
4.  Run the API server:
    ```bash
    uvicorn backend.main:app --reload
    ```
    The API will be available at `http://localhost:8000`.

### Frontend

1.  Navigate to the `frontend` directory:
    ```bash
    cd frontend
    ```
2.  Install dependencies:
    ```bash
    npm install
    ```
3.  Run the development server:
    ```bash
    npm run dev
    ```
    The application will be available at `http://localhost:5173`.

### Seeding Data

To populate the database with a random graph (Nodes A-Z):

```bash
python -m backend.seed_db
```

## Technologies

- **Backend**: FastAPI, SQLAlchemy, SQLite
- **Frontend**: React, React Flow, Vite
