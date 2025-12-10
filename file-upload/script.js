// ========================================
// DÉMO 8 : UPLOAD DE FICHIERS
// Objectif : Tu vas apprendre à envoyer des fichiers avec FormData
// ========================================

const uploadZone = document.getElementById('uploadZone');
const fileInput = document.getElementById('fileInput');
const fileInfo = document.getElementById('fileInfo');
const fileList = document.getElementById('fileList');
const previewContainer = document.getElementById('previewContainer');
const uploadBtn = document.getElementById('uploadBtn');
const progressBar = document.getElementById('progressBar');
const progressFill = document.getElementById('progressFill');
const resultDiv = document.getElementById('result');

let selectedFiles = [];

// ========================================
// GESTION DU CLIC ET DRAG & DROP
// Tu permets à l'utilisateur de sélectionner ou glisser-déposer des fichiers
// ========================================

// Tu déclenches le sélecteur de fichiers au clic
uploadZone.addEventListener('click', () => {
    fileInput.click();
});

// Tu gères le survol de fichiers (dragover)
uploadZone.addEventListener('dragover', (e) => {
    e.preventDefault(); // Tu empêches le comportement par défaut du navigateur
    uploadZone.classList.add('dragover');
});

// Tu retires le style quand le fichier sort de la zone
uploadZone.addEventListener('dragleave', () => {
    uploadZone.classList.remove('dragover');
});

// Tu gères le dépôt des fichiers (drop)
uploadZone.addEventListener('drop', (e) => {
    e.preventDefault(); // Tu empêches l'ouverture du fichier dans le navigateur
    uploadZone.classList.remove('dragover');

    // Tu récupères les fichiers déposés
    const files = Array.from(e.dataTransfer.files);
    handleFiles(files);
});

// Tu gères la sélection de fichiers via l'input
fileInput.addEventListener('change', (e) => {
    const files = Array.from(e.target.files);
    handleFiles(files);
});

// ========================================
// GESTION DES FICHIERS
// Tu traites les fichiers sélectionnés ou déposés
// ========================================

function handleFiles(files) {
    // Tu limites à 5 fichiers maximum
    if (files.length > 5) {
        alert('⚠️ Maximum 5 fichiers');
        return;
    }

    selectedFiles = files;
    console.log('📁 Fichiers sélectionnés:', selectedFiles.length);

    // Tu affiches la liste des fichiers et leurs previews
    displayFileList();
    displayPreviews();

    fileInfo.style.display = 'block';
    uploadBtn.style.display = 'block';
}

// Tu affiches la liste des fichiers sélectionnés
function displayFileList() {
    const html = selectedFiles.map((file, index) => `
        <div class="file-item">
            <div class="file-item-info">
                <div class="file-icon">${getFileIcon(file.type)}</div>
                <div class="file-details">
                    <div class="file-name">${file.name}</div>
                    <div class="file-size">${formatFileSize(file.size)}</div>
                </div>
            </div>
            <button class="file-remove" onclick="removeFile(${index})">❌</button>
        </div>
    `).join('');

    fileList.innerHTML = html;
}

// Tu affiches les previews des images
function displayPreviews() {
    previewContainer.innerHTML = '';

    selectedFiles.forEach((file, index) => {
        // Tu affiches uniquement les previews pour les images
        if (file.type.startsWith('image/')) {
            // Tu utilises FileReader pour lire le fichier
            const reader = new FileReader();

            // Quand le fichier est chargé, tu affiches la preview
            reader.onload = (e) => {
                const preview = document.createElement('div');
                preview.className = 'preview-item';
                preview.innerHTML = `
                    <img src="${e.target.result}" alt="${file.name}">
                    <button class="preview-remove" onclick="removeFile(${index})">×</button>
                `;
                previewContainer.appendChild(preview);
            };

            // Tu lis le fichier comme une URL de données (base64)
            reader.readAsDataURL(file);
        }
    });
}

// Tu supprimes un fichier de la sélection
function removeFile(index) {
    selectedFiles.splice(index, 1);

    if (selectedFiles.length === 0) {
        fileInfo.style.display = 'none';
        uploadBtn.style.display = 'none';
        previewContainer.innerHTML = '';
    } else {
        displayFileList();
        displayPreviews();
    }
}

// ========================================
// UPLOAD DES FICHIERS
// Tu envoies les fichiers vers le serveur avec FormData
// ========================================

