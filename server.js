const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let workflows = [
  { id: 1, name: "Design Task", status: "pending" },
  { id: 2, name: "Development Task", status: "completed" },
  { id: 3, name: "Testing Task", status: "pending" }
];

workflows = workflows.map(w => ({
  ...w,
  status: w.status || "pending"
}));

app.get("/api/workflows", (req, res) => {
  res.json(workflows);
});

app.post("/api/workflows", (req, res) => {
  const { name } = req.body;

  const newWorkflow = {
    id: Date.now(),
    name: name,
    status: "pending" 
  };

  workflows.push(newWorkflow);
  res.json(newWorkflow);
});

app.delete("/api/workflows/:id", (req, res) => {
  const id = parseInt(req.params.id);

  workflows = workflows.filter(w => w.id !== id);

  res.json({ message: "Deleted successfully" });
});

app.put("/api/workflows/:id", (req, res) => {
  const id = parseInt(req.params.id);
  const { name, status } = req.body;

  const workflow = workflows.find(w => w.id === id);

  if (workflow) {
    workflow.name = name;
    workflow.status = status; 
    res.json({ message: "Updated successfully" });
  } else {
    res.status(404).json({ message: "Workflow not found" });
  }
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`🔥 Backend running on http://localhost:${PORT}`);
});