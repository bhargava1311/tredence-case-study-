export default function Sidebar({ addNode }) {
  return (
    <div className="sidebar">
      <button onClick={() => addNode("Task")}>Task</button>
      <button onClick={() => addNode("Approval")}>Approval</button>
      <button onClick={() => addNode("Automation")}>Automation</button>
    </div>
  );
}