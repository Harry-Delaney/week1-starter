// Application Configuration
const CONFIG = {
    // The local preview proxies same-origin API requests to Week 7.
    API_BASE_URL: '',

    // API Endpoints
    ENDPOINTS: {
        CITIES: '/api/cities/',
        WEATHER: '/api/weather/{id}/'
    },

    // Map Configuration
    MAP: {
        DEFAULT_CENTER: [48.8566, 2.3522],
        DEFAULT_ZOOM: 3,
        MAX_ZOOM: 19,
        TILE_URL: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        ATTRIBUTION: '© OpenStreetMap contributors'
    },

    // Cache Configuration
    CACHE: {
        CITIES_KEY: 'weathermap_cities',
        WEATHER_KEY: 'weathermap_weather_',
        EXPIRY_MS: 600000 // 10 minutes
    }
};
