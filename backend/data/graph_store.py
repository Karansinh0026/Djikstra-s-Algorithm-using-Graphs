from typing import Dict, List
from sqlalchemy.orm import Session
from ..database import SessionLocal
from ..models.db_models import DBNode, DBEdge
from ..models.graph import Node, Edge

class GraphStore:
    def __init__(self):
        pass

    def add_node(self, node: Node):
        db = SessionLocal()
        try:
            existing = db.query(DBNode).filter(DBNode.id == node.id).first()
            if not existing:
                # Use random or default positions if not provided, 
                # but models.Graph.Node doesn't have x/y yet. 
                # We can update models later. For now default 0,0.
                db_node = DBNode(id=node.id, label=node.label, x=node.x, y=node.y)
                db.add(db_node)
                db.commit()
                return True
            return False
        finally:
            db.close()

    def add_edge(self, edge: Edge):
        db = SessionLocal()
        try:
            # Ensure nodes exist
            if not db.query(DBNode).filter(DBNode.id == edge.source).first():
                db.add(DBNode(id=edge.source, label=edge.source))
            if not db.query(DBNode).filter(DBNode.id == edge.target).first():
                db.add(DBNode(id=edge.target, label=edge.target))
            
            # Check or Add Edge
            existing = db.query(DBEdge).filter(
                DBEdge.source == edge.source, 
                DBEdge.target == edge.target
            ).first()
            
            if not existing:
                db_edge = DBEdge(source=edge.source, target=edge.target, weight=edge.weight)
                db.add(db_edge)
                db.commit()
            return True
        finally:
            db.close()

    def delete_node(self, node_id: str):
        db = SessionLocal()
        try:
            # Delete edges connected to node
            db.query(DBEdge).filter(
                (DBEdge.source == node_id) | (DBEdge.target == node_id)
            ).delete()
            
            # Delete node
            result = db.query(DBNode).filter(DBNode.id == node_id).delete()
            db.commit()
            return result > 0
        finally:
            db.close()

    def delete_edge(self, source: str, target: str):
        db = SessionLocal()
        try:
            result = db.query(DBEdge).filter(
                DBEdge.source == source, 
                DBEdge.target == target
            ).delete()
            db.commit()
            return result > 0
        finally:
            db.close()
            
    def update_node_position(self, node_id: str, x: float, y: float):
        db = SessionLocal()
        try:
            node = db.query(DBNode).filter(DBNode.id == node_id).first()
            if node:
                node.x = x
                node.y = y
                db.commit()
                return True
            return False
        finally:
            db.close()

    def get_graph(self):
        db = SessionLocal()
        try:
            nodes = db.query(DBNode).all()
            edges = db.query(DBEdge).all()
            
            # We need to pass x,y back to frontend for persistence to work
            # But our Pydantic Node model needs update.
            # We will return a slightly richer dict here or update the Pydantic model.
            # Let's return dicts that Pydantic can parse, assuming we update Pydantic.
            
            return {
                "nodes": [{"id": n.id, "label": n.label, "x": n.x, "y": n.y} for n in nodes],
                "edges": [Edge(source=e.source, target=e.target, weight=e.weight) for e in edges]
            }
        finally:
            db.close()
    
    def get_adjacency_list(self):
        db = SessionLocal()
        try:
            adj = {}
            nodes = db.query(DBNode).all()
            for n in nodes:
                adj[n.id] = {}
            
            edges = db.query(DBEdge).all()
            for e in edges:
                if e.source in adj:
                    adj[e.source][e.target] = e.weight
            return adj
        finally:
            db.close()

    def clear(self):
        db = SessionLocal()
        try:
            db.query(DBEdge).delete()
            db.query(DBNode).delete()
            db.commit()
        finally:
            db.close()

graph_store = GraphStore()
