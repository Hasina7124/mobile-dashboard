// server.js
const express = require("express");
const cors = require("cors");

const app = express();

app.use(express.json());

// Configuration CORS améliorée
app.use(
  cors({
    origin: "http://localhost:5173", // ton frontend Vite
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization", "Cache-Control"], // ← AJOUT ICI
    exposedHeaders: ["Content-Type"], // optionnel mais propre
  }),
);

// Le reste de ton code reste identique...
app.get("/api/data", (req, res) => {
  const mockData = [
    { title: "Ventes du jour.", content: "124 580 Ar • +18% vs hier" },
    {
      title: "Utilisateurs actifs",
      content: "2 341 personnes connectées maintenant",
    },
    { title: "Taux de conversion", content: "4.8% • Objectif atteint : 5%" },
    {
      title: "Commandes en attente",
      content: "17 commandes à traiter d'urgence",
    },
    { title: "Stock critique", content: "3 produits sous le seuil minimum" },
  ];

  res.status(200).json(mockData);
});

app.use((req, res) => {
  res.status(404).json({ error: "Endpoint non trouvé" });
});

app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(500).json({ error: "Erreur serveur interne" });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Serveur API démarré sur http://localhost:${PORT}`);
});
