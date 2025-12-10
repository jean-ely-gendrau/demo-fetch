<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Démo 9 - Météo API | Fetch API</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Démo 9 : Météo en temps réel</h1>
        <p class="subtitle">API météo avec géolocalisation</p>

        <div class="info-box">
            <strong>Objectif :</strong> Utiliser une vraie API météo avec géolocalisation<br>
            <strong>API :</strong> Open-Meteo (gratuite, pas de clé requise)<br>
            <strong>Fonctionnalités :</strong> Géolocalisation + Recherche de ville
        </div>

        <button id="geoBtn" style="width: 100%; margin-bottom: 20px;">
            Utiliser ma position
        </button>

        <div class="search-box">
            <input type="text" id="cityInput" placeholder="Rechercher une ville (Paris, Tokyo, New York...)">
            <button id="searchBtn">Rechercher</button>
        </div>

        <div class="quick-cities">
            <button class="city-btn" data-city="Paris">Paris</button>
            <button class="city-btn" data-city="London">Londres</button>
            <button class="city-btn" data-city="Tokyo">Tokyo</button>
            <button class="city-btn" data-city="New York">New York</button>
            <button class="city-btn" data-city="Sydney">Sydney</button>
        </div>

        <div id="result"></div>
    </div>

    <script src="script.js"></script>
</body>
</html>
