import heapq
from typing import List, Dict, Tuple, Optional
from ..data.graph_store import graph_store

def calculate_shortest_path(start_node_id: str, end_node_id: str) -> Tuple[int, List[str]]:
    
    # Fetch current adjacency list from DB-backed store
    adjacency_list = graph_store.get_adjacency_list()
    
    if start_node_id not in adjacency_list or end_node_id not in adjacency_list:
        raise ValueError("Start or End node does not exist")

    pq = [(0, start_node_id)]
    
    # Distances map
    distances = {node_id: float('inf') for node_id in adjacency_list}
    distances[start_node_id] = 0
    
    previous_nodes = {node_id: None for node_id in adjacency_list}
    
    visited = set()

    while pq:
        current_dist, current_node = heapq.heappop(pq)
        
        if current_node in visited:
            continue
        visited.add(current_node)
        
        if current_node == end_node_id:
            break
            
        # Explore neighbors
        neighbors = adjacency_list.get(current_node, {})
        for neighbor, weight in neighbors.items():
            if neighbor in visited:
                continue
                
            new_dist = current_dist + weight
            if new_dist < distances[neighbor]:
                distances[neighbor] = new_dist
                previous_nodes[neighbor] = current_node
                heapq.heappush(pq, (new_dist, neighbor))
    
    # Reconstruct path
    if distances[end_node_id] == float('inf'):
        return -1, [] # No path found
        
    path = []
    current = end_node_id
    while current is not None:
        path.append(current)
        current = previous_nodes[current]
    
    path.reverse() # Start to End
    
    return distances[end_node_id], path
