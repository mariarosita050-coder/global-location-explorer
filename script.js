// ==========================================
// GLOBAL LOCATION EXPLORER
// SCRIPT.JS
// ==========================================

// DAY 1 - IMPORT LIBRARIES

import * as L from "leaflet";

import {
    maplibreGL
} from "https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/dist/leaflet-maplibre-gl.mjs";

import {
    searchLocation,
    isFavorite,
    addFavorite,
    removeFavorite
} from "./location-service.ts";


// ==========================================
// DAY 2 - VALIDATE HTML ELEMENTS
// ==========================================

function getRequiredElement(id) {
    const element = document.getElementById(id);

    if (!element) {
        throw new Error(
            `Required HTML element not found: #${id}`
        );
    }

    return element;
}

const locationInput = getRequiredElement("location");

const recentSearchesElement =
    getRequiredElement("recentSearches");

const favoriteLocationsElement =
    getRequiredElement("favoriteLocations");

const favoriteButton =
    getRequiredElement("favoriteButton");

const statusElement =
    getRequiredElement("status");

const searchForm =
    getRequiredElement("searchForm");

const cityElement =
    getRequiredElement("city");

const countryElement =
    getRequiredElement("country");

const latitudeElement =
    getRequiredElement("latitude");

const longitudeElement =
    getRequiredElement("longitude");

const mapElement =
    getRequiredElement("map");

const searchButton = searchForm.querySelector(
    'button[type="submit"]'
);

if (!searchButton) {
    throw new Error(
        "Search submit button was not found."
    );
}


// ==========================================
// DAY 3 - VALIDATE LOCAL STORAGE DATA
// ==========================================

function loadStorage(key) {
    try {
        const savedData = localStorage.getItem(key);

        if (!savedData) {
            return [];
        }

        const parsedData = JSON.parse(savedData);

        if (!Array.isArray(parsedData)) {
            return [];
        }

        if (key === "recentCities") {
            return parsedData.filter(function (city) {
                return (
                    typeof city === "string" &&
                    city.trim() !== ""
                );
            });
        }

        if (key === "favoriteLocations") {
            return parsedData.filter(function (location) {
                return (
                    location !== null &&
                    typeof location === "object" &&
                    typeof location.name === "string" &&
                    typeof location.country === "string" &&
                    location.name.trim() !== "" &&
                    location.country.trim() !== ""
                );
            });
        }

        return [];

    } catch (error) {
        console.error(
            `Failed to load ${key}:`,
            error
        );

        return [];
    }
}


// ==========================================
// DAY 4 - SAVE DATA TO LOCAL STORAGE
// ==========================================

function saveStorage(key, data) {
    try {
        localStorage.setItem(
            key,
            JSON.stringify(data)
        );

        return true;

    } catch (error) {
        console.error(
            `Failed to save ${key}:`,
            error
        );

        return false;
    }
}

let recentCities = loadStorage("recentCities");

let favoriteLocations =
    loadStorage("favoriteLocations");

let currentLocation = null;


// ==========================================
// DAY 5 - INITIALIZE MAP
// ==========================================

const map = L.map(mapElement).setView(
    [35.6895, 139.69171],
    10
);

maplibreGL({
    style: "https://tiles.openfreemap.org/styles/liberty"
}).addTo(map);

let marker = null;


// ==========================================
// DAY 6 - CLEAR LOCATION INFORMATION
// ==========================================

function clearLocationDisplay() {
    cityElement.textContent = "";
    countryElement.textContent = "";
    latitudeElement.textContent = "";
    longitudeElement.textContent = "";

    if (marker) {
        marker.remove();
        marker = null;
    }
}


// ==========================================
// DAY 7 - RENDER RECENT SEARCHES
// ==========================================

function renderRecentSearches() {
    recentSearchesElement.replaceChildren();

    recentCities.forEach(function (city) {
        const recentItem =
            document.createElement("li");

        const recentButton =
            document.createElement("button");

        recentButton.type = "button";

        recentButton.textContent = city;

        recentButton.addEventListener(
            "click",
            function () {
                locationInput.value = city;

                getData();
            }
        );

        recentItem.appendChild(recentButton);

        recentSearchesElement.appendChild(
            recentItem
        );
    });
}


// ==========================================
// DAY 8 - RENDER FAVORITE LOCATIONS
// ==========================================

function renderFavoriteLocations() {
    favoriteLocationsElement.replaceChildren();

    favoriteLocations.forEach(function (location) {
        const favoriteItem =
            document.createElement("li");

        const favoriteText =
            document.createElement("span");

        favoriteText.textContent =
            `${location.name} - ${location.country}`;

        const removeButton =
            document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.type = "button";

        removeButton.addEventListener(
            "click",
            function () {
                const updatedFavorites =
                    removeFavorite(
                        favoriteLocations,
                        location
                    );

                favoriteLocations = updatedFavorites;

                const saved = saveStorage(
                    "favoriteLocations",
                    favoriteLocations
                );

                renderFavoriteLocations();

                statusElement.textContent = saved
                    ? `${location.name} removed from favorites!`
                    : `${location.name} removed for this session, but could not be saved.`;
            }
        );

        favoriteItem.append(
            favoriteText,
            removeButton
        );

        favoriteLocationsElement.appendChild(
            favoriteItem
        );
    });
}


