// ========================================
// DÉMO 9 : MÉTÉO AVEC GÉOLOCALISATION
// Objectif : Tu vas apprendre à chaîner plusieurs API ensemble
// ========================================

const geoBtn = document.getElementById('geoBtn');
const cityInput = document.getElementById('cityInput');
const searchBtn = document.getElementById('searchBtn');
const resultDiv = document.getElementById('result');
const cityButtons = document.querySelectorAll('.city-btn');

// ========================================
// GÉOLOCALISATION
// Tu utilises l'API de géolocalisation du navigateur
// ========================================

geoBtn.addEventListener('click', async () => {
    // Tu vérifies que la géolocalisation est disponible
    if (!navigator.geolocation) {
        alert('❌ Géolocalisation non supportée par ton navigateur');
        return;
    }

    geoBtn.disabled = true;
    geoBtn.textContent = '📍 Récupération position...';

    try {
        // Tu demandes la position de l'utilisateur avec une Promise
        const position = await new Promise((resolve, reject) => {
            navigator.geolocation.getCurrentPosition(resolve, reject);
        });

        // Tu récupères la latitude et longitude
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;

        console.log('📍 Ta position:', lat, lon);

        // Tu charges la météo pour cette position
        await loadWeather(lat, lon);

    } catch (error) {
        console.error('❌ Erreur géolocalisation:', error);
        alert('❌ Impossible d\'obtenir ta position');
    } finally {
        geoBtn.disabled = false;
        geoBtn.textContent = '📍 Utiliser ma position';
    }
});

// ========================================
// RECHERCHE PAR VILLE
// Tu utilises d'abord l'API de geocoding pour trouver les coordonnées
// ========================================

