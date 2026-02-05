import React, { useCallback, useEffect } from 'react';
import ReactFlow, {
    Background,
    Controls,
    MiniMap,
    useNodesState,
    useEdgesState,
    MarkerType,
    applyNodeChanges
} from 'reactflow';
import 'reactflow/dist/style.css';

const GraphCanvas = ({ nodes: initialNodes, edges: initialEdges, onNodeDragStop }) => {
    // Local state for smooth dragging
    const [nodes, setNodes, onNodesChange] = useNodesState([]);
    const [edges, setEdges, onEdgesChange] = useEdgesState([]);

    // Sync props to state (but be careful not to override drag state)
    useEffect(() => {
        // Only update if IDs or basic data changed, 
        // to avoid snapping back while dragging if parent re-renders.
        // For simplicity in this demo, we just sync.
        setNodes(initialNodes);
        setEdges(initialEdges);
    }, [initialNodes, setNodes, initialEdges, setEdges]);

    // Handle drag stop to persist
    const handleNodeDragStop = useCallback((event, node) => {
        if (onNodeDragStop) {
            onNodeDragStop(node);
        }
    }, [onNodeDragStop]);

    return (
        <div style={{ width: '100%', height: '100%' }}>
            <ReactFlow
                nodes={nodes}
                edges={edges}
                onNodesChange={onNodesChange}
                onEdgesChange={onEdgesChange}
                onNodeDragStop={handleNodeDragStop}
                fitView
                attributionPosition="bottom-right"
            >
                <Background color="#aaa" gap={16} />
                <Controls />
                <MiniMap style={{ background: '#202020' }} nodeColor={(n) => {
                    if (n.style?.background) return n.style.background;
                    return '#fff';
                }} />
            </ReactFlow>
        </div>
    );
};

export default GraphCanvas;
