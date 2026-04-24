const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

app.get("/automations", (req, res) => {
  res.json([
    { id: "send_email", label: "Send Email", params: ["to", "subject"] },
    { id: "generate_doc", label: "Generate Document", params: ["template"] }
  ]);
});

app.post("/simulate", (req, res) => {
  const workflow = req.body;

  res.json({
    steps: workflow.nodes.map((n, i) => `Step ${i + 1}: ${n.data.label}`)
  });
});

app.listen(5000, () => console.log("Server running on 5000"));