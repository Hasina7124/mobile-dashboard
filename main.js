// Sélection de l'élément conteneur
const cardsContainer = document.getElementById("cards");

// Local storage
const STORAGE_KEY = "cachedData";

// Fonction pour créer le HTML d'une carte
const createCard = ({ title, content }) => {
  return `
    <div class="card">
      <h2>${title}</h2>
      <p>${content}</p>
    </div>
  `;
};

// Afficher les données
const renderData = (data) => {
  if (!Array.isArray(data) || data.length === 0) {
    cardsContainer.innerHTML =
      '<p style="text-align:center; padding:40px;">Aucune donnée disponible</p>';
    return;
  }
  cardsContainer.innerHTML = data.map(createCard).join("");
};

// Sauvegarder dans localStorage
const saveToCache = (data) => {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (e) {
    console.warn("Impossible de sauvegarder le cache", e);
  }
};

// Charger depuis localStorage
const loadFromCache = () => {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    return cached ? JSON.parse(cached) : null;
  } catch (e) {
    console.warn("Erreur lecture cache", e);
    return null;
  }
};

// Fonction principale de chargement des données
const fetchData = async () => {
  const cachedData = loadFromCache();

  // Afficher immédiatement les données du cache si elles existent
  if (cachedData) {
    renderData(cachedData);
  } else {
    cardsContainer.innerHTML =
      '<div class="loading">Chargement des données...</div>';
  }

  try {
    const response = await fetch("http://localhost:3000/api/data", {
      cache: "no-store", // ← force le navigateur à aller sur le réseau à chaque fois
    });
    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const freshData = await response.json();

    if (Array.isArray(freshData)) {
      renderData(freshData); // Mise à jour de l'interface
      saveToCache(freshData); // Sauvegarde dans localStorage
    }
  } catch (error) {
    // On ne fait RIEN ici → on garde les données du cache déjà affichées
    console.warn(
      "Serveur inaccessible → utilisation des données en cache",
      error.message,
    );
  }
};

// Lancement automatique au chargement de la page
fetchData();

// Synchronisation automatique quand la connexion revient
window.addEventListener("online", () => {
  console.log("🌐 Connexion rétablie → synchronisation...");
  fetchData();
});

// Synchronisation périodique (toutes les 3 secondes)
setInterval(() => {
  if (navigator.onLine) {
    fetchData();
  }
}, 3000);
