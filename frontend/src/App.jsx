import React, { useState, useEffect, useMemo } from 'react';
import GraphCanvas from './components/GraphCanvas';
import Controls from './components/Controls';
import { api } from './services/api';
import { MarkerType } from 'reactflow';
import './index.css';

function App() {
    const [graphData, setGraphData] = useState({ nodes: [], edges: [] });
    const [shortestPath, setShortestPath] = useState(null);
    const [error, setError] = useState(null);

    useEffect(() => {
        fetchGraph();
    }, []);

    const fetchGraph = async () => {
        try {
            const data = await api.getGraph();
            setGraphData(data);
        } catch (err) {
            console.error("Failed to fetch graph", err);
        }
    };

    const handleAddNode = async (id) => {
        try {
            await api.addNode(id, id);
            fetchGraph();
        } catch (err) {
            setError("Failed to add node " + id);
        }
    };

    const handleAddEdge = async (source, target, weight) => {
        try {
            await api.addEdge(source, target, weight);
            fetchGraph();
        } catch (err) {
            setError("Failed to add edge");
        }
    };

    const handleCalculatePath = async (start, end) => {
        try {
            setError(null);
            const data = await api.getShortestPath(start, end);
            setShortestPath(data);
        } catch (err) {
            console.error(err);
            setError(err.response?.data?.detail || "Failed to calculate path");
            setShortestPath(null);
        }
    };

    const handleClear = async () => {
        try {
            await api.clearGraph();
            fetchGraph();
            setShortestPath(null);
        } catch (err) {
            setError("Failed to clear graph");
        }
    }

    const handleDeleteNode = async (id) => {
        try {
            if (!id) return;
            await api.deleteNode(id);
            fetchGraph();
        } catch (err) {
            setError("Failed to delete node");
        }
    }

    const handleDeleteEdge = async (source, target) => {
        try {
            if (!source || !target) return;
            await api.deleteEdge(source, target);
            fetchGraph();
        } catch (err) {
            setError("Failed to delete edge");
        }
    }

    const handleNodeDragStop = async (node) => {
        try {
            await api.updateNodePosition(node.id, node.position.x, node.position.y);
            // We don't fetchGraph here to avoid jitter, 
            // since local state is already updated by ReactFlow

            // Optionally update our local graphData to match
            setGraphData(prev => ({
                ...prev,
                nodes: prev.nodes.map(n =>
                    n.id === node.id ? { ...n, x: node.position.x, y: node.position.y } : n
                )
            }));
        } catch (err) {
            console.error("Failed to save position", err);
        }
    }

    // Convert API data to ReactFlow format
    const { rfNodes, rfEdges } = useMemo(() => {
        const pathSet = new Set(shortestPath?.path || []);

        const isEdgeInPath = (source, target) => {
            if (!shortestPath?.path) return false;
            const p = shortestPath.path;
            for (let i = 0; i < p.length - 1; i++) {
                if (p[i] === source && p[i + 1] === target) return true;
            }
            return false;
        };

        const nodes = graphData.nodes.map((node, index) => {
            const isStart = shortestPath?.path?.[0] === node.id;
            const isEnd = shortestPath?.path?.[shortestPath.path.length - 1] === node.id;
            const isInPath = pathSet.has(node.id);

            let bg = '#1a1a1a';
            if (isStart) bg = '#3b82f6';
            else if (isEnd) bg = '#f97316';
            else if (isInPath) bg = '#22c55e';

            return {
                id: node.id,
                // Use stored X/Y if available, else fallback to grid
                position: {
                    x: node.x !== 0 ? node.x : (index % 5) * 200,
                    y: node.y !== 0 ? node.y : Math.floor(index / 5) * 150 + 50
                },
                data: { label: node.id },
                style: {
                    background: bg,
                    color: '#fff',
                    border: '1px solid #555',
                    width: 50,
                    height: 50,
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    borderRadius: '50%',
                    boxShadow: isInPath ? '0 0 10px rgba(34, 197, 94, 0.5)' : 'none',
                    cursor: 'grab'
                },
                sourcePosition: 'right',
                targetPosition: 'left'
            };
        });

        const edges = graphData.edges.map((edge) => {
            const inPath = isEdgeInPath(edge.source, edge.target);
            return {
                id: `${edge.source}-${edge.target}`,
                source: edge.source,
                target: edge.target,
                label: edge.weight.toString(),
                animated: inPath,
                style: {
                    stroke: inPath ? '#22c55e' : '#555',
                    strokeWidth: inPath ? 3 : 1
                },
                labelStyle: { fill: '#fff', fontWeight: 700 },
                markerEnd: {
                    type: MarkerType.ArrowClosed,
                    color: inPath ? '#22c55e' : '#555',
                },
            };
        });

        return { rfNodes: nodes, rfEdges: edges };
    }, [graphData, shortestPath]);

    return (
        <div className="app-container">
            <header className="app-header">
                <h1>Dijkstra Visualizer</h1>
                {shortestPath && (
                    <div className="result-badge">
                        Shortest Distance: <strong>{shortestPath.distance}</strong>
                    </div>
                )}
                {error && <div className="error-badge">{error}</div>}
            </header>

            <div className="main-content">
                <div className="sidebar">
                    <Controls
                        onAddNode={handleAddNode}
                        onAddEdge={handleAddEdge}
                        onCalculatePath={handleCalculatePath}
                        onClear={handleClear}
                        onDeleteNode={handleDeleteNode}
                        onDeleteEdge={handleDeleteEdge}
                    />
                    <div className="instructions">
                        <p>1. Add Nodes (e.g., A, B)</p>
                        <p>2. Drag nodes to position them</p>
                        <p>3. Connect with Weights</p>
                        <p>4. Calculate Path</p>
                    </div>
                </div>
                <div className="graph-area">
                    <GraphCanvas
                        nodes={rfNodes}
                        edges={rfEdges}
                        onNodeDragStop={handleNodeDragStop}
                    />
                </div>
            </div>
        </div>
    );
}

export default App;
