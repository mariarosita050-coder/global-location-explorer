// ==========================================
// GLOBAL LOCATION EXPLORER
// DAY 35 - LOCATION SERVICE IMPROVEMENT
// ==========================================

// ==========================================
// INTERFACE DATA LOKASI
// ==========================================

export interface LocationResult {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
}

// ==========================================
// INTERFACE FAVORITE LOCATION
// ==========================================

export interface FavoriteLocation {
    name: string;
    country: string;
}

// ==========================================
// INTERFACE RESPONSE API
// ==========================================

interface GeocodingResponse {
    results?: unknown;
}

// ==========================================
// VALIDATE API LOCATION DATA
// ==========================================

function isValidLocation(data: unknown): data is LocationResult {
    if (data === null || typeof data !== "object") {
        return false;
    }

    const location = data as Record<string, unknown>;

    return (
        typeof location.name === "string" &&
        location.name.trim() !== "" &&
        typeof location.country === "string" &&
        location.country.trim() !== "" &&
        typeof location.latitude === "number" &&
        Number.isFinite(location.latitude) &&
        typeof location.longitude === "number" &&
        Number.isFinite(location.longitude)
    );
}

// ==========================================
// SEARCH LOCATION
// ==========================================

export async function searchLocation(
    city: string
): Promise<LocationResult> {

    const cleanCity = city.trim();

    if (cleanCity === "") {
        throw new Error("Please enter a city.");
    }

    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanCity)}&count=1&language=en&format=json`;

    const response = await fetch(url);

    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    const data: GeocodingResponse = await response.json();

    if (!Array.isArray(data.results)) {
        throw new Error("Invalid API response.");
    }

    const location = data.results[0];

    if (!isValidLocation(location)) {
        throw new Error("Location not found or invalid API data.");
    }

    return location;
}

// ==========================================
// CHECK FAVORITE LOCATION
// ==========================================

export function isFavorite(
    favorites: FavoriteLocation[],
    location: FavoriteLocation
): boolean {

    return favorites.some(function (favorite) {
        return (
            favorite.name.toLowerCase() === location.name.toLowerCase() &&
            favorite.country.toLowerCase() === location.country.toLowerCase()
        );
    });
}

// ==========================================
// ADD FAVORITE LOCATION
// ==========================================

export function addFavorite(
    favorites: FavoriteLocation[],
    location: FavoriteLocation
): FavoriteLocation[] {

    if (isFavorite(favorites, location)) {
        return favorites;
    }

    return [...favorites, location];
}

// ==========================================
// REMOVE FAVORITE LOCATION
// ==========================================

export function removeFavorite(
    favorites: FavoriteLocation[],
    location: FavoriteLocation
): FavoriteLocation[] {

    return favorites.filter(function (favorite) {
        return !(
            favorite.name.toLowerCase() === location.name.toLowerCase() &&
            favorite.country.toLowerCase() === location.country.toLowerCase()
        );
    });
}
