// Application Initialization
class WeatherMapApp {
    constructor() {
        this.initialized = false;
    }

    async init() {
        if (this.initialized) return;

        console.log('Initializing WeatherMap App...');

        // Initialize map
        mapManager.initialize();

        // Load cities
        await this.loadCities();

        // Setup location button
        document.getElementById('locationBtn').addEventListener('click', () => {
            mapManager.getUserLocation();
        });

        // Update network status
        network.updateStatus();

        this.initialized = true;
        console.log('App initialized successfully');
    }

    async loadCities() {
        showLoading();

        const url = CONFIG.API_BASE_URL + CONFIG.ENDPOINTS.CITIES;
        const cities = await network.fetchWithCache(
            url,
            CONFIG.CACHE.CITIES_KEY,
            CONFIG.CACHE.EXPIRY_MS
        );

        if (Array.isArray(cities) && cities.length > 0) {
            cities.forEach(city => {
                mapManager.addCityMarker(city);
            });
        } else if (Array.isArray(cities)) {
            alert('No cities found. Run the Week 7 populate_cities command.');
        } else {
            alert('Unable to load cities data. Check the Week 7 backend and preview proxy.');
        }

        hideLoading();
    }
}

// Loading helpers
function showLoading() {
    document.getElementById('loading').classList.remove('hidden');
}

function hideLoading() {
    document.getElementById('loading').classList.add('hidden');
}

// Initialize app
const app = new WeatherMapApp();

// Wait for device ready
document.addEventListener('deviceready', () => {
    console.log('Cordova device ready');
    app.init();
}, false);

// Fallback for browser testing
if (!window.cordova) {
    console.log('Running in browser mode');
    window.addEventListener('load', () => {
        app.init();
    });
}
