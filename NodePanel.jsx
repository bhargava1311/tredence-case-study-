export default function NodePanel({ selectedNode, updateNode }) {
  if (!selectedNode) {
    return <div style={{ padding: 10 }}>Select a node</div>;
  }

  return (
    <div style={{ padding: 10, width: "250px", background: "#eee" }}>
      <h3>Edit Node</h3>

      <label>Title:</label>
      <input
        type="text"
        value={selectedNode.data.label}
        onChange={(e) =>
          updateNode(selectedNode.id, {
            ...selectedNode.data,
            label: e.target.value
          })
        }
      />

      <br /><br />

      <label>Description:</label>
      <input
        type="text"
        value={selectedNode.data.description || ""}
        onChange={(e) =>
          updateNode(selectedNode.id, {
            ...selectedNode.data,
            description: e.target.value
          })
        }
      />
    </div>
  );
}