<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Démo 1 - GET Simple | Fetch API</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Démo 1 : GET Simple</h1>
        <p class="subtitle">Récupérer une liste d'utilisateurs</p>

        <div class="info-box">
            <strong>Objectif :</strong> Apprendre à faire une requête GET basique et afficher les données.<br>
            <strong>API :</strong> JSONPlaceholder (API de test gratuite)<br>
            <strong>Données :</strong> Liste de 10 utilisateurs fictifs
        </div>

        <button id="loadBtn">Charger les utilisateurs</button>

        <div id="result"></div>

        <div class="code-example">
// Code utilisé dans cette démo :
async function loadUsers() {
    const response = await fetch('https://jsonplaceholder.typicode.com/users');
    const users = await response.json();
    return users;
}
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
