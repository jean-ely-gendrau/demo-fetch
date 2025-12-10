<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Démo 4 - Headers & Auth | Fetch API</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Démo 4 : Headers & Authentification</h1>
        <p class="subtitle">Utiliser des headers pour communiquer avec les API</p>

        <div class="info-box">
            <strong>Objectif :</strong> Comprendre le rôle des headers HTTP et gérer l'authentification<br>
            <strong>API :</strong> GitHub API (publique - pas de token requis pour cette démo)<br>
            <strong>Headers :</strong> Content-Type, Accept, User-Agent, Authorization...
        </div>

        <div class="search-box">
            <input type="text" id="usernameInput" placeholder="Nom d'utilisateur GitHub (ex: torvalds, gaearon, tj)" value="torvalds">
            <button id="searchBtn">Rechercher</button>
        </div>

        <div class="grid">
            <div class="panel">
                <h3>Headers envoyés</h3>
                <div id="sentHeaders" class="headers-display">
// Headers apparaîtront ici...
                </div>
            </div>

            <div class="panel">
                <h3>Headers reçus</h3>
                <div id="receivedHeaders" class="headers-display">
// Headers apparaîtront ici...
                </div>
            </div>
        </div>

        <div id="result"></div>
    </div>

    <script src="script.js"></script>
</body>
</html>
