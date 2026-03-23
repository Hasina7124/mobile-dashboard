// Sélection de l'élément conteneur
const cardsContainer = document.getElementById("cards");

// Fonction pour créer le HTML d'une carte
const createCard = ({ title, content }) => {
  return `
    <div class="card">
      <h2>${title}</h2>
      <p>${content}</p>
    </div>
  `;
};

// Fonction principale de chargement des données
const fetchData = async () => {
  try {
    // On affiche un état de chargement
    cardsContainer.innerHTML =
      '<div class="loading">Chargement des données...</div>';

    const response = await fetch("http://localhost:3000/api/data");

    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const data = await response.json();

    // Vérification simple que c'est un tableau
    if (!Array.isArray(data)) {
      throw new Error("Les données reçues ne sont pas un tableau");
    }

    // Injection des cartes
    if (data.length === 0) {
      cardsContainer.innerHTML =
        '<p style="text-align:center; padding:40px;">Aucune donnée disponible</p>';
    } else {
      cardsContainer.innerHTML = data.map((item) => createCard(item)).join("");
    }
  } catch (error) {
    console.error("Erreur lors du chargement :", error);
    cardsContainer.innerHTML = `
      <div style="color: #d93025; text-align:center; padding:40px;">
        <strong>Erreur de chargement</strong><br>
        ${error.message}<br>
        <small>Vérifiez que le serveur backend est lancé sur http://localhost:3000</small>
      </div>
    `;
  }
};

// Lancement automatique au chargement de la page
fetchData();
