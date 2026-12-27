// ==========================================
// GLOBAL LOCATION EXPLORER
// DAY 33 - DAY 34
// LOCATION SERVICE
// ==========================================


// ==========================================
// DAY 33 - INTERFACE DATA LOKASI
// ==========================================

export interface LocationResult {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
}


// ==========================================
// DAY 34 - INTERFACE FAVORITE LOCATION
// ==========================================

export interface FavoriteLocation {
    name: string;
    country: string;
}


// ==========================================
// DAY 33 - INTERFACE RESPONSE API
// ==========================================

interface GeocodingResponse {
    results?: LocationResult[];
}


// ==========================================
// DAY 33 - FUNCTION SEARCH LOCATION
// ==========================================

export async function searchLocation(
    city: string
): Promise<LocationResult> {

    // CLEAN CITY NAME
    const cleanCity = city.trim();

    // VALIDATE CITY INPUT
    if (cleanCity === "") {
        throw new Error("Please enter a city.");
    }

    // API URL
    const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanCity)}&count=1&language=en&format=json`;

    // FETCH API
    const response = await fetch(url);

    // CHECK RESPONSE
    if (!response.ok) {
        throw new Error(`HTTP Error: ${response.status}`);
    }

    // CONVERT JSON DATA
    const data: GeocodingResponse = await response.json();

    // GET FIRST LOCATION
    const location = data.results?.[0];

    // CHECK LOCATION
    if (!location) {
        throw new Error("Location not found.");
    }

    // RETURN LOCATION DATA
    return location;
}


// ==========================================
// DAY 34 - FAVORITE LOCATION FUNCTIONS
// ==========================================

// CHECK FAVORITE LOCATION

export function isFavorite(
    favorites: FavoriteLocation[],
    location: FavoriteLocation
): boolean {

    return favorites.some(function (favorite) {

        return (
            favorite.name.toLowerCase() ===
            location.name.toLowerCase() &&

            favorite.country.toLowerCase() ===
            location.country.toLowerCase()
        );

    });

}

// ADD FAVORITE LOCATION

export function addFavorite(
    favorites: FavoriteLocation[],
    location: FavoriteLocation
): FavoriteLocation[] {

    if (isFavorite(favorites, location)) {
        return favorites;
    }

    return [...favorites, location];

}

// REMOVE FAVORITE LOCATION

export function removeFavorite(
    favorites: FavoriteLocation[],
    location: FavoriteLocation
): FavoriteLocation[] {

    return favorites.filter(function (favorite) {

        return !(
            favorite.name.toLowerCase() ===
            location.name.toLowerCase() &&

            favorite.country.toLowerCase() ===
            location.country.toLowerCase()
        );

    });

}


