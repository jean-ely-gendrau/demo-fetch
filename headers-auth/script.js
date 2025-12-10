// ========================================
// DÉMO 4 : HEADERS ET AUTHENTIFICATION
// Objectif : Tu vas maîtriser les en-têtes HTTP
// ========================================

const usernameInput = document.getElementById('usernameInput');
const searchBtn = document.getElementById('searchBtn');
const resultDiv = document.getElementById('result');
const sentHeadersDiv = document.getElementById('sentHeaders');
const receivedHeadersDiv = document.getElementById('receivedHeaders');

async function searchGitHubUser() {
    const username = usernameInput.value.trim();

    if (!username) {
        alert('⚠️ Entre un nom d\'utilisateur');
        return;
    }

    try {
        resultDiv.innerHTML = '<div class="loading">🔍 Recherche en cours...</div>';

        // ========================================
        // CONSTRUCTION DES HEADERS
        // Les headers sont des métadonnées que tu envoies avec ta requête
        // ========================================
        const headers = {
            // Accept : tu indiques quel format de données tu acceptes
            'Accept': 'application/vnd.github.v3+json',

            // Content-Type : tu spécifies le type de données que TU envoies (utile pour POST/PUT)
            'Content-Type': 'application/json',

            // User-Agent : tu identifies ton application (certaines API l'exigent)
            'User-Agent': 'Fetch-Demo-App',

            // Header spécifique à l'API GitHub
            'X-GitHub-Api-Version': '2022-11-28'

            // AUTHENTIFICATION (si tu avais un token) :
            // Tu utiliserais cette ligne pour t'authentifier
            // 'Authorization': 'Bearer VOTRE_TOKEN_ICI'
        };

        // Tu affiches les headers que tu vas envoyer
        displaySentHeaders(headers);

        console.log('📤 Headers que tu envoies:', headers);

        // ========================================
        // REQUÊTE AVEC HEADERS
        // Tu passes les headers dans le deuxième paramètre de fetch
        // ========================================
        const userResponse = await fetch(`https://api.github.com/users/${username}`, {
            method: 'GET',
            headers: headers  // Tu passes tes headers ici
        });

        // Tu affiches les headers que tu as reçus
        displayReceivedHeaders(userResponse);

        if (!userResponse.ok) {
            throw new Error(`Utilisateur non trouvé (${userResponse.status})`);
        }

        const userData = await userResponse.json();
        console.log('✅ Données utilisateur:', userData);

        // Tu récupères maintenant les repos de l'utilisateur
        const reposResponse = await fetch(userData.repos_url, {
            headers: headers  // Tu utilises les mêmes headers
        });

        if (!reposResponse.ok) {
            throw new Error('Erreur récupération repos');
        }

        const reposData = await reposResponse.json();
        console.log('✅ Repos récupérés:', reposData);

        // Tu affiches les résultats
        displayResults(userData, reposData);

    } catch (error) {
        console.error('❌ Erreur:', error);
        resultDiv.innerHTML = `
            <div class="error">
                <strong>❌ Erreur</strong><br>
                ${error.message}
            </div>
        `;
    }
}

// Fonction pour afficher les headers que tu envoies
function displaySentHeaders(headers) {
    const lines = Object.entries(headers).map(([key, value]) =>
        `<div class="header-line"><span class="header-key">${key}:</span> <span class="header-value">${value}</span></div>`
    ).join('');

    sentHeadersDiv.innerHTML = lines;
}

// Fonction pour afficher les headers que tu reçois
function displayReceivedHeaders(response) {
    const headers = [];

    // Les headers importants de l'API GitHub
    const importantHeaders = [
        'content-type',
        'x-ratelimit-limit',        // Nombre max de requêtes autorisées
        'x-ratelimit-remaining',    // Nombre de requêtes restantes
        'x-ratelimit-reset',        // Timestamp de réinitialisation
        'x-github-request-id',
        'status'
    ];

    // Tu parcours les headers importants
    importantHeaders.forEach(header => {
        const value = response.headers.get(header);
        if (value) {
            headers.push(`<div class="header-line"><span class="header-key">${header}:</span> <span class="header-value">${value}</span></div>`);
        }
    });

    // Tu ajoutes le status HTTP en premier
    headers.unshift(`<div class="header-line"><span class="header-key">HTTP Status:</span> <span class="header-value">${response.status} ${response.statusText}</span></div>`);

    receivedHeadersDiv.innerHTML = headers.join('');

    // Tu vérifies les limites de taux (rate limit)
    const rateLimit = response.headers.get('x-ratelimit-limit');
    const rateRemaining = response.headers.get('x-ratelimit-remaining');

    if (rateLimit && rateRemaining) {
        console.log(`📊 Rate Limit: ${rateRemaining}/${rateLimit} requêtes restantes`);
    }
}

