const express = require("express");
const app = express();

// Middleware pour la lecture du JSON
app.use(express.json());

// Importation des  des routes
const taskRoutes = require("./routes/tasks");

// Utilisation les routes
app.use("/tasks", taskRoutes);

// demarrage du serveur
app.listen(3000, () => {
  console.log("Serveur démarré sur http://localhost:3000");
});
