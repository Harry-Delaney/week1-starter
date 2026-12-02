// Local Storage Manager
class StorageManager {
    constructor() {
        this.storage = window.localStorage;
    }

    set(key, value) {
        try {
            const data = {
                value: value,
                timestamp: Date.now()
            };
            this.storage.setItem(key, JSON.stringify(data));
        } catch (e) {
            console.error('Storage error:', e);
        }
    }

    get(key, expiryMs = null) {
        try {
            const item = this.storage.getItem(key);
            if (!item) return null;

            const data = JSON.parse(item);

            // Check expiry
            if (expiryMs && (Date.now() - data.timestamp > expiryMs)) {
                this.remove(key);
                return null;
            }

            return data.value;
        } catch (e) {
            console.error('Storage retrieval error:', e);
            return null;
        }
    }

    remove(key) {
        this.storage.removeItem(key);
    }

    clear() {
        this.storage.clear();
    }
}

const storage = new StorageManager();
