        // ========================================
        // DÉMO 7 : PAGINATION ET SCROLL INFINI
        // Objectif : Tu vas apprendre à gérer de grandes quantités de données efficacement
        // ========================================

        const itemsContainer = document.getElementById('itemsContainer');
        const prevBtn = document.getElementById('prevBtn');
        const nextBtn = document.getElementById('nextBtn');
        const pageNumberSpan = document.getElementById('pageNumber');
        const totalPagesSpan = document.getElementById('totalPages');
        const limitSelect = document.getElementById('limitSelect');
        const paginationControls = document.getElementById('paginationControls');
        const infiniteScrollTrigger = document.getElementById('infiniteScrollTrigger');
        const modeButtons = document.querySelectorAll('.mode-btn');

        // Tu initialises les variables pour gérer la pagination
        let currentPage = 1;
        let itemsPerPage = 10;
        let totalItems = 100; // JSONPlaceholder a 100 posts
        let mode = 'pagination';
        let loading = false;
        let allItemsLoaded = false;
        let loadedItems = [];

        // ========================================
        // MODE PAGINATION CLASSIQUE
        // Tu charges une page spécifique de données
        // ========================================
        async function loadPage(page) {
            // Tu évites de lancer plusieurs requêtes en même temps
            if (loading) return;

            try {
                loading = true;
                itemsContainer.innerHTML = '<div class="loading"><div class="loading-spinner"></div>Chargement...</div>';

                console.log(`📄 Tu charges la page ${page} (${itemsPerPage} items)`);

                // Tu construis l'URL avec les paramètres de pagination
                // _page = numéro de page, _limit = nombre d'items par page
                const url = `https://jsonplaceholder.typicode.com/posts?_page=${page}&_limit=${itemsPerPage}`;
                console.log('🔗 URL:', url);

                // Tu envoies la requête vers l'API
                const response = await fetch(url);

                // Tu vérifies que la réponse est OK
                if (!response.ok) {
                    throw new Error(`Erreur HTTP: ${response.status}`);
                }

                // Tu transformes la réponse en JSON
                const posts = await response.json();
                console.log(`✅ ${posts.length} posts chargés`);

                // Tu affiches les données et tu mets à jour l'interface
                displayItems(posts);
                updateStats();
                updatePaginationControls();

            } catch (error) {
                console.error('❌ Erreur:', error);
                itemsContainer.innerHTML = `
                    <div style="color: red; padding: 20px; text-align: center;">
                        ❌ Erreur de chargement: ${error.message}
                    </div>
                `;
            } finally {
                loading = false;
            }
        }

        // ========================================
        // MODE SCROLL INFINI
        // Tu charges automatiquement les données suivantes quand l'utilisateur scroll
        // ========================================
        async function loadNextBatch() {
            // Tu vérifies qu'aucun chargement n'est en cours et qu'il reste des items
            if (loading || allItemsLoaded) return;

            try {
                loading = true;
                infiniteScrollTrigger.innerHTML = '<div class="loading-spinner"></div>';

                console.log(`♾️ Tu charges le batch ${currentPage}`);

                // Tu construis l'URL avec la page actuelle
                const url = `https://jsonplaceholder.typicode.com/posts?_page=${currentPage}&_limit=${itemsPerPage}`;
                const response = await fetch(url);

                if (!response.ok) {
                    throw new Error(`Erreur HTTP: ${response.status}`);
                }

                const posts = await response.json();
                console.log(`✅ ${posts.length} posts chargés (scroll infini)`);

                // Tu vérifies s'il n'y a plus de données à charger
                if (posts.length === 0) {
                    allItemsLoaded = true;
                    infiniteScrollTrigger.innerHTML = '✅ Tous les items sont chargés';
                    return;
                }

                // Tu ajoutes les nouveaux items à la liste existante
                loadedItems = [...loadedItems, ...posts];
                appendItems(posts);
                currentPage++;
                updateStats();

                infiniteScrollTrigger.innerHTML = '⬇️ Scroll pour charger plus...';

            } catch (error) {
                console.error('❌ Erreur:', error);
                infiniteScrollTrigger.innerHTML = '❌ Erreur de chargement';
            } finally {
                loading = false;
            }
        }

        // Tu affiches les items en remplaçant le contenu existant
        function displayItems(items) {
            const html = items.map((post, index) => `
                <div class="item-card" style="animation-delay: ${index * 0.05}s">
                    <h3>#${post.id} - ${post.title}</h3>
                    <p>${post.body}</p>
                    <div class="item-meta">
                        <span>👤 User ${post.userId}</span>
                        <span>🆔 ID ${post.id}</span>
                    </div>
                </div>
            `).join('');

            itemsContainer.innerHTML = html;
        }

        // Tu ajoutes les nouveaux items au contenu existant (pour le scroll infini)
        function appendItems(items) {
            const html = items.map((post, index) => `
                <div class="item-card" style="animation-delay: ${index * 0.05}s">
                    <h3>#${post.id} - ${post.title}</h3>
                    <p>${post.body}</p>
                    <div class="item-meta">
                        <span>👤 User ${post.userId}</span>
                        <span>🆔 ID ${post.id}</span>
                    </div>
                </div>
            `).join('');

            // Tu insères le HTML à la fin du container
            itemsContainer.insertAdjacentHTML('beforeend', html);
        }

        // Tu mets à jour les statistiques affichées
        function updateStats() {
            document.getElementById('totalItems').textContent = totalItems;
            document.getElementById('currentPage').textContent = currentPage;

            if (mode === 'pagination') {
                document.getElementById('loadedItems').textContent = itemsPerPage;
            } else {
                document.getElementById('loadedItems').textContent = loadedItems.length;
            }
        }

        // Tu mets à jour les contrôles de pagination (boutons et compteurs)
        function updatePaginationControls() {
            // Tu calcules le nombre total de pages
            const totalPages = Math.ceil(totalItems / itemsPerPage);

            pageNumberSpan.textContent = currentPage;
            totalPagesSpan.textContent = totalPages;

            // Tu désactives les boutons si nécessaire
            prevBtn.disabled = currentPage === 1;
            nextBtn.disabled = currentPage >= totalPages;
        }

        // Tu gères le clic sur le bouton "Précédent"
        prevBtn.addEventListener('click', () => {
            if (currentPage > 1) {
                currentPage--;
                loadPage(currentPage);
            }
        });

        // Tu gères le clic sur le bouton "Suivant"
        nextBtn.addEventListener('click', () => {
            const totalPages = Math.ceil(totalItems / itemsPerPage);
            if (currentPage < totalPages) {
                currentPage++;
                loadPage(currentPage);
            }
        });

        // Tu gères le changement du nombre d'items par page
        limitSelect.addEventListener('change', () => {
            itemsPerPage = parseInt(limitSelect.value);
            currentPage = 1;
            loadPage(currentPage);
        });

        // Tu gères le changement de mode (pagination/scroll infini)
        modeButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Tu retires la classe active de tous les boutons
                modeButtons.forEach(b => b.classList.remove('active'));
                // Tu ajoutes la classe active au bouton cliqué
                btn.classList.add('active');

                mode = btn.dataset.mode;
                currentPage = 1;
                loadedItems = [];
                allItemsLoaded = false;

                if (mode === 'pagination') {
                    paginationControls.style.display = 'flex';
                    infiniteScrollTrigger.style.display = 'none';
                    loadPage(currentPage);
                } else {
                    paginationControls.style.display = 'none';
                    infiniteScrollTrigger.style.display = 'flex';
                    itemsContainer.innerHTML = '';
                    loadNextBatch();
                }
            });
        });

        // Tu détectes le scroll pour charger automatiquement en mode infini
        window.addEventListener('scroll', () => {
            if (mode !== 'infinite') return;

            const trigger = infiniteScrollTrigger;
            const triggerPosition = trigger.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;

            // Si le trigger est visible dans la fenêtre, tu charges plus de données
            if (triggerPosition < windowHeight && !loading && !allItemsLoaded) {
                loadNextBatch();
            }
        });

        // Tu charges la première page au démarrage
        loadPage(currentPage);

        // ========================================
        // 📚 POINTS CLÉS À RETENIR
        // ========================================
        // 1. Tu utilises les paramètres _page et _limit dans l'URL pour paginer
        // 2. Tu calcules le nombre total de pages avec Math.ceil(totalItems / itemsPerPage)
        // 3. Tu gères les boutons prev/next selon la page actuelle
        // 4. En scroll infini, tu détectes quand arriver en bas de page
        // 5. Tu évites les requêtes multiples avec un flag loading
        // 6. Le scroll infini = meilleure UX mais plus de charge
        // 7. La pagination = meilleur contrôle utilisateur
        // ========================================
