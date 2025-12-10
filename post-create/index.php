<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Démo 3 - POST pour créer | Fetch API</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Démo 3 : POST - Créer des données</h1>
        <p class="subtitle">Envoyer des données au serveur avec la méthode POST</p>

        <div class="info-box">
            <strong>Objectif :</strong> Apprendre à envoyer des données avec POST et gérer la réponse<br>
            <strong>API :</strong> JSONPlaceholder (API de test - les données ne sont pas vraiment sauvegardées)<br>
            <strong>Concept :</strong> POST = Créer une nouvelle ressource sur le serveur
        </div>

        <form id="postForm">
            <div class="form-grid">
                <div class="form-group full">
                    <label for="title">Titre du post *</label>
                    <input type="text" id="title" required placeholder="Ex: Mon premier article">
                </div>

                <div class="form-group">
                    <label for="userId">User ID *</label>
                    <select id="userId" required>
                        <option value="">-- Choisir --</option>
                        <option value="1">User 1</option>
                        <option value="2">User 2</option>
                        <option value="3">User 3</option>
                    </select>
                </div>

                <div class="form-group">
                    <label for="category">Catégorie</label>
                    <select id="category">
                        <option value="tech">Technologie</option>
                        <option value="sport">Sport</option>
                        <option value="culture">Culture</option>
                    </select>
                </div>

                <div class="form-group full">
                    <label for="body">Contenu du post *</label>
                    <textarea id="body" required placeholder="Écris ton contenu ici..."></textarea>
                </div>
            </div>

            <button type="submit" id="submitBtn">Créer le post</button>
        </form>

        <div class="split-view">
            <div class="panel">
                <h3>Données envoyées</h3>
                <div id="sentData" class="code-block">// Les données apparaîtront ici...</div>
            </div>

            <div class="panel">
                <h3>Réponse du serveur</h3>
                <div id="response">
                    <div class="loading">En attente d'envoi...</div>
                </div>
            </div>
        </div>

        <div class="panel" style="margin-top: 20px;">
            <h3>Code utilisé</h3>
            <div class="code-block">
const response = await fetch('https://jsonplaceholder.typicode.com/posts', {
    method: 'POST',
    headers: {
        'Content-Type': 'application/json'
    },
    body: JSON.stringify({
        title: 'Mon titre',
        body: 'Mon contenu',
        userId: 1
    })
});

const data = await response.json();
console.log('Post créé:', data);
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