async function searchCity() {
    const cityName = cityInput.value.trim();

    if (!cityName) {
        alert('⚠️ Entre un nom de ville');
        return;
    }

    try {
        resultDiv.innerHTML = '<div class="loading"><div class="loading-spinner"></div>Recherche...</div>';

        // ÉTAPE 1 : Geocoding - Tu convertis le nom de ville en coordonnées
        console.log(`🔍 Tu recherches "${cityName}"...`);

        // Tu construis l'URL pour l'API de geocoding
        const geocodeUrl = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cityName)}&count=1&language=fr&format=json`;

        // Tu envoies la requête de geocoding
        const geocodeResponse = await fetch(geocodeUrl);

        if (!geocodeResponse.ok) {
            throw new Error('Erreur lors de la recherche de la ville');
        }

        // Tu récupères les données de géocodage
        const geocodeData = await geocodeResponse.json();

        // Tu vérifies qu'une ville a été trouvée
        if (!geocodeData.results || geocodeData.results.length === 0) {
            throw new Error('Ville non trouvée');
        }

        // Tu récupères la première ville trouvée
        const location = geocodeData.results[0];
        console.log('✅ Ville trouvée:', location);

        // ÉTAPE 2 : Tu charges la météo avec les coordonnées trouvées
        await loadWeather(location.latitude, location.longitude, location.name, location.country);

    } catch (error) {
        console.error('❌ Erreur:', error);
        resultDiv.innerHTML = `
            <div class="error">
                <strong>❌ Erreur</strong><br>
                ${error.message}
            </div>
        `;
    }
}

searchBtn.addEventListener('click', searchCity);

// Tu permets aussi la recherche avec la touche Entrée
cityInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        searchCity();
    }
});

// Tu gères les boutons de villes rapides
cityButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        cityInput.value = btn.dataset.city;
        searchCity();
    });
});

// ========================================
// CHARGER LA MÉTÉO
// Tu récupères les données météo depuis l'API Open-Meteo
// ========================================

async function loadWeather(lat, lon, cityName = null, country = null) {
    try {
        resultDiv.innerHTML = '<div class="loading"><div class="loading-spinner"></div>Chargement météo...</div>';

        console.log(`🌤️ Tu charges la météo pour ${lat}, ${lon}`);

        // Tu construis l'URL de l'API météo avec tous les paramètres
        const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;

        // Tu envoies la requête météo
        const weatherResponse = await fetch(weatherUrl);

        if (!weatherResponse.ok) {
            throw new Error('Erreur lors de la récupération de la météo');
        }

        // Tu transformes la réponse en JSON
        const weatherData = await weatherResponse.json();
        console.log('✅ Données météo:', weatherData);

        // Tu affiches les données météo
        displayWeather(weatherData, cityName, country);

    } catch (error) {
        console.error('❌ Erreur météo:', error);
        resultDiv.innerHTML = `
            <div class="error">
                <strong>❌ Erreur météo</strong><br>
                ${error.message}
            </div>
        `;
    }
}

// ========================================
// AFFICHER LA MÉTÉO
// Tu construis l'affichage visuel des données météo
// ========================================

function displayWeather(data, cityName, country) {
    const current = data.current;
    const daily = data.daily;

    // Tu construis le nom de la localisation
    const location = cityName
        ? `${cityName}, ${country || ''}`
        : `${data.latitude.toFixed(2)}°, ${data.longitude.toFixed(2)}°`;

    // Tu récupères l'icône et la description selon le code météo
    const weatherIcon = getWeatherIcon(current.weather_code);
    const weatherDesc = getWeatherDescription(current.weather_code);

    // Tu construis le HTML de la carte météo
    const html = `
        <div class="weather-card">
            <h2 style="margin-bottom: 10px;">📍 ${location}</h2>
            <p style="opacity: 0.9;">${new Date().toLocaleDateString('fr-FR', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>

            <div class="weather-main">
                <div class="weather-icon">${weatherIcon}</div>
                <div class="weather-temp">
                    <div class="temperature">${Math.round(current.temperature_2m)}°C</div>
                    <div class="weather-description">${weatherDesc}</div>
                </div>
            </div>

            <div class="weather-details">
                <div class="detail-item">
                    <div class="detail-icon">🌡️</div>
                    <div class="detail-label">Ressenti</div>
                    <div class="detail-value">${Math.round(current.apparent_temperature)}°C</div>
                </div>
                <div class="detail-item">
                    <div class="detail-icon">💧</div>
                    <div class="detail-label">Humidité</div>
                    <div class="detail-value">${current.relative_humidity_2m}%</div>
                </div>
                <div class="detail-item">
                    <div class="detail-icon">💨</div>
                    <div class="detail-label">Vent</div>
                    <div class="detail-value">${Math.round(current.wind_speed_10m)} km/h</div>
                </div>
                <div class="detail-item">
                    <div class="detail-icon">🌧️</div>
                    <div class="detail-label">Précipitations</div>
                    <div class="detail-value">${current.precipitation} mm</div>
                </div>
            </div>
        </div>

        <h3 style="color: #667eea; margin: 20px 0;">📅 Prévisions sur 7 jours</h3>
        <div class="forecast">
            ${daily.time.slice(0, 7).map((date, index) => {
                const dayName = new Date(date).toLocaleDateString('fr-FR', { weekday: 'short' });
                const icon = getWeatherIcon(daily.weather_code[index]);
                const maxTemp = Math.round(daily.temperature_2m_max[index]);
                const minTemp = Math.round(daily.temperature_2m_min[index]);

                return `
                    <div class="forecast-item">
                        <div class="forecast-day">${dayName}</div>
                        <div class="forecast-icon">${icon}</div>
                        <div class="forecast-temp">
                            <div>${maxTemp}°</div>
                            <div style="color: #999;">${minTemp}°</div>
                        </div>
                    </div>
                `;
            }).join('')}
        </div>
    `;

    resultDiv.innerHTML = html;
}

// ========================================
// UTILITAIRES
// Tu transformes les codes météo en icônes et descriptions
// ========================================

// Tu retournes l'icône appropriée selon le code météo
function getWeatherIcon(code) {
    const icons = {
        0: '☀️', // Ciel dégagé
        1: '🌤️', 2: '⛅', 3: '☁️', // Nuageux
        45: '🌫️', 48: '🌫️', // Brouillard
        51: '🌦️', 53: '🌦️', 55: '🌦️', // Bruine
        61: '🌧️', 63: '🌧️', 65: '🌧️', // Pluie
        71: '🌨️', 73: '🌨️', 75: '🌨️', // Neige
        95: '⛈️', 96: '⛈️', 99: '⛈️' // Orage
    };
    return icons[code] || '🌤️';
}

// Tu retournes la description en français selon le code météo
function getWeatherDescription(code) {
    const descriptions = {
        0: 'Ciel dégagé',
        1: 'Plutôt dégagé', 2: 'Partiellement nuageux', 3: 'Couvert',
        45: 'Brouillard', 48: 'Brouillard givrant',
        51: 'Bruine légère', 53: 'Bruine modérée', 55: 'Bruine forte',
        61: 'Pluie légère', 63: 'Pluie modérée', 65: 'Pluie forte',
        71: 'Neige légère', 73: 'Neige modérée', 75: 'Neige forte',
        95: 'Orage', 96: 'Orage avec grêle légère', 99: 'Orage avec grêle forte'
    };
    return descriptions[code] || 'Conditions variables';
}

// Tu charges Paris par défaut au démarrage
window.addEventListener('load', () => {
    cityInput.value = 'Paris';
    searchCity();
});

// ========================================
// 📚 POINTS CLÉS À RETENIR
// ========================================
// 1. Tu chaînes plusieurs API (geocoding + météo)
// 2. Tu utilises navigator.geolocation pour obtenir la position
// 3. Tu encodes les paramètres d'URL avec encodeURIComponent()
// 4. Open-Meteo est gratuite et sans clé API
// 5. Tu gères les erreurs de géolocalisation
// 6. Tu donnes un feedback visuel pendant le chargement
// 7. Tu parses et tu formates les données météo
// ========================================
