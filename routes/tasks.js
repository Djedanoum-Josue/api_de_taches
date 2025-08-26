const express = require("express");
const router = express.Router();

// Stockage en mémoire
let tasks = [];

// GET /tasks -> liste toutes les tâches
router.get("/", (req, res) => {
  res.json(tasks);
});

// POST /tasks -> ajoute une nouvelle tâche
router.post("/", (req, res) => {
  const { title } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Le champ 'title' est obligatoire" });
  }

  const newTask = {
    id: tasks.length + 1,
    title,
  };
  tasks.push(newTask);

  res.status(201).json(newTask);
});

module.exports = router;
