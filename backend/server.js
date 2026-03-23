const express = require("express");
const cors = require("cors");

const app = express();

// Middleware
app.use(express.json()); // pour parser les JSON dans le body (utile plus tard)
app.use(
  cors({
    origin: "http://localhost:5173", // ← change ici selon ton frontend (Vite = 5173, Live Server = souvent 5500)
    methods: ["GET", "POST", "PUT", "DELETE"], // méthodes autorisées
    allowedHeaders: ["Content-Type", "Authorization"],
  }),
);

// Route principale de l'API
app.get("/api/data", (req, res) => {
  const mockData = [
    {
      title: "Ventes du jour",
      content: "124 580 Ar • +18% vs hier",
    },
    {
      title: "Utilisateurs actifs",
      content: "2 341 personnes connectées maintenant",
    },
    {
      title: "Taux de conversion",
      content: "4.8% • Objectif atteint : 5%",
    },
    {
      title: "Commandes en attente",
      content: "17 commandes à traiter d'urgence",
    },
    {
      title: "Stock critique",
      content: "3 produits sous le seuil minimum",
    },
  ];

  res.status(200).json(mockData);
});

// Gestion des routes non trouvées (404)
app.use((req, res) => {
  res.status(404).json({ error: "Endpoint non trouvé" });
});

// Gestion globale des erreurs
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Erreur serveur interne" });
});

// Lancement du serveur
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur API démarré sur http://localhost:${PORT}`);
  console.log(`Endpoint de test : http://localhost:${PORT}/api/data`);
});
