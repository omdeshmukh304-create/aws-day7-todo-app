const express = require("express");

const app = express();
const PORT = 3000;

app.use(express.json());

let todos = [
  { id: 1, task: "Learn AWS CodePipeline", completed: false },
  { id: 2, task: "Build CI/CD Pipeline", completed: false }
];

app.get("/", (req, res) => {
  res.send(`
    <h1>🚀 AWS Day 7 Todo App</h1>
    <p>Application is running successfully!</p>
    <h2>Tasks</h2>
    <ul>
      ${todos.map(todo => `<li>${todo.task}</li>`).join("")}
    </ul>
  `);
});

app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});