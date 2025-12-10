// ========================================
// DÉMO 2 : GET AVEC PARAMÈTRES D'URL
// Objectif : Tu vas apprendre à passer des paramètres dans tes URLs
// ========================================

const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const resultDiv = document.getElementById('result');
const filterBtns = document.querySelectorAll('.filter-btn');
const statsDiv = document.getElementById('stats');

let currentRegion = 'all';

// Fonction pour chercher un pays par nom
async function searchCountry() {
    const searchTerm = searchInput.value.trim();

    // Tu vérifies que l'utilisateur a bien saisi quelque chose
    if (!searchTerm) {
        alert('⚠️ Veuillez entrer un nom de pays');
        return;
    }

    try {
        // Tu affiches un loader pendant le chargement
        resultDiv.innerHTML = '<div class="loading">🔍 Recherche en cours...</div>';
        statsDiv.style.display = 'none';

        // IMPORTANT : Tu construis l'URL avec des template literals
        // Le paramètre 'searchTerm' est intégré directement dans l'URL
        const url = `https://restcountries.com/v3.1/name/${searchTerm}`;
        console.log('🔗 URL construite:', url);

        // Tu fais la requête comme d'habitude
        const response = await fetch(url);

        // Tu vérifies que le pays existe
        if (!response.ok) {
            throw new Error('Pays non trouvé');
        }

        // Tu récupères les données JSON
        const countries = await response.json();
        console.log('✅ Résultats:', countries);

        // Tu affiches les résultats
        displayCountries(countries);

    } catch (error) {
        console.error('❌ Erreur:', error);
        resultDiv.innerHTML = `
            <div class="error">
                <strong>❌ Aucun résultat</strong><br>
                Pays "${searchInput.value}" non trouvé. Essaye un autre nom.
            </div>
        `;
    }
}

// Fonction pour filtrer par région
async function filterByRegion(region) {
    try {
        resultDiv.innerHTML = '<div class="loading">🌍 Chargement des pays...</div>';
        statsDiv.style.display = 'none';

        // Tu construis une URL différente selon la région
        let url;
        if (region === 'all') {
            // Pour tous les pays, pas besoin de paramètre
            url = 'https://restcountries.com/v3.1/all';
        } else {
            // Pour une région spécifique, tu ajoutes le paramètre
            url = `https://restcountries.com/v3.1/region/${region}`;
        }

        console.log('🔗 URL construite:', url);

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error(`Erreur HTTP! Status: ${response.status}`);
        }

        const countries = await response.json();
        console.log(`✅ ${countries.length} pays trouvés`);

        // Tu tries les pays par population (du plus grand au plus petit)
        countries.sort((a, b) => b.population - a.population);

        // Tu limites à 10 pays pour ne pas surcharger l'affichage
        const topCountries = countries.slice(0, 10);

        displayCountries(topCountries, countries.length);

    } catch (error) {
        console.error('❌ Erreur:', error);
        resultDiv.innerHTML = `
            <div class="error">
                <strong>❌ Erreur de chargement</strong><br>
                ${error.message}
            </div>
        `;
    }
}

// Fonction pour afficher les pays dans le DOM
function displayCountries(countries, totalCount = null) {
    // Tu calcules les statistiques
    const totalPopulation = countries.reduce((sum, c) => sum + (c.population || 0), 0);

    // Tu affiches les stats
    document.getElementById('countryCount').textContent = totalCount || countries.length;
    document.getElementById('totalPopulation').textContent = formatNumber(totalPopulation);
    statsDiv.style.display = 'flex';

    // Tu crées le HTML pour chaque pays
    const html = countries.map(country => `
        <div class="country-card">
            <img src="${country.flags.png}" alt="${country.name.common}" class="country-flag">
            <div class="country-info">
                <h3>${country.flag} ${country.name.common}</h3>
                <p><strong>Nom officiel :</strong> ${country.name.official}</p>
                <p><strong>Capitale :</strong> ${country.capital ? country.capital[0] : 'N/A'}</p>
                <p><strong>Région :</strong> ${country.region} (${country.subregion || 'N/A'})</p>
                <p><strong>Population :</strong> ${formatNumber(country.population)}</p>
                <p><strong>Superficie :</strong> ${formatNumber(country.area)} km²</p>
                <p><strong>Langues :</strong> ${country.languages ? Object.values(country.languages).join(', ') : 'N/A'}</p>
                <p><strong>Monnaies :</strong> ${country.currencies ? Object.values(country.currencies).map(c => c.name).join(', ') : 'N/A'}</p>
            </div>
        </div>
    `).join('');

    resultDiv.innerHTML = html;
}

// Fonction utilitaire pour formater les nombres avec des espaces
function formatNumber(num) {
    return new Intl.NumberFormat('fr-FR').format(num);
}

// Tu attaches les événements
searchBtn.addEventListener('click', searchCountry);

// Tu permets de valider avec la touche Entrée
searchInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchCountry();
    }
});

// Tu gères les clics sur les filtres de région
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        // Tu retires la classe 'active' de tous les boutons
        filterBtns.forEach(b => b.classList.remove('active'));
        // Tu l'ajoutes au bouton cliqué
        btn.classList.add('active');

        // Tu récupères la région et tu lances le filtre
        const region = btn.dataset.region;
        currentRegion = region;
        filterByRegion(region);
    });
});

// Tu charges les pays d'Europe au démarrage de la page
window.addEventListener('load', () => {
    filterByRegion('europe');
});

// ========================================
// 📚 POINTS CLÉS À RETENIR
// ========================================
// 1. Tu passes des paramètres directement dans l'URL
// 2. Tu utilises les template literals (``) pour construire l'URL
// 3. Différents endpoints = différentes données (name, region, all)
// 4. Tu peux trier et limiter les résultats côté client
// 5. Formatter les nombres améliore la lisibilité
// ========================================

// 💡 EXERCICES POUR TOI :
// 1. Ajoute un filtre pour chercher par capitale
// 2. Affiche tous les pays (pas seulement 10) avec un scroll
// 3. Ajoute un tri par nom alphabétique
// 4. Crée un bouton pour charger des pays aléatoires
// 5. Affiche la densité de population (habitants/km²)
