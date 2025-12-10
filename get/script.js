// ========================================
// DÉMO 1 : GET SIMPLE
// Objectif : Tu vas comprendre le flux basique de Fetch
// ========================================

const loadBtn = document.getElementById('loadBtn');
const resultDiv = document.getElementById('result');

// Fonction principale pour charger les utilisateurs
async function loadUsers() {
    try {
        // ÉTAPE 1 : Tu affiches un loader pour indiquer que ça charge
        resultDiv.innerHTML = '<div class="loading">⏳ Chargement des utilisateurs...</div>';

        // ÉTAPE 2 : Tu fais la requête GET vers l'API
        // fetch() renvoie une Promise, donc tu utilises await
        console.log('🚀 Envoi de la requête...');
        const response = await fetch('https://jsonplaceholder.typicode.com/users');

        // ÉTAPE 3 : Tu vérifies que la requête s'est bien passée
        // response.ok vérifie si le code HTTP est entre 200-299
        console.log('📡 Statut de la réponse:', response.status);
        if (!response.ok) {
            throw new Error(`Erreur HTTP! Status: ${response.status}`);
        }

        // ÉTAPE 4 : Tu transformes la réponse en JSON
        // .json() est aussi asynchrone, donc tu utilises await
        const users = await response.json();
        console.log('✅ Données reçues:', users);

        // ÉTAPE 5 : Tu affiches les utilisateurs dans le DOM
        displayUsers(users);

    } catch (error) {
        // ÉTAPE 6 : Tu gères les erreurs (réseau, parsing, etc.)
        console.error('❌ Erreur:', error);
        resultDiv.innerHTML = `
            <div class="error">
                <strong>❌ Erreur de chargement</strong><br>
                ${error.message}
            </div>
        `;
    }
}

// Fonction pour afficher les utilisateurs dans le DOM
function displayUsers(users) {
    // Tu utilises .map() pour transformer chaque user en HTML
    const html = users.map(user => `
        <div class="user-card">
            <h3>👤 ${user.name}</h3>
            <p><strong>Username :</strong> ${user.username}</p>
            <p><strong>Email :</strong> ${user.email}</p>
            <p><strong>Téléphone :</strong> ${user.phone}</p>
            <p><strong>Site web :</strong> ${user.website}</p>
            <p><strong>Entreprise :</strong> ${user.company.name}</p>
            <p><strong>Ville :</strong> ${user.address.city}</p>
        </div>
    `).join('');

    // Tu injectes le HTML dans le DOM
    resultDiv.innerHTML = html;
}

// Tu attaches l'événement click au bouton
loadBtn.addEventListener('click', loadUsers);

// ========================================
// 📚 POINTS CLÉS À RETENIR
// ========================================
// 1. fetch() retourne TOUJOURS une Promise
// 2. Tu dois utiliser async/await pour plus de lisibilité
// 3. Tu dois TOUJOURS vérifier response.ok avant de parser
// 4. .json() transforme automatiquement le JSON en objet JavaScript
// 5. Tu dois TOUJOURS gérer les erreurs avec try/catch
// 6. Tu dois donner un feedback visuel à l'utilisateur (loader)
// ========================================

// 💡 EXERCICES POUR TOI :
// 1. Modifie l'URL pour charger seulement 5 utilisateurs (?_limit=5)
// 2. Ajoute un compteur qui affiche le nombre d'utilisateurs chargés
// 3. Ajoute un bouton pour vider la liste
// 4. Stylise différemment les cartes paires et impaires
