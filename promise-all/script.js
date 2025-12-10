        // ========================================
        // DÉMO 6 : PROMISE.ALL - REQUÊTES MULTIPLES
        // Objectif : Tu vas apprendre à optimiser tes requêtes avec Promise.all()
        // ========================================

        const sequentialBtn = document.getElementById('sequentialBtn');
        const parallelBtn = document.getElementById('parallelBtn');
        const resultDiv = document.getElementById('result');
        const statsDiv = document.getElementById('stats');
        const sequentialTimeDiv = document.getElementById('sequentialTime');
        const parallelTimeDiv = document.getElementById('parallelTime');
        const sequentialProgressDiv = document.getElementById('sequentialProgress');
        const parallelProgressDiv = document.getElementById('parallelProgress');

        // Tu définis les URLs des différentes API que tu vas utiliser
        const URLS = {
            users: 'https://jsonplaceholder.typicode.com/users',
            posts: 'https://jsonplaceholder.typicode.com/posts?_limit=20',
            comments: 'https://jsonplaceholder.typicode.com/comments?_limit=50',
            albums: 'https://jsonplaceholder.typicode.com/albums?_limit=20'
        };

        // ========================================
        // CHARGEMENT SÉQUENTIEL (UN PAR UN)
        // Tu attends que chaque requête se termine avant de lancer la suivante
        // ========================================
        async function loadSequential() {
            sequentialBtn.disabled = true;
            sequentialProgressDiv.innerHTML = '<div class="loading-animation"><div class="loading-dot"></div><div class="loading-dot"></div><div class="loading-dot"></div></div>';
            resultDiv.innerHTML = '';
            statsDiv.style.display = 'none';

            try {
                const startTime = Date.now();
                console.log('🐌 Tu démarres le chargement SÉQUENTIEL...');

                // Tu charges les users et tu attends la réponse avant de continuer
                console.log('1️⃣ Tu charges les users...');
                const users = await fetch(URLS.users).then(r => r.json());
                console.log(`✅ Users chargés: ${users.length}`);

                // Tu charges les posts et tu attends la réponse avant de continuer
                console.log('2️⃣ Tu charges les posts...');
                const posts = await fetch(URLS.posts).then(r => r.json());
                console.log(`✅ Posts chargés: ${posts.length}`);

                // Tu charges les comments et tu attends la réponse avant de continuer
                console.log('3️⃣ Tu charges les comments...');
                const comments = await fetch(URLS.comments).then(r => r.json());
                console.log(`✅ Comments chargés: ${comments.length}`);

                // Tu charges les albums et tu attends la réponse avant de continuer
                console.log('4️⃣ Tu charges les albums...');
                const albums = await fetch(URLS.albums).then(r => r.json());
                console.log(`✅ Albums chargés: ${albums.length}`);

                // Tu calcules le temps total écoulé
                const endTime = Date.now();
                const duration = endTime - startTime;

                console.log(`⏱️ Temps total: ${duration}ms`);
                sequentialTimeDiv.textContent = `${duration}ms`;

                displayResults({ users, posts, comments, albums }, duration, 'séquentiel');

            } catch (error) {
                console.error('❌ Erreur:', error);
                resultDiv.innerHTML = `<div style="color: red; padding: 20px;">Erreur: ${error.message}</div>`;
            } finally {
                sequentialBtn.disabled = false;
                sequentialProgressDiv.innerHTML = '';
            }
        }

        // ========================================
        // CHARGEMENT PARALLÈLE (PROMISE.ALL)
        // Tu lances toutes les requêtes EN MÊME TEMPS
        // ========================================
        async function loadParallel() {
            parallelBtn.disabled = true;
            parallelProgressDiv.innerHTML = '<div class="loading-animation"><div class="loading-dot"></div><div class="loading-dot"></div><div class="loading-dot"></div></div>';
            resultDiv.innerHTML = '';
            statsDiv.style.display = 'none';

            try {
                const startTime = Date.now();
                console.log('🚀 Tu démarres le chargement PARALLÈLE...');

                // Tu lances toutes les requêtes EN MÊME TEMPS avec Promise.all()
                console.log('⚡ Tu lances toutes les requêtes en parallèle...');

                // Promise.all attend que TOUTES les promesses soient résolues
                // Tu utilises la déstructuration pour récupérer les résultats dans l'ordre
                const [users, posts, comments, albums] = await Promise.all([
                    fetch(URLS.users).then(r => r.json()),
                    fetch(URLS.posts).then(r => r.json()),
                    fetch(URLS.comments).then(r => r.json()),
                    fetch(URLS.albums).then(r => r.json())
                ]);

                // Tu calcules le temps total (beaucoup plus rapide qu'en séquentiel!)
                const endTime = Date.now();
                const duration = endTime - startTime;

                console.log(`✅ TOUTES les données sont chargées!`);
                console.log(`⏱️ Temps total: ${duration}ms`);
                parallelTimeDiv.textContent = `${duration}ms`;

                displayResults({ users, posts, comments, albums }, duration, 'parallèle');

            } catch (error) {
                console.error('❌ Erreur:', error);
                resultDiv.innerHTML = `<div style="color: red; padding: 20px;">Erreur: ${error.message}</div>`;
            } finally {
                parallelBtn.disabled = false;
                parallelProgressDiv.innerHTML = '';
            }
        }

        // ========================================
        // AFFICHAGE DES RÉSULTATS
        // Tu affiches les données récupérées de manière visuelle
        // ========================================
        function displayResults(data, duration, method) {
            // Tu affiches les statistiques dans les cartes
            document.getElementById('usersCount').textContent = data.users.length;
            document.getElementById('postsCount').textContent = data.posts.length;
            document.getElementById('commentsCount').textContent = data.comments.length;
            document.getElementById('albumsCount').textContent = data.albums.length;
            statsDiv.style.display = 'grid';

            // Tu construis le HTML pour afficher les données
            const html = `
                <div style="background: #e8f5e9; padding: 15px; border-radius: 10px; margin: 20px 0;">
                    <h3 style="color: #2e7d32;">✅ Chargement ${method} terminé en ${duration}ms</h3>
                </div>

                <h3 style="color: #8e2de2; margin: 20px 0;">👥 Utilisateurs</h3>
                <div class="cards-grid">
                    ${data.users.slice(0, 6).map(user => `
                        <div class="data-card">
                            <h4>${user.name}</h4>
                            <p>📧 ${user.email}</p>
                            <p>🏢 ${user.company.name}</p>
                            <p>📍 ${user.address.city}</p>
                        </div>
                    `).join('')}
                </div>

                <h3 style="color: #8e2de2; margin: 20px 0;">📝 Posts récents</h3>
                <div class="cards-grid">
                    ${data.posts.slice(0, 6).map(post => `
                        <div class="data-card">
                            <h4>${post.title}</h4>
                            <p>${post.body.substring(0, 100)}...</p>
                            <p style="color: #999; font-size: 0.85em;">Par user #${post.userId}</p>
                        </div>
                    `).join('')}
                </div>

                <h3 style="color: #8e2de2; margin: 20px 0;">💬 Commentaires récents</h3>
                <div class="cards-grid">
                    ${data.comments.slice(0, 6).map(comment => `
                        <div class="data-card">
                            <h4>${comment.name}</h4>
                            <p>📧 ${comment.email}</p>
                            <p>${comment.body.substring(0, 80)}...</p>
                        </div>
                    `).join('')}
                </div>
            `;

            resultDiv.innerHTML = html;
        }

        // Tu attaches les événements sur les boutons
        sequentialBtn.addEventListener('click', loadSequential);
        parallelBtn.addEventListener('click', loadParallel);

        // ========================================
        // 📚 POINTS CLÉS À RETENIR
        // ========================================
        // 1. Tu utilises Promise.all() pour lancer toutes les requêtes EN PARALLÈLE
        // 2. C'est beaucoup plus RAPIDE que le mode séquentiel
        // 3. Si UNE requête échoue, TOUTES échouent avec Promise.all
        // 4. Tu utilises Promise.allSettled() pour gérer les échecs individuels
        // 5. C'est parfait pour charger plusieurs ressources indépendantes
        // 6. Le gain de temps = temps de la requête la plus lente (pas la somme)
        // ========================================