// Fonction pour afficher le profil et les repos
function displayResults(user, repos) {
    // Tu tries les repos par nombre d'étoiles
    const topRepos = repos
        .sort((a, b) => b.stargazers_count - a.stargazers_count)
        .slice(0, 5);

    const html = `
        <div class="panel">
            <h3>👤 Profil</h3>
            <div class="user-profile">
                <img src="${user.avatar_url}" alt="${user.login}" class="user-avatar">
                <div class="user-info">
                    <h2>${user.name || user.login}</h2>
                    <p>@${user.login}</p>
                    ${user.bio ? `<p><em>${user.bio}</em></p>` : ''}
                    ${user.location ? `<p>📍 ${user.location}</p>` : ''}
                    ${user.blog ? `<p>🔗 <a href="${user.blog}" target="_blank">${user.blog}</a></p>` : ''}
                    <div class="user-stats">
                        <div class="stat">
                            <div class="stat-number">${user.public_repos}</div>
                            <div class="stat-label">Repos</div>
                        </div>
                        <div class="stat">
                            <div class="stat-number">${user.followers}</div>
                            <div class="stat-label">Followers</div>
                        </div>
                        <div class="stat">
                            <div class="stat-number">${user.following}</div>
                            <div class="stat-label">Following</div>
                        </div>
                    </div>
                </div>
            </div>
        </div>

        <div class="panel" style="margin-top: 20px;">
            <h3>⭐ Top 5 Repositories</h3>
            ${topRepos.map(repo => `
                <div class="repo-card">
                    <h4>
                        📦 ${repo.name}
                        <span class="badge ${repo.private ? 'private' : 'public'}">
                            ${repo.private ? '🔒 Private' : '🌐 Public'}
                        </span>
                    </h4>
                    ${repo.description ? `<p>${repo.description}</p>` : ''}
                    <div class="repo-meta">
                        <span>⭐ ${repo.stargazers_count} stars</span>
                        <span>🍴 ${repo.forks_count} forks</span>
                        ${repo.language ? `<span>💻 ${repo.language}</span>` : ''}
                        <span>📅 Mis à jour: ${new Date(repo.updated_at).toLocaleDateString('fr-FR')}</span>
                    </div>
                </div>
            `).join('')}
        </div>
    `;

    resultDiv.innerHTML = html;
}

// Tu attaches les événements
searchBtn.addEventListener('click', searchGitHubUser);

usernameInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchGitHubUser();
    }
});

// Tu charges un profil par défaut au démarrage
window.addEventListener('load', () => {
    searchGitHubUser();
});

// ========================================
// 📚 POINTS CLÉS À RETENIR
// ========================================
// 1. Les headers sont des métadonnées sur la requête/réponse
// 2. Accept : type de données que TU acceptes en retour
// 3. Content-Type : type de données que TU envoies
// 4. Authorization : pour t'authentifier (Bearer token, API key, etc.)
// 5. User-Agent : identifie ton application (certaines API l'exigent)
// 6. Les headers de réponse contiennent des infos utiles (rate limit, etc.)
// 7. GitHub API limite : 60 requêtes/heure SANS auth, 5000/heure AVEC auth
// 8. Tu accèdes aux headers de réponse avec response.headers.get('nom-header')
// ========================================

// 🔐 EXEMPLE D'AUTHENTIFICATION AVEC TOKEN :
// Si tu avais un token GitHub, tu ferais comme ça :
/*
const token = 'ghp_VotreTokenGitHubIci';
const headers = {
    'Authorization': `Bearer ${token}`,
    'Accept': 'application/vnd.github.v3+json'
};
*/

// 💡 EXERCICES POUR TOI :
// 1. Crée un compte GitHub et génère un Personal Access Token
// 2. Utilise le token pour augmenter la limite de requêtes
// 3. Affiche le nombre de requêtes restantes dans l'interface
// 4. Ajoute un warning quand il reste moins de 10 requêtes
// 5. Affiche d'autres headers de réponse (date, server, etc.)
// ========================================
