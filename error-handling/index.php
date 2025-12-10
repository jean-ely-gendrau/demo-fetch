<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Démo 5 - Gestion d'erreurs | Fetch API</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Démo 5 : Gestion d'erreurs avancée</h1>
        <p class="subtitle">Gérer tous les cas d'erreur possibles avec Fetch</p>

        <div class="info-box">
            <strong>Objectif :</strong> Maîtriser la gestion complète des erreurs HTTP<br>
            <strong>Tests :</strong> Tester différents codes HTTP (200, 404, 500, etc.)<br>
            <strong>API :</strong> HTTPBin.org (service de test HTTP)
        </div>

        <h3 style="color: #2563eb; margin-bottom: 15px;">Tests disponibles</h3>
        <div class="buttons-grid">
            <button class="test-btn success" data-test="success">200 - Succès</button>
            <button class="test-btn error" data-test="404">404 - Not Found</button>
            <button class="test-btn error" data-test="500">500 - Server Error</button>
            <button class="test-btn warning" data-test="401">401 - Unauthorized</button>
            <button class="test-btn warning" data-test="403">403 - Forbidden</button>
            <button class="test-btn info" data-test="timeout">Timeout (3s)</button>
            <button class="test-btn error" data-test="network">Network Error</button>
            <button class="test-btn info" data-test="json-error">JSON Parse Error</button>
        </div>

        <div class="result-panel">
            <h3>Résultats du test</h3>
            <div id="result">
                <p style="text-align: center; color: #999;">Cliquez sur un bouton pour tester...</p>
            </div>
        </div>

        <div class="result-panel">
            <h3>Console de logs</h3>
            <div id="console" class="console-log">
                <div class="log-line log-info">// Les logs apparaîtront ici...</div>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
