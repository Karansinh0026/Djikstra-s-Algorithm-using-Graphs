import React, { useState } from 'react';

const Controls = ({ onAddNode, onAddEdge, onCalculatePath, onClear, onDeleteNode, onDeleteEdge }) => {
    // Separate state for each form
    const [addNodeId, setAddNodeId] = useState('');

    const [edgeSource, setEdgeSource] = useState('');
    const [edgeTarget, setEdgeTarget] = useState('');
    const [edgeWeight, setEdgeWeight] = useState(1);

    const [startNode, setStartNode] = useState('');
    const [endNode, setEndNode] = useState('');

    const [deleteNodeId, setDeleteNodeId] = useState('');

    const [deleteEdgeSource, setDeleteEdgeSource] = useState('');
    const [deleteEdgeTarget, setDeleteEdgeTarget] = useState('');

    const handleAddNode = (e) => {
        e.preventDefault();
        if (addNodeId) {
            onAddNode(addNodeId);
            setAddNodeId('');
        }
    };

    const handleAddEdge = (e) => {
        e.preventDefault();
        if (edgeSource && edgeTarget) {
            onAddEdge(edgeSource, edgeTarget, parseInt(edgeWeight));
            setEdgeSource('');
            setEdgeTarget('');
            setEdgeWeight(1);
        }
    };

    const handleCalculatePath = (e) => {
        e.preventDefault();
        if (startNode && endNode) {
            onCalculatePath(startNode, endNode);
        }
    };

    const handleDeleteNode = (e) => {
        e.preventDefault();
        if (onDeleteNode && deleteNodeId) {
            onDeleteNode(deleteNodeId);
            setDeleteNodeId('');
        }
    };

    const handleDeleteEdge = (e) => {
        e.preventDefault();
        if (onDeleteEdge && deleteEdgeSource && deleteEdgeTarget) {
            onDeleteEdge(deleteEdgeSource, deleteEdgeTarget);
            setDeleteEdgeSource('');
            setDeleteEdgeTarget('');
        }
    };

    return (
        <div className="controls-container">
            <div className="control-group">
                <h3>Add Node</h3>
                <form onSubmit={handleAddNode}>
                    <input
                        type="text"
                        placeholder="Node ID"
                        value={addNodeId}
                        onChange={(e) => setAddNodeId(e.target.value)}
                    />
                    <button type="submit">Add Node</button>
                </form>
            </div>

            <div className="control-group">
                <h3>Add Edge</h3>
                <form onSubmit={handleAddEdge}>
                    <input
                        type="text"
                        placeholder="Source"
                        value={edgeSource}
                        onChange={(e) => setEdgeSource(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Target"
                        value={edgeTarget}
                        onChange={(e) => setEdgeTarget(e.target.value)}
                    />
                    <input
                        type="number"
                        placeholder="Weight"
                        value={edgeWeight}
                        onChange={(e) => setEdgeWeight(e.target.value)}
                    />
                    <button type="submit">Add Edge</button>
                </form>
            </div>

            <div className="control-group">
                <h3>Delete Node</h3>
                <form onSubmit={handleDeleteNode}>
                    <input
                        type="text"
                        placeholder="Node ID"
                        value={deleteNodeId}
                        onChange={(e) => setDeleteNodeId(e.target.value)}
                    />
                    <button type="submit" style={{ background: '#ef4444' }}>Delete Node</button>
                </form>
            </div>

            <div className="control-group">
                <h3>Delete Edge</h3>
                <form onSubmit={handleDeleteEdge}>
                    <input
                        type="text"
                        placeholder="Source"
                        value={deleteEdgeSource}
                        onChange={(e) => setDeleteEdgeSource(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="Target"
                        value={deleteEdgeTarget}
                        onChange={(e) => setDeleteEdgeTarget(e.target.value)}
                    />
                    <button type="submit" style={{ background: '#ef4444' }}>Delete Edge</button>
                </form>
            </div>

            <div className="control-group">
                <h3>Find Path</h3>
                <form onSubmit={handleCalculatePath}>
                    <input
                        type="text"
                        placeholder="Start Node"
                        value={startNode}
                        onChange={(e) => setStartNode(e.target.value)}
                    />
                    <input
                        type="text"
                        placeholder="End Node"
                        value={endNode}
                        onChange={(e) => setEndNode(e.target.value)}
                    />
                    <button type="submit" className="action-btn">Find Shortest Path</button>
                </form>
            </div>

            <button onClick={onClear} className="clear-btn">Clear Graph</button>
        </div>
    );
};

export default Controls;
