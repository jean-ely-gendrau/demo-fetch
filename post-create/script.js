// ========================================
// DÉMO 3 : POST - CRÉER DES DONNÉES
// Objectif : Tu vas apprendre à envoyer des données au serveur
// ========================================

const form = document.getElementById('postForm');
const sentDataDiv = document.getElementById('sentData');
const responseDiv = document.getElementById('response');
const submitBtn = document.getElementById('submitBtn');

// Tu écoutes l'événement submit du formulaire
form.addEventListener('submit', async (e) => {
    // IMPORTANT : Tu empêches le rechargement de la page
    e.preventDefault();

    // Tu désactives le bouton pendant l'envoi (bonne pratique UX)
    submitBtn.disabled = true;
    submitBtn.textContent = '⏳ Envoi en cours...';

    try {
        // ÉTAPE 1 : Tu récupères les données du formulaire
        const formData = {
            title: document.getElementById('title').value,
            body: document.getElementById('body').value,
            userId: parseInt(document.getElementById('userId').value),
            category: document.getElementById('category').value,
            createdAt: new Date().toISOString()
        };

        console.log('📤 Données à envoyer:', formData);

        // Tu affiches les données dans l'interface pour voir ce que tu envoies
        sentDataDiv.textContent = JSON.stringify(formData, null, 2);

        // ÉTAPE 2 : Tu fais la requête POST
        // ATTENTION : Pour POST, tu dois passer un objet d'options
        const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
            method: 'POST',  // Tu spécifies la méthode HTTP
            headers: {
                // CRUCIAL : Tu indiques que tu envoies du JSON
                'Content-Type': 'application/json',
                // Tu peux ajouter d'autres headers si besoin
                'Accept': 'application/json'
            },
            // IMPORTANT : Tu dois transformer ton objet JS en string JSON
            body: JSON.stringify(formData)
        });

        console.log('📡 Statut de la réponse:', response.status);

        // ÉTAPE 3 : Tu vérifies que ça s'est bien passé
        if (!response.ok) {
            throw new Error(`Erreur HTTP! Status: ${response.status}`);
        }

        // ÉTAPE 4 : Tu récupères la réponse du serveur
        // Le serveur renvoie souvent l'objet créé avec un ID
        const result = await response.json();
        console.log('✅ Réponse du serveur:', result);

        // ÉTAPE 5 : Tu affiches un message de succès
        displaySuccess(result);

        // ÉTAPE 6 : Tu réinitialises le formulaire pour une nouvelle saisie
        form.reset();

    } catch (error) {
        // Tu gères les erreurs de manière visible pour l'utilisateur
        console.error('❌ Erreur:', error);
        responseDiv.innerHTML = `
            <div class="error">
                <strong>❌ Erreur lors de la création</strong><br>
                ${error.message}
            </div>
        `;
    } finally {
        // finally s'exécute TOUJOURS (succès ou erreur)
        // Tu réactives le bouton
        submitBtn.disabled = false;
        submitBtn.textContent = '🚀 Créer le post';
    }
});

// Fonction pour afficher le message de succès
function displaySuccess(data) {
    responseDiv.innerHTML = `
        <div class="success-message">
            <strong>✅ Post créé avec succès!</strong><br>
            ID du post créé: <strong>#${data.id}</strong>
        </div>
        <div class="post-card">
            <h4>${data.title}</h4>
            <p>${data.body}</p>
            <div class="meta">
                <span>👤 User ID: ${data.userId}</span>
                <span>🆔 Post ID: ${data.id}</span>
                ${data.category ? `<span>🏷️ ${data.category}</span>` : ''}
            </div>
        </div>
        <div class="code-block" style="margin-top: 15px;">
${JSON.stringify(data, null, 2)}
        </div>
    `;
}

// ========================================
// 📚 POINTS CLÉS À RETENIR
// ========================================
// 1. Pour POST, tu dois spécifier method: 'POST' dans les options
// 2. Le header 'Content-Type' indique le format (ici JSON)
// 3. body doit être une STRING, donc tu utilises JSON.stringify()
// 4. Le serveur te renvoie souvent l'objet créé avec un ID généré
// 5. Tu dois TOUJOURS gérer les erreurs et donner un feedback visuel
// 6. JSONPlaceholder simule la création (pas de vraie base de données)
// 7. e.preventDefault() empêche le rechargement de la page
// 8. finally s'exécute toujours, c'est parfait pour réactiver un bouton
// ========================================

// 💡 EXERCICES POUR TOI :
// 1. Ajoute un champ "tags" qui accepte plusieurs tags (array)
// 2. Valide que le titre fait au moins 5 caractères
// 3. Ajoute un compteur de caractères pour le body
// 4. Sauvegarde les posts créés dans localStorage
// 5. Affiche une liste des posts créés pendant la session
// 6. Ajoute un bouton pour supprimer un post (méthode DELETE)
