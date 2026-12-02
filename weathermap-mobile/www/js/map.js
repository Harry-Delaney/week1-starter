// Map Manager
class MapManager {
    constructor() {
        this.map = null;
        this.markers = {};
        this.currentLocation = null;
    }

    initialize() {
        // Create map
        this.map = L.map('map').setView(
            CONFIG.MAP.DEFAULT_CENTER,
            CONFIG.MAP.DEFAULT_ZOOM
        );

        // Add tile layer
        L.tileLayer(CONFIG.MAP.TILE_URL, {
            attribution: CONFIG.MAP.ATTRIBUTION,
            maxZoom: CONFIG.MAP.MAX_ZOOM
        }).addTo(this.map);

        return this.map;
    }

    addCityMarker(city) {
        const icon = L.divIcon({
            className: 'custom-marker',
            html: `<div style="background: #667eea; width: 30px; height: 30px; border-radius: 50%; border: 3px solid white; box-shadow: 0 2px 5px rgba(0,0,0,0.3);"></div>`,
            iconSize: [30, 30],
            iconAnchor: [15, 15]
        });

        const marker = L.marker([city.latitude, city.longitude], {
            icon: icon,
            title: `${city.name}, ${city.country}`
        }).addTo(this.map);

        marker.on('click', () => {
            this.onMarkerClick(city.id);
        });

        this.markers[city.id] = marker;
    }

    async onMarkerClick(cityId) {
        const url = CONFIG.API_BASE_URL + CONFIG.ENDPOINTS.WEATHER.replace('{id}', cityId);
        const cacheKey = CONFIG.CACHE.WEATHER_KEY + cityId;

        showLoading();

        const data = await network.fetchWithCache(url, cacheKey, CONFIG.CACHE.EXPIRY_MS);

        if (data) {
            this.showWeatherPanel(data);
        } else {
            alert('Unable to load weather data');
        }

        hideLoading();
    }

    showWeatherPanel(data) {
        const panel = document.getElementById('weatherPanel');
        panel.innerHTML = `
            <div class="weather-info">
                <h2>${data.city}, ${data.country}</h2>
                <div style="display: flex; align-items: center; gap: 10px;">
                    <img src="https://cdn.aerisapi.com/wxblox/icons/${encodeURIComponent(data.icon)}" alt="Weather">
                    <div>
                        <div style="font-size: 2rem; font-weight: bold;">${data.temperature}°C</div>
                        <div style="color: #6b7280;">${data.description}</div>
                    </div>
                </div>
                <div class="weather-details">
                    <div class="weather-item">
                        <label>Humidity</label>
                        <value>${data.humidity}%</value>
                    </div>
                    <div class="weather-item">
                        <label>Wind</label>
                        <value>${data.wind_speed} m/s</value>
                    </div>
                    <div class="weather-item">
                        <label>Pressure</label>
                        <value>${data.pressure} hPa</value>
                    </div>
                    <div class="weather-item">
                        <label>Feels Like</label>
                        <value>${data.feels_like}°C</value>
                    </div>
                </div>
                <button onclick="closeWeatherPanel()" style="margin-top: 15px; width: 100%; padding: 10px; background: #667eea; color: white; border: none; border-radius: 8px;">Close</button>
            </div>
        `;
        panel.classList.add('active');
    }

    getUserLocation() {
        if (navigator.geolocation) {
            navigator.geolocation.getCurrentPosition(
                (position) => {
                    const lat = position.coords.latitude;
                    const lng = position.coords.longitude;
                    this.map.setView([lat, lng], 10);

                    if (this.currentLocation) {
                        this.map.removeLayer(this.currentLocation);
                    }

                    this.currentLocation = L.marker([lat, lng], {
                        icon: L.divIcon({
                            className: 'user-location',
                            html: '<div style="background: #3b82f6; width: 20px; height: 20px; border-radius: 50%; border: 3px solid white;"></div>',
                            iconSize: [20, 20]
                        })
                    }).addTo(this.map);
                },
                (error) => {
                    alert('Unable to get your location: ' + error.message);
                }
            );
        }
    }
}

const mapManager = new MapManager();

function closeWeatherPanel() {
    document.getElementById('weatherPanel').classList.remove('active');
}
