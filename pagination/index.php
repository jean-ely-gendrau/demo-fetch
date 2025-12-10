<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Démo 7 - Pagination | Fetch API</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Démo 7 : Pagination</h1>
        <p class="subtitle">Charger des données page par page</p>

        <div class="info-box">
            <strong>Objectif :</strong> Maîtriser la pagination classique et le scroll infini<br>
            <strong>API :</strong> JSONPlaceholder avec paramètres _page et _limit<br>
            <strong>Concept :</strong> Charger seulement ce qui est nécessaire
        </div>

        <div class="mode-switch">
            <div class="mode-btn active" data-mode="pagination">
                Pagination classique
            </div>
            <div class="mode-btn" data-mode="infinite">
                Scroll infini
            </div>
        </div>

        <div class="stats-bar">
            <div class="stat">
                <div class="stat-number" id="totalItems">100</div>
                <div class="stat-label">Items total</div>
            </div>
            <div class="stat">
                <div class="stat-number" id="loadedItems">0</div>
                <div class="stat-label">Items chargés</div>
            </div>
            <div class="stat">
                <div class="stat-number" id="currentPage">0</div>
                <div class="stat-label">Page actuelle</div>
            </div>
        </div>

        <div id="paginationControls" class="controls">
            <div class="items-per-page">
                <label>Items par page:</label>
                <select id="limitSelect">
                    <option value="5">5</option>
                    <option value="10" selected>10</option>
                    <option value="20">20</option>
                    <option value="50">50</option>
                </select>
            </div>

            <div class="page-info">
                Page <span id="pageNumber">1</span> sur <span id="totalPages">10</span>
            </div>

            <div class="pagination">
                <button id="prevBtn">◀ Précédent</button>
                <button id="nextBtn">Suivant ▶</button>
            </div>
        </div>

        <div id="itemsContainer"></div>

        <div id="infiniteScrollTrigger" class="infinite-scroll-trigger" style="display: none;">
            ⬇️ Scroll pour charger plus...
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
