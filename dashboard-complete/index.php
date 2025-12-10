<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Démo 10 - Dashboard complet | Fetch API</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <div class="header">
            <h1>Dashboard Fetch API</h1>
            <p>Démonstration complète avec cache, actualisation automatique et gestion d'erreurs</p>
            <div class="header-controls">
                <div class="last-update">
                    Dernière mise à jour : <span id="lastUpdate">-</span>
                </div>
                <button class="refresh-btn" id="refreshBtn">Actualiser</button>
            </div>
        </div>

        <div class="dashboard">
            <!-- Widget 1: Stats -->
            <div class="widget">
                <div class="widget-header">
                    <div class="widget-title">
                        Statistiques
                        <span class="cache-indicator" id="statsCacheIndicator">-</span>
                    </div>
                </div>
                <div class="widget-content" id="statsContent">
                    <div class="loading"><div class="loading-spinner"></div></div>
                </div>
            </div>

            <!-- Widget 2: Users -->
            <div class="widget">
                <div class="widget-header">
                    <div class="widget-title">
                        Utilisateurs
                        <span class="widget-badge" id="usersCount">0</span>
                    </div>
                </div>
                <div class="widget-content" id="usersContent">
                    <div class="loading"><div class="loading-spinner"></div></div>
                </div>
            </div>

            <!-- Widget 3: Posts -->
            <div class="widget">
                <div class="widget-header">
                    <div class="widget-title">
                        Articles récents
                        <span class="cache-indicator" id="postsCacheIndicator">-</span>
                    </div>
                </div>
                <div class="widget-content" id="postsContent">
                    <div class="loading"><div class="loading-spinner"></div></div>
                </div>
            </div>

            <!-- Widget 4: Quote -->
            <div class="widget">
                <div class="widget-header">
                    <div class="widget-title">
                        Citation du jour
                        <span class="cache-indicator" id="quoteCacheIndicator">-</span>
                    </div>
                </div>
                <div class="widget-content" id="quoteContent">
                    <div class="loading"><div class="loading-spinner"></div></div>
                </div>
            </div>

            <!-- Widget 5: Dog Image -->
            <div class="widget">
                <div class="widget-header">
                    <div class="widget-title">
                        Chien du jour
                        <span class="cache-indicator" id="dogCacheIndicator">-</span>
                    </div>
                </div>
                <div class="widget-content" id="dogContent">
                    <div class="loading"><div class="loading-spinner"></div></div>
                </div>
            </div>

            <!-- Widget 6: Activity -->
            <div class="widget">
                <div class="widget-header">
                    <div class="widget-title">
                        Activité suggérée
                        <span class="cache-indicator" id="activityCacheIndicator">-</span>
                    </div>
                </div>
                <div class="widget-content" id="activityContent">
                    <div class="loading"><div class="loading-spinner"></div></div>
                </div>
            </div>
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
