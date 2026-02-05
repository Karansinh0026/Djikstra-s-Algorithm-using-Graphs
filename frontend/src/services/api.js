import axios from 'axios';

const API_URL = 'http://localhost:8000'; // Default FastAPI port

export const api = {
    addNode: async (id, label) => {
        const response = await axios.post(`${API_URL}/nodes`, { id, label });
        return response.data;
    },
    addEdge: async (source, target, weight) => {
        const response = await axios.post(`${API_URL}/edges`, { source, target, weight });
        return response.data;
    },
    getGraph: async () => {
        const response = await axios.get(`${API_URL}/graph`);
        return response.data;
    },
    getShortestPath: async (startNode, endNode) => {
        const response = await axios.post(`${API_URL}/shortest-path`, { 
            start_node: startNode, 
            end_node: endNode 
        });
        return response.data;
    },
    clearGraph: async () => {
        const response = await axios.delete(`${API_URL}/clear`);
        return response.data;
    },
    deleteNode: async (nodeId) => {
        const response = await axios.delete(`${API_URL}/nodes/${nodeId}`);
        return response.data;
    },
    deleteEdge: async (source, target) => {
        const response = await axios.delete(`${API_URL}/edges/${source}/${target}`);
        return response.data;
    },
    updateNodePosition: async (nodeId, x, y) => {
        const response = await axios.patch(`${API_URL}/nodes/${nodeId}`, { x, y });
        return response.data;
    }
};
