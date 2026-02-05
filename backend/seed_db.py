import string
import random
import sys
import os

# Ensure backend package is in python path
sys.path.append(os.getcwd())

from backend.data.graph_store import graph_store
from backend.models.graph import Node, Edge

def seed():
    print("Clearing existing graph...")
    graph_store.clear()

    letters = list(string.ascii_lowercase) # a-z
    nodes = letters

    print("Adding nodes a-z...")
    for idx, letter in enumerate(nodes):
        # Grid layout: 6 columns
        x = (idx % 6) * 150 + 100
        y = (idx // 6) * 100 + 100
        graph_store.add_node(Node(id=letter, label=letter, x=x, y=y))

    # Create 2 distinct paths from a to z
    print("Creating guaranteed paths...")
    
    intermediates = letters[1:-1] # b..y
    random.shuffle(intermediates)
    
    # Split intermediates for two paths
    mid = len(intermediates) // 2
    path1_nodes = ['a'] + intermediates[:3] + ['z']
    path2_nodes = ['a'] + intermediates[mid:mid+3] + ['z']
    
    edges_to_add = []

    def add_path_edges(path):
        for i in range(len(path) - 1):
            u, v = path[i], path[i+1]
            w = random.randint(1, 10)
            edges_to_add.append(Edge(source=u, target=v, weight=w))
            print(f"  Path Edge: {u} -> {v} ({w})")

    add_path_edges(path1_nodes)
    add_path_edges(path2_nodes)

    # Random edges
    print("Adding random additional edges...")
    for _ in range(40):
        u = random.choice(letters)
        v = random.choice(letters)
        if u != v:
            w = random.randint(1, 20)
            edges_to_add.append(Edge(source=u, target=v, weight=w))

    for edge in edges_to_add:
        # We catch exceptions internally in graph_store usually, but add_edge returns True/False implicitly or nothing
        # The current implementation of add_edge returns True or nothing.
        graph_store.add_edge(edge)

    print("Seeding complete!")

if __name__ == "__main__":
    seed()
