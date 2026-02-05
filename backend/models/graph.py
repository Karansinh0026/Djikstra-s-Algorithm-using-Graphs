from pydantic import BaseModel
from typing import List, Dict, Optional

class Node(BaseModel):
    id: str
    label: Optional[str] = None
    x: Optional[float] = 0.0
    y: Optional[float] = 0.0

class Edge(BaseModel):
    source: str
    target: str
    weight: int

class GraphData(BaseModel):
    nodes: List[Node]
    edges: List[Edge]

class ShortestPathRequest(BaseModel):
    start_node: str
    end_node: str

class ShortestPathResponse(BaseModel):
    distance: int
    path: List[str]
    
class NodePosition(BaseModel):
    x: float
    y: float
