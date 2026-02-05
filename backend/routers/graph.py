from fastapi import APIRouter, HTTPException
from ..services.dijkstra import calculate_shortest_path
from ..models.graph import Node, Edge, GraphData, ShortestPathRequest, ShortestPathResponse
from ..data.graph_store import graph_store

router = APIRouter()

@router.post("/nodes", response_model=Node)
def add_node(node: Node):
    if graph_store.add_node(node):
        return node
    else:
        # For idempotency, we could just return the existing one, 
        # but let's return it as success even if it existed.
        return node

@router.post("/edges", response_model=Edge)
def add_edge(edge: Edge):
    graph_store.add_edge(edge)
    return edge

@router.delete("/edges/{source}/{target}")
def delete_edge(source: str, target: str):
    if graph_store.delete_edge(source, target):
        return {"message": "Edge deleted"}
    raise HTTPException(status_code=404, detail="Edge not found")

@router.get("/graph", response_model=GraphData)
def get_graph():
    return graph_store.get_graph()

@router.post("/shortest-path", response_model=ShortestPathResponse)
def get_shortest_path(request: ShortestPathRequest):
    try:
        distance, path = calculate_shortest_path(request.start_node, request.end_node)
        if distance == -1:
             raise HTTPException(status_code=404, detail="No path found between nodes")
        return ShortestPathResponse(distance=distance, path=path)
    except ValueError as e:
        raise HTTPException(status_code=400, detail=str(e))
    except Exception as e:
         raise HTTPException(status_code=500, detail=f"Internal Server Error: {str(e)}")

@router.delete("/nodes/{node_id}")
def delete_node(node_id: str):
    if graph_store.delete_node(node_id):
        return {"message": "Node deleted"}
    raise HTTPException(status_code=404, detail="Node not found")

from ..models.graph import NodePosition
@router.patch("/nodes/{node_id}")
def update_node_position(node_id: str, pos: NodePosition):
    if graph_store.update_node_position(node_id, pos.x, pos.y):
        return {"message": "Position updated"}
    raise HTTPException(status_code=404, detail="Node not found")

@router.delete("/clear")
def clear_graph():
    graph_store.clear()
    return {"message": "Graph cleared"}