uploadBtn.addEventListener('click', async () => {
    if (selectedFiles.length === 0) {
        alert('⚠️ Aucun fichier sélectionné');
        return;
    }

    try {
        uploadBtn.disabled = true;
        uploadBtn.textContent = '⏳ Upload en cours...';
        progressBar.style.display = 'block';
        resultDiv.style.display = 'none';

        // ========================================
        // CRÉER LE FORMDATA
        // FormData est un objet spécial pour envoyer des fichiers
        // ========================================
        const formData = new FormData();

        // Tu ajoutes chaque fichier au FormData
        selectedFiles.forEach((file, index) => {
            formData.append(`file${index}`, file);
            console.log(`📎 Tu ajoutes le fichier ${index}:`, file.name);
        });

        // Tu peux aussi ajouter des données texte
        formData.append('userId', '123');
        formData.append('uploadDate', new Date().toISOString());
        formData.append('totalFiles', selectedFiles.length.toString());
        formData.append('description', 'Upload depuis la démo');

        console.log('📤 Tu envoies', selectedFiles.length, 'fichiers...');

        // ========================================
        // SIMULER LA PROGRESSION
        // Tu affiches une barre de progression pendant l'upload
        // ========================================
        let progress = 0;
        const progressInterval = setInterval(() => {
            progress += 10;
            if (progress <= 90) {
                updateProgress(progress);
            }
        }, 200);

        // ========================================
        // ENVOYER AVEC FETCH
        // IMPORTANT : Tu ne mets PAS de Content-Type header!
        // ========================================

        // Permet de tester différents statuts HTTP avec test-http.php
        let uploadUrl = 'upload.php';
        const params = new URLSearchParams(window.location.search);
        if (params.has('test')) {
            uploadUrl = 'test-http.php?type=' + encodeURIComponent(params.get('test'));
        }

        const response = await fetch(uploadUrl, {
            method: 'POST',
            body: formData
            // ⚠️ NE PAS mettre Content-Type header!
            // Il est ajouté automatiquement avec le boundary
        });

        clearInterval(progressInterval);
        updateProgress(100);

        // Tu vérifies que la requête a réussi
        if (!response.ok) {
            throw new Error(`Erreur HTTP: ${response.status}`);
        }

        // Tu récupères la réponse du serveur
        const result = await response.json();
        console.log('✅ Réponse serveur:', result);

        displayResult(result);

    } catch (error) {
        console.error('❌ Erreur:', error);
        resultDiv.innerHTML = `
            <h3 style="color: #cc0000;">❌ Erreur d'upload</h3>
            <p>${error.message}</p>
        `;
        resultDiv.style.display = 'block';
        resultDiv.style.background = '#ffe0e0';
        resultDiv.style.borderColor = '#ff4444';
        resultDiv.style.color = '#cc0000';
    } finally {
        uploadBtn.disabled = false;
        uploadBtn.textContent = '🚀 Envoyer les fichiers';
    }
});

// Tu mets à jour la barre de progression
function updateProgress(percent) {
    progressFill.style.width = percent + '%';
    progressFill.textContent = percent + '%';
}

// Tu affiches le résultat de l'upload
function displayResult(data) {
    const html = `
        <h3>✅ Upload réussi!</h3>
        <p><strong>Fichiers envoyés:</strong> ${selectedFiles.length}</p>
        <p><strong>Taille totale:</strong> ${formatFileSize(getTotalSize())}</p>
        <p><strong>URL:</strong> ${data.url}</p>
        <details style="margin-top: 15px;">
            <summary style="cursor: pointer; font-weight: 600;">Voir les données reçues (formulaire)</summary>
            <pre style="background: #f0f0f0; padding: 10px; border-radius: 5px; overflow-x: auto; margin-top: 10px; font-size: 0.85em;">${JSON.stringify(data.form, null, 2)}</pre>
        </details>
        <details style="margin-top: 10px;">
            <summary style="cursor: pointer; font-weight: 600;">Voir les fichiers uploadés</summary>
            <pre style="background: #f0f0f0; padding: 10px; border-radius: 5px; overflow-x: auto; margin-top: 10px; font-size: 0.85em;">${JSON.stringify(data.files, null, 2)}</pre>
        </details>
    `;

    resultDiv.innerHTML = html;
    resultDiv.style.display = 'block';

    // Tu réinitialises après 3 secondes
    setTimeout(() => {
        selectedFiles = [];
        fileInfo.style.display = 'none';
        uploadBtn.style.display = 'none';
        previewContainer.innerHTML = '';
        progressBar.style.display = 'none';
        progressFill.style.width = '0%';
        fileInput.value = '';
    }, 3000);
}

// ========================================
// FONCTIONS UTILITAIRES
// ========================================

// Tu formates la taille du fichier en octets, Ko ou Mo
function formatFileSize(bytes) {
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(1) + ' MB';
}

// Tu calcules la taille totale de tous les fichiers
function getTotalSize() {
    return selectedFiles.reduce((total, file) => total + file.size, 0);
}

// Tu retournes l'icône appropriée selon le type de fichier
function getFileIcon(type) {
    if (type.startsWith('image/')) return '🖼️';
    if (type.includes('pdf')) return '📄';
    if (type.includes('word') || type.includes('document')) return '📝';
    if (type.includes('video')) return '🎥';
    if (type.includes('audio')) return '🎵';
    return '📎';
}

// Tu exposes removeFile pour pouvoir l'utiliser dans onclick
window.removeFile = removeFile;

// ========================================
// 📚 POINTS CLÉS À RETENIR
// ========================================
// 1. Tu utilises FormData pour envoyer fichiers + données
// 2. Tu utilises .append('name', file) pour ajouter un fichier
// 3. Tu utilises .append('name', 'value') pour ajouter du texte
// 4. Tu ne définis PAS Content-Type (il est automatique)
// 5. Drag & Drop = preventDefault + dataTransfer.files
// 6. Tu utilises FileReader pour afficher les previews
// 7. Tu vérifies le type et la taille des fichiers
// 8. Tu donnes un feedback visuel (progression, preview)
// ========================================
