// Network Manager
class NetworkManager {
    constructor() {
        this.online = navigator.onLine;
        this.setupListeners();
    }

    setupListeners() {
        document.addEventListener('online', () => {
            this.online = true;
            this.updateStatus();
        });

        document.addEventListener('offline', () => {
            this.online = false;
            this.updateStatus();
        });
    }

    updateStatus() {
        const statusEl = document.getElementById('connectionStatus');
        const textEl = document.getElementById('statusText');

        if (this.online) {
            statusEl.className = 'online';
            textEl.textContent = 'Connected';
        } else {
            statusEl.className = 'offline';
            textEl.textContent = 'Offline';
        }
    }

    async fetchWithCache(url, cacheKey, expiryMs) {
        // Try cache first
        const cached = storage.get(cacheKey, expiryMs);
        if (cached && !this.online) {
            return cached;
        }

        // Fetch from network
        if (this.online) {
            try {
                const response = await fetch(url);
                if (response.ok) {
                    const data = await response.json();
                    storage.set(cacheKey, data);
                    return data;
                }
                console.error('Request failed:', response.status, url);
            } catch (e) {
                console.error('Fetch error:', e);
            }
        }

        // Fallback to cache
        return cached;
    }
}

const network = new NetworkManager();