// ==========================================
// DAY 9 - INITIAL RENDER
// ==========================================

renderRecentSearches();

renderFavoriteLocations();

favoriteButton.disabled = true;


// ==========================================
// DAY 10 - SEARCH FORM EVENT
// ==========================================

searchForm.addEventListener(
    "submit",
    function (event) {
        event.preventDefault();

        getData();
    }
);


// ==========================================
// DAY 11 - ADD FAVORITE LOCATION
// ==========================================

favoriteButton.addEventListener(
    "click",
    function () {
        if (!currentLocation) {
            return;
        }

        const alreadyFavorite = isFavorite(
            favoriteLocations,
            currentLocation
        );

        if (alreadyFavorite) {
            statusElement.textContent =
                `${currentLocation.name} is already in your favorites.`;

            return;
        }

        favoriteLocations = addFavorite(
            favoriteLocations,
            currentLocation
        );

        const saved = saveStorage(
            "favoriteLocations",
            favoriteLocations
        );

        renderFavoriteLocations();

        statusElement.textContent = saved
            ? `${currentLocation.name} successfully added to favorites!`
            : `${currentLocation.name} added for this session, but could not be saved.`;
    }
);


// ==========================================
// DAY 12 - SEARCH LOCATION
// ==========================================

// Prevent older search results from
// overwriting newer search results.

let latestSearchId = 0;

async function getData() {

    const searchId = ++latestSearchId;

    const city = locationInput.value.trim();

    currentLocation = null;

    favoriteButton.disabled = true;

    clearLocationDisplay();

    if (city === "") {
        statusElement.textContent =
            "Please enter a city.";

        return;
    }

    searchButton.disabled = true;

    statusElement.textContent = "Loading...";

    try {

        // GET LOCATION DATA FROM TYPESCRIPT

        const locationResult =
            await searchLocation(city);

        // Ignore outdated search results.

        if (searchId !== latestSearchId) {
            return;
        }


        // ==================================
        // DISPLAY LOCATION INFORMATION
        // ==================================

        cityElement.textContent =
            locationResult.name;

        countryElement.textContent =
            locationResult.country;

        latitudeElement.textContent =
            locationResult.latitude;

        longitudeElement.textContent =
            locationResult.longitude;


        // ==================================
        // SAVE CURRENT LOCATION
        // ==================================

        currentLocation = {
            name: locationResult.name,
            country: locationResult.country
        };

        favoriteButton.disabled = false;


        // ==================================
        // SAVE RECENT SEARCHES
        // ==================================

        recentCities = [
            locationResult.name,

            ...recentCities.filter(
                function (city) {
                    return (
                        city.toLowerCase() !==
                        locationResult.name.toLowerCase()
                    );
                }
            )

        ].slice(0, 5);

        const recentSaved = saveStorage(
            "recentCities",
            recentCities
        );

        renderRecentSearches();


        // ==================================
        // CREATE MAP POPUP
        // ==================================

        const popupContent =
            document.createElement("div");

        const popupTitle =
            document.createElement("strong");

        popupTitle.textContent =
            locationResult.name;

        const popupCountry =
            document.createElement("p");

        popupCountry.textContent =
            `Country: ${locationResult.country}`;

        const popupLatitude =
            document.createElement("p");

        popupLatitude.textContent =
            `Latitude: ${locationResult.latitude}`;

        const popupLongitude =
            document.createElement("p");

        popupLongitude.textContent =
            `Longitude: ${locationResult.longitude}`;

        popupContent.append(
            popupTitle,
            popupCountry,
            popupLatitude,
            popupLongitude
        );


        // ==================================
        // CREATE MAP MARKER
        // ==================================

        marker = L.marker([
            locationResult.latitude,
            locationResult.longitude
        ])
            .addTo(map)
            .bindPopup(popupContent)
            .openPopup();


        // ==================================
        // MOVE MAP TO LOCATION
        // ==================================

        map.setView(
            [
                locationResult.latitude,
                locationResult.longitude
            ],
            10
        );


        // ==================================
        // SHOW FINAL STATUS
        // ==================================

        statusElement.textContent = recentSaved
            ? ""
            : "Location found, but recent searches could not be saved.";

    
} catch (error) {

    // Ignore errors from outdated searches.
    if (searchId !== latestSearchId) {
        return;
    }

    console.error("Search error:", error);

    clearLocationDisplay();

    currentLocation = null;

    favoriteButton.disabled = true;

    if (!navigator.onLine) {
        statusElement.textContent =
            "You are offline. Please check your internet connection.";
    } else if (error instanceof TypeError) {
        statusElement.textContent =
            "Unable to connect to the location service. Please try again.";
    } else if (error instanceof Error) {
        statusElement.textContent = error.message;
    } else {
        statusElement.textContent =
            "Something went wrong. Please try again.";
    }

} finally {

        // Only the latest search can
        // control the search button.

        if (searchId === latestSearchId) {
            searchButton.disabled = false;
        }
    }
}
