import express from "express";
import TaskRepository from "./repository/task.repository.ts";

const app = express();
const taskRepository = new TaskRepository();

app.get("/", (req, res) => {
  res.json(taskRepository.findAll());
});

export default app;
