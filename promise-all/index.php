<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Démo 6 - Promise.all | Fetch API</title>
    <link rel="stylesheet" href="style.css">
</head>
<body>
    <div class="container">
        <h1>Démo 6 : Promise.all - Requêtes multiples</h1>
        <p class="subtitle">Charger plusieurs ressources en parallèle</p>

        <div class="info-box">
            <strong>Objectif :</strong> Comparer le chargement séquentiel vs parallèle<br>
            <strong>API :</strong> JSONPlaceholder (Users, Posts, Comments, Albums, Photos)<br>
            <strong>Concept :</strong> Promise.all() exécute toutes les requêtes en même temps
        </div>

        <div class="comparison-grid">
            <div class="comparison-card">
                <h3>
                    Séquentiel
                    <span class="time-badge slow" id="sequentialTime">--</span>
                </h3>
                <p>Les requêtes sont faites une par une, chacune attend que la précédente soit terminée.</p>
                <button id="sequentialBtn">Charger en séquentiel</button>
                <div id="sequentialProgress"></div>
            </div>

            <div class="comparison-card">
                <h3>
                    Parallèle (Promise.all)
                    <span class="time-badge fast" id="parallelTime">--</span>
                </h3>
                <p>Toutes les requêtes partent en même temps et s'exécutent en parallèle.</p>
                <button id="parallelBtn">Charger en parallèle</button>
                <div id="parallelProgress"></div>
            </div>
        </div>

        <div class="stats-grid" id="stats" style="display: none;">
            <div class="stat-box">
                <div class="stat-number" id="usersCount">0</div>
                <div class="stat-label">Utilisateurs</div>
            </div>
            <div class="stat-box">
                <div class="stat-number" id="postsCount">0</div>
                <div class="stat-label">Posts</div>
            </div>
            <div class="stat-box">
                <div class="stat-number" id="commentsCount">0</div>
                <div class="stat-label">Commentaires</div>
            </div>
            <div class="stat-box">
                <div class="stat-number" id="albumsCount">0</div>
                <div class="stat-label">Albums</div>
            </div>
        </div>

        <div id="result"></div>

        <div class="code-example">
// SÉQUENTIEL (lent) :
const users = await fetch(url1).then(r => r.json());
const posts = await fetch(url2).then(r => r.json());
const comments = await fetch(url3).then(r => r.json());

// PARALLÈLE (rapide) avec Promise.all :
const [users, posts, comments] = await Promise.all([
    fetch(url1).then(r => r.json()),
    fetch(url2).then(r => r.json()),
    fetch(url3).then(r => r.json())
]);
        </div>
    </div>

    <script src="script.js"></script>
</body>
</html>
