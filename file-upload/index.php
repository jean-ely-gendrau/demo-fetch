<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Démo 8 - Upload fichiers | Fetch API</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Démo 8 : Upload de fichiers</h1>
        <p class="subtitle">Envoyer des fichiers avec FormData</p>

        <div class="info-box">
            <strong>Objectif :</strong> Maîtriser l'upload de fichiers avec Fetch et FormData<br>
            <strong>API :</strong> HTTPBin.org/post (simule la réception de fichiers)<br>
            <strong>Concept :</strong> FormData permet d'envoyer des fichiers ET des données
        </div>

        <div class="upload-zone" id="uploadZone">
            <div class="upload-icon">📁</div>
            <h3>Cliquez ou glissez-déposez des fichiers</h3>
            <p style="color: #999; margin-top: 10px;">Images, documents, etc. (max 5 fichiers)</p>
            <input type="file" id="fileInput" multiple accept="image/*,application/pdf,.doc,.docx">
        </div>

        <div class="file-info" id="fileInfo" style="display: none;">
            <h3>Fichiers sélectionnés</h3>
            <div class="file-list" id="fileList"></div>
        </div>

        <div class="preview-container" id="previewContainer"></div>

        <button id="uploadBtn" style="display: none;">Envoyer les fichiers</button>

        <div class="progress-bar" id="progressBar">
            <div class="progress-fill" id="progressFill">0%</div>
        </div>

        <div class="result" id="result"></div>

        <div class="code-example">
// Tu crées un FormData pour envoyer fichiers + données
const formData = new FormData();

// Tu ajoutes des fichiers
formData.append('file', fileInput.files[0]);

// Tu ajoutes des données texte
formData.append('title', 'Mon fichier');
formData.append('userId', '123');

// Tu envoies avec fetch
const response = await fetch('url', {
    method: 'POST',
    body: formData
    // PAS de Content-Type header (automatique)
});
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
