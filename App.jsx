import ReactFlow, { addEdge } from "reactflow";
import "reactflow/dist/style.css";
import { useState } from "react";
import Sidebar from "./Sidebar";
import NodePanel from "./NodePanel";
import axios from "axios";

export default function App() {
  // 🔹 Nodes state
  const [nodes, setNodes] = useState([
    {
      id: "1",
      data: { label: "Start" },
      position: { x: 100, y: 100 }
    }
  ]);

  // 🔹 Edges state
  const [edges, setEdges] = useState([]);

  // 🔹 Selected node (for editing panel)
  const [selectedNode, setSelectedNode] = useState(null);

  // 🔹 Connect nodes
  const onConnect = (params) => {
    setEdges((eds) => addEdge(params, eds));
  };

  // 🔹 Add new node
  const addNode = (type) => {
    setNodes((nds) => [
      ...nds,
      {
        id: `${nds.length + 1}`,
        data: { label: type },
        position: {
          x: Math.random() * 400,
          y: Math.random() * 400
        }
      }
    ]);
  };

  // 🔹 Node click handler
  const onNodeClick = (event, node) => {
    setSelectedNode(node);
  };

  // 🔹 Update node data
  const updateNode = (id, newData) => {
    setNodes((nds) =>
      nds.map((node) =>
        node.id === id
          ? { ...node, data: newData }
          : node
      )
    );
  };

  // 🔹 STEP 8: Validation + API call
  const simulate = async () => {
    try {
      // ✅ Validation 1
      if (nodes.length === 0) {
        alert("Workflow is empty");
        return;
      }

      // ✅ Validation 2
      if (edges.length === 0) {
        alert("Connect at least one node");
        return;
      }

      // API call
      const res = await axios.post("http://localhost:5000/simulate", {
        nodes,
        edges
      });

      alert(res.data.steps.join("\n"));

    } catch (error) {
      console.error(error);
      alert("Error connecting to backend");
    }
  };

  return (
    <div style={{ display: "flex" }}>

      {/* Sidebar */}
      <Sidebar addNode={addNode} />

      {/* Main Canvas */}
      <div style={{ height: "100vh", width: "100%", position: "relative" }}>
        
        <ReactFlow
          nodes={nodes}
          edges={edges}
          onConnect={onConnect}
          onNodeClick={onNodeClick}
        />

        {/* ✅ STEP 7: Run Workflow Button */}
        <button
          onClick={simulate}
          style={{
            position: "absolute",
            top: 20,
            right: 20,
            padding: "10px 15px",
            background: "#2563eb",
            color: "white",
            border: "none",
            cursor: "pointer"
          }}
        >
          Run Workflow
        </button>

      </div>

      {/* Node Editing Panel */}
      <NodePanel
        selectedNode={selectedNode}
        updateNode={updateNode}
      />

    </div>
  );
}
      