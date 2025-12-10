// ========================================
// DÉMO 10 : DASHBOARD COMPLET
// Objectif : Tu vas apprendre à combiner TOUTES les techniques apprises
// ========================================

const refreshBtn = document.getElementById('refreshBtn');
const lastUpdateSpan = document.getElementById('lastUpdate');

// ========================================
// SYSTÈME DE CACHE
// Tu crées une classe pour gérer le cache avec TTL (Time To Live)
// ========================================

class SimpleCache {
    constructor(ttl = 60000) { // TTL par défaut = 60 secondes
        this.cache = new Map(); // Tu utilises une Map pour stocker les données
        this.ttl = ttl; // Durée de vie du cache
    }

    // Tu stockes une donnée dans le cache avec un timestamp
    set(key, data) {
        this.cache.set(key, {
            data: data,
            timestamp: Date.now()
        });
        console.log(`💾 Cache SET: ${key}`);
    }

    // Tu récupères une donnée du cache si elle n'est pas expirée
    get(key) {
        const item = this.cache.get(key);

        // Si l'item n'existe pas, tu retournes null
        if (!item) {
            console.log(`❌ Cache MISS: ${key}`);
            return null;
        }

        // Tu calcules l'âge de la donnée en cache
        const age = Date.now() - item.timestamp;

        // Si la donnée est trop vieille, tu la supprimes et retournes null
        if (age > this.ttl) {
            console.log(`⏰ Cache EXPIRED: ${key} (${Math.round(age/1000)}s)`);
            this.cache.delete(key);
            return null;
        }

        // Sinon tu retournes la donnée en cache
        console.log(`✅ Cache HIT: ${key} (${Math.round(age/1000)}s ago)`);
        return item.data;
    }

    // Tu vides tout le cache
    clear() {
        this.cache.clear();
        console.log('🗑️ Tu as vidé le cache');
    }
}

// Tu crées une instance de cache avec un TTL de 1 minute
const cache = new SimpleCache(60000);

// ========================================
// FONCTION FETCH AVEC CACHE
// Tu combines fetch et le système de cache
// ========================================

async function fetchWithCache(url, cacheKey) {
    // Tu vérifies d'abord si les données sont en cache
    const cachedData = cache.get(cacheKey);
    if (cachedData) {
        return { data: cachedData, fromCache: true };
    }

    // Si pas en cache, tu fais la requête
    const response = await fetch(url);
    if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
    }

    const data = await response.json();

    // Tu mets les données en cache pour la prochaine fois
    cache.set(cacheKey, data);

    return { data, fromCache: false };
}

// ========================================
// CHARGER TOUS LES WIDGETS
// Tu utilises Promise.allSettled pour charger tous les widgets en parallèle
// ========================================

async function loadDashboard() {
    refreshBtn.classList.add('loading');
    refreshBtn.disabled = true;

    try {
        // Tu charges tous les widgets en parallèle avec Promise.allSettled
        // (contrairement à Promise.all, allSettled ne s'arrête pas si une requête échoue)
        await Promise.allSettled([
            loadStats(),
            loadUsers(),
            loadPosts(),
            loadQuote(),
            loadDogImage(),
            loadActivity()
        ]);

        // Tu mets à jour l'heure de dernière mise à jour
        lastUpdateSpan.textContent = new Date().toLocaleTimeString('fr-FR');

    } catch (error) {
        console.error('❌ Erreur dashboard:', error);
    } finally {
        refreshBtn.classList.remove('loading');
        refreshBtn.disabled = false;
    }
}

// ========================================
// WIDGET 1 : STATISTIQUES
// Tu affiches des statistiques globales
// ========================================

async function loadStats() {
    try {
        // Tu utilises fetchWithCache pour récupérer les données
        const result = await fetchWithCache(
            'https://jsonplaceholder.typicode.com/users',
            'stats'
        );

        // Tu mets à jour l'indicateur de cache
        updateCacheIndicator('statsCacheIndicator', result.fromCache);

        const users = result.data;
        const totalPosts = users.length * 10; // Simulation
        const totalComments = users.length * 50;

        // Tu construis le HTML avec les statistiques
        document.getElementById('statsContent').innerHTML = `
            <div class="stat-grid">
                <div class="stat-box">
                    <div class="stat-number">${users.length}</div>
                    <div class="stat-label">Utilisateurs</div>
                </div>
                <div class="stat-box">
                    <div class="stat-number">${totalPosts}</div>
                    <div class="stat-label">Posts</div>
                </div>
                <div class="stat-box">
                    <div class="stat-number">${totalComments}</div>
                    <div class="stat-label">Commentaires</div>
                </div>
                <div class="stat-box">
                    <div class="stat-number">${users.length * 2}</div>
                    <div class="stat-label">Albums</div>
                </div>
            </div>
        `;
    } catch (error) {
        displayError('statsContent', error);
    }
}

// ========================================
// WIDGET 2 : UTILISATEURS
// Tu affiches les utilisateurs récents
// ========================================

async function loadUsers() {
    try {
        const result = await fetchWithCache(
            'https://jsonplaceholder.typicode.com/users?_limit=3',
            'users'
        );

        const users = result.data;

        // Tu mets à jour le badge avec le nombre d'utilisateurs
        document.getElementById('usersCount').textContent = users.length;

        // Tu construis une carte pour chaque utilisateur
        const html = users.map(user => `
            <div class="user-card">
                <div class="user-avatar">${user.name[0]}</div>
                <div class="user-info">
                    <h4>${user.name}</h4>
                    <p>📧 ${user.email}</p>
                    <p>🏢 ${user.company.name}</p>
                </div>
            </div>
        `).join('');

        document.getElementById('usersContent').innerHTML = html;

    } catch (error) {
        displayError('usersContent', error);
    }
}

// ========================================
// WIDGET 3 : POSTS RÉCENTS
// Tu affiches les articles les plus récents
// ========================================

async function loadPosts() {
    try {
        const result = await fetchWithCache(
            'https://jsonplaceholder.typicode.com/posts?_limit=4',
            'posts'
        );

        updateCacheIndicator('postsCacheIndicator', result.fromCache);

        const posts = result.data;

        // Tu construis une liste d'articles
        const html = posts.map(post => `
            <div class="list-item">
                <h4>${post.title}</h4>
                <p>${post.body.substring(0, 80)}...</p>
            </div>
        `).join('');

        document.getElementById('postsContent').innerHTML = html;

    } catch (error) {
        displayError('postsContent', error);
    }
}

// ========================================
// WIDGET 4 : CITATION DU JOUR
// Tu affiches une citation aléatoire
// ========================================

async function loadQuote() {
    try {
        const result = await fetchWithCache(
            'https://api.quotable.io/random',
            'quote'
        );

        updateCacheIndicator('quoteCacheIndicator', result.fromCache);

        const quote = result.data;

        // Tu affiches la citation avec son auteur
        document.getElementById('quoteContent').innerHTML = `
            <div class="quote-card">
                <div class="quote-text">"${quote.content}"</div>
                <div class="quote-author">— ${quote.author}</div>
            </div>
        `;

    } catch (error) {
        displayError('quoteContent', error);
    }
}

// ========================================
// WIDGET 5 : IMAGE DE CHIEN ALÉATOIRE
// Tu affiches une photo de chien mignon
// ========================================

async function loadDogImage() {
    try {
        const result = await fetchWithCache(
            'https://dog.ceo/api/breeds/image/random',
            'dog'
        );

        updateCacheIndicator('dogCacheIndicator', result.fromCache);

        const dog = result.data;

        // Tu affiches l'image du chien
        document.getElementById('dogContent').innerHTML = `
            <img src="${dog.message}" class="dog-image" alt="Random dog">
            <p style="text-align: center; color: #666;">Image aléatoire depuis Dog API</p>
        `;

    } catch (error) {
        displayError('dogContent', error);
    }
}

// ========================================
// WIDGET 6 : ACTIVITÉ SUGGÉRÉE
// Tu suggères une activité à faire
// ========================================

async function loadActivity() {
    try {
        const result = await fetchWithCache(
            'https://www.boredapi.com/api/activity',
            'activity'
        );

        updateCacheIndicator('activityCacheIndicator', result.fromCache);

        const activity = result.data;

        // Tu affiches l'activité suggérée avec ses détails
        document.getElementById('activityContent').innerHTML = `
            <div class="list-item">
                <h4>🎯 ${activity.activity}</h4>
                <p><strong>Type:</strong> ${activity.type}</p>
                <p><strong>Participants:</strong> ${activity.participants}</p>
                ${activity.price > 0 ? `<p><strong>Prix:</strong> ${'💰'.repeat(Math.ceil(activity.price * 5))}</p>` : ''}
            </div>
        `;

    } catch (error) {
        displayError('activityContent', error);
    }
}

// ========================================
// FONCTIONS UTILITAIRES
// ========================================

// Tu mets à jour l'indicateur visuel du cache
function updateCacheIndicator(id, fromCache) {
    const indicator = document.getElementById(id);
    if (fromCache) {
        indicator.className = 'cache-indicator cached';
        indicator.textContent = '💾 Cache';
    } else {
        indicator.className = 'cache-indicator fresh';
        indicator.textContent = '🔄 Fresh';
    }
}

// Tu affiches un message d'erreur
function displayError(elementId, error) {
    document.getElementById(elementId).innerHTML = `
        <div class="error">
            <strong>❌ Erreur</strong><br>
            ${error.message}
        </div>
    `;
}

// ========================================
// ÉVÉNEMENTS
// ========================================

// Tu gères le clic sur le bouton d'actualisation
refreshBtn.addEventListener('click', () => {
    cache.clear(); // Tu vides le cache pour forcer un rechargement
    loadDashboard();
});

// Tu programmes une actualisation automatique toutes les 5 minutes
setInterval(() => {
    console.log('🔄 Actualisation automatique...');
    loadDashboard();
}, 300000); // 5 minutes = 300000 ms

// Tu charges le dashboard au démarrage
loadDashboard();

// ========================================
// 📚 POINTS CLÉS À RETENIR
// ========================================
// 1. Tu utilises Promise.allSettled() pour charger en parallèle
// 2. Tu crées un système de cache simple avec Map et timestamp
// 3. Tu définis un TTL (Time To Live) pour expirer le cache
// 4. Tu affiches des indicateurs visuels (cache vs fresh)
// 5. Tu programmes des actualisations automatiques avec setInterval
// 6. Tu gères les erreurs par widget (une erreur ne casse pas tout)
// 7. Tu donnes un feedback visuel immédiat
// 8. Tu écris du code modulaire et réutilisable
// ========================================
