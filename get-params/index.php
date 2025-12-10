<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Démo 2 - GET avec Paramètres | Fetch API</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Démo 2 : GET avec Paramètres</h1>
        <p class="subtitle">Rechercher des pays avec filtres</p>

        <div class="info-box">
            <strong>Objectif :</strong> Utiliser des paramètres d'URL pour filtrer les résultats<br>
            <strong>API :</strong> REST Countries (https://restcountries.com/)<br>
            <strong>Fonctionnalités :</strong> Recherche par nom, filtres par région
        </div>

        <div class="search-box">
            <input type="text" id="searchInput" placeholder="Chercher un pays (France, Japan, Brazil...)">
            <button id="searchBtn">Rechercher</button>
        </div>

        <div class="filters">
            <button class="filter-btn active" data-region="all">Tous</button>
            <button class="filter-btn" data-region="europe">Europe</button>
            <button class="filter-btn" data-region="asia">Asie</button>
            <button class="filter-btn" data-region="africa">Afrique</button>
            <button class="filter-btn" data-region="americas">Amériques</button>
            <button class="filter-btn" data-region="oceania">Océanie</button>
        </div>

        <div class="stats" id="stats" style="display: none;">
            <div class="stat-box">
                <div class="number" id="countryCount">0</div>
                <div class="label">Pays trouvés</div>
            </div>
            <div class="stat-box">
                <div class="number" id="totalPopulation">0</div>
                <div class="label">Population totale</div>
            </div>
        </div>

        <div id="result"></div>

        <div class="code-example">
// Tu construis une URL avec paramètres comme ceci :
const url = `https://restcountries.com/v3.1/name/${searchTerm}`;

// Ou avec une région :
const url = `https://restcountries.com/v3.1/region/${region}`;

// Puis tu fais la requête :
const response = await fetch(url);
const countries = await response.json();
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
