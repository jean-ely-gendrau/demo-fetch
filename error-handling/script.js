        // ========================================
        // DÉMO 5 : GESTION D'ERREURS AVANCÉE
        // Objectif : Tu vas apprendre à gérer TOUS les types d'erreurs possibles
        // ========================================

        const resultDiv = document.getElementById('result');
        const consoleDiv = document.getElementById('console');
        const testButtons = document.querySelectorAll('.test-btn');

        let logs = [];

        // Tu crées une fonction pour logger les messages dans la console visuelle
        function log(message, type = 'info') {
            const timestamp = new Date().toLocaleTimeString();
            logs.push({ message, type, timestamp });
            updateConsole();
            console.log(`[${timestamp}] ${message}`);
        }

        // Tu mets à jour l'affichage de la console
        function updateConsole() {
            const html = logs.map(l =>
                `<div class="log-line log-${l.type}">[${l.timestamp}] ${l.message}</div>`
            ).join('');
            consoleDiv.innerHTML = html;
            consoleDiv.scrollTop = consoleDiv.scrollHeight;
        }

        // ========================================
        // FONCTION DE TEST PRINCIPALE
        // ========================================
        async function testFetch(testType) {
            // Tu réinitialises les logs pour chaque nouveau test
            logs = [];
            log(`🚀 Tu lances le test: ${testType}`, 'info');

            resultDiv.innerHTML = '<div class="loading">⏳ Test en cours...</div>';

            try {
                let url;
                let options = {};

                // Tu choisis l'URL selon le type de test
                switch(testType) {
                    case 'success':
                        url = 'https://httpbin.org/status/200';
                        break;
                    case '404':
                        url = 'https://httpbin.org/status/404';
                        break;
                    case '500':
                        url = 'https://httpbin.org/status/500';
                        break;
                    case '401':
                        url = 'https://httpbin.org/status/401';
                        break;
                    case '403':
                        url = 'https://httpbin.org/status/403';
                        break;
                    case 'timeout':
                        url = 'https://httpbin.org/delay/10';
                        // Tu définis un timeout de 3 secondes avec AbortSignal
                        options = {
                            signal: AbortSignal.timeout(3000)
                        };
                        break;
                    case 'network':
                        // Tu utilises une URL qui n'existe pas pour simuler une erreur réseau
                        url = 'https://url-qui-nexiste-pas-du-tout.fake';
                        break;
                    case 'json-error':
                        // Tu récupères du HTML pour provoquer une erreur de parsing JSON
                        url = 'https://httpbin.org/html';
                        break;
                }

                log(`📡 Tu envoies la requête vers: ${url}`, 'info');

                // Tu fais la requête et tu mesures le temps de réponse
                const startTime = Date.now();
                const response = await fetch(url, options);
                const endTime = Date.now();
                const duration = endTime - startTime;

                log(`⏱️ Temps de réponse: ${duration}ms`, 'info');
                log(`📊 Status: ${response.status} ${response.statusText}`, 'info');

                // ========================================
                // VÉRIFICATION DU STATUS
                // Tu dois TOUJOURS vérifier response.ok avant de continuer
                // ========================================
                if (!response.ok) {
                    log(`❌ Tu as détecté une erreur HTTP: ${response.status}`, 'error');

                    // Tu gères différemment chaque type d'erreur HTTP
                    switch(response.status) {
                        case 400:
                            throw new Error('Requête invalide (400 Bad Request)');
                        case 401:
                            throw new Error('Non autorisé - Authentification requise (401 Unauthorized)');
                        case 403:
                            throw new Error('Accès interdit (403 Forbidden)');
                        case 404:
                            throw new Error('Ressource non trouvée (404 Not Found)');
                        case 500:
                            throw new Error('Erreur serveur interne (500 Internal Server Error)');
                        case 502:
                            throw new Error('Passerelle incorrecte (502 Bad Gateway)');
                        case 503:
                            throw new Error('Service indisponible (503 Service Unavailable)');
                        default:
                            throw new Error(`Erreur HTTP ${response.status}: ${response.statusText}`);
                    }
                }

                // Tu tentes de parser le JSON seulement si response.ok est true
                let data;
                if (testType === 'json-error') {
                    log('⚠️ Tu essaies de parser du JSON sur du HTML (ceci va échouer)...', 'warning');
                    data = await response.json(); // Ceci va provoquer une erreur SyntaxError
                } else {
                    log('✅ Requête réussie!', 'success');
                    displaySuccess(response, duration);
                }

            } catch (error) {
                log(`💥 Tu as capturé une erreur: ${error.message}`, 'error');

                // ========================================
                // GESTION DES DIFFÉRENTS TYPES D'ERREURS
                // Tu identifies le type d'erreur pour afficher le bon message
                // ========================================

                if (error.name === 'AbortError' || error.name === 'TimeoutError') {
                    // Tu as détecté un timeout
                    log('⏱️ Type d\'erreur: Timeout', 'error');
                    displayError('Timeout', error.message, [
                        'La requête a pris trop de temps',
                        'Le serveur ne répond pas assez vite',
                        'Délai maximum: 3 secondes'
                    ]);
                }
                else if (error.name === 'TypeError' && error.message.includes('Failed to fetch')) {
                    // Tu as détecté une erreur réseau
                    log('📡 Type d\'erreur: Network Error', 'error');
                    displayError('Erreur réseau', error.message, [
                        'Impossible de joindre le serveur',
                        'Vérifie ta connexion internet',
                        'L\'URL est peut-être incorrecte',
                        'Le serveur est peut-être hors ligne'
                    ]);
                }
                else if (error instanceof SyntaxError) {
                    // Tu as détecté une erreur de parsing JSON
                    log('📄 Type d\'erreur: JSON Parse Error', 'error');
                    displayError('Erreur de parsing JSON', error.message, [
                        'La réponse n\'est pas du JSON valide',
                        'Le serveur a renvoyé du HTML ou du texte',
                        'Vérifie le Content-Type dans les headers'
                    ]);
                }
                else {
                    // Tu as détecté une erreur HTTP générique
                    log('❌ Type d\'erreur: HTTP Error', 'error');
                    displayError('Erreur HTTP', error.message, [
                        'Le serveur a retourné un code d\'erreur',
                        'La ressource n\'est peut-être pas disponible',
                        'Vérifie l\'URL et les permissions'
                    ]);
                }
            }
        }

        // Tu affiches le résultat en cas de succès
        function displaySuccess(response, duration) {
            const html = `
                <div class="status-display">
                    <div class="status-card">
                        <div class="status-code success">${response.status}</div>
                        <div class="status-text">${response.statusText}</div>
                    </div>
                    <div class="status-card">
                        <div class="status-code success">${duration}ms</div>
                        <div class="status-text">Temps de réponse</div>
                    </div>
                    <div class="status-card">
                        <div class="status-code success">✅</div>
                        <div class="status-text">Succès</div>
                    </div>
                </div>

                <div class="timeline">
                    <div class="timeline-item success">
                        <strong>1️⃣ Requête envoyée</strong><br>
                        URL: ${response.url}
                    </div>
                    <div class="timeline-item success">
                        <strong>2️⃣ Réponse reçue</strong><br>
                        Status: ${response.status} ${response.statusText}
                    </div>
                    <div class="timeline-item success">
                        <strong>3️⃣ Données traitées</strong><br>
                        Temps total: ${duration}ms
                    </div>
                </div>
            `;
            resultDiv.innerHTML = html;
        }

        // Tu affiches le message d'erreur avec des suggestions
        function displayError(title, message, suggestions) {
            const html = `
                <div class="status-display">
                    <div class="status-card">
                        <div class="status-code error">❌</div>
                        <div class="status-text">Échec</div>
                    </div>
                </div>

                <div class="error-details">
                    <h4>🔍 ${title}</h4>
                    <p><strong>Message:</strong> ${message}</p>
                    <h4 style="margin-top: 15px;">💡 Suggestions:</h4>
                    <ul>
                        ${suggestions.map(s => `<li>${s}</li>`).join('')}
                    </ul>
                </div>

                <div class="timeline">
                    <div class="timeline-item">
                        <strong>1️⃣ Requête envoyée</strong><br>
                        Tentative de connexion...
                    </div>
                    <div class="timeline-item error">
                        <strong>2️⃣ Erreur détectée</strong><br>
                        ${title}
                    </div>
                    <div class="timeline-item error">
                        <strong>3️⃣ Erreur gérée</strong><br>
                        try/catch a capturé l'erreur
                    </div>
                </div>
            `;
            resultDiv.innerHTML = html;
        }

        // Tu attaches un événement sur chaque bouton de test
        testButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                const testType = btn.dataset.test;
                testFetch(testType);
            });
        });

        // ========================================
        // 📚 POINTS CLÉS À RETENIR
        // ========================================
        // 1. Tu utilises TOUJOURS try/catch avec fetch
        // 2. Tu vérifies response.ok AVANT de parser les données
        // 3. Tu gères différemment selon le type d'erreur
        // 4. Tu utilises AbortSignal.timeout() pour les timeouts
        // 5. Les erreurs réseau sont des TypeError
        // 6. Les erreurs JSON sont des SyntaxError
        // 7. Les erreurs HTTP sont gérées manuellement avec response.ok
        // 8. Tu logues les erreurs pour faciliter le debugging
        // 9. Tu donnes un feedback clair à l'utilisateur
        // 10. Tu as un plan B pour chaque type d'erreur
        // ========================================
    </script>
