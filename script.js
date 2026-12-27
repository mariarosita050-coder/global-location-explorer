// ==========================================
// GLOBAL LOCATION EXPLORER
// SCRIPT.JS
// ==========================================

// DAY 1 - IMPORT LIBRARIES
import * as L from "leaflet";

import { maplibreGL } from "https://unpkg.com/@maplibre/maplibre-gl-leaflet@0.1.4/dist/leaflet-maplibre-gl.mjs";

import {
    searchLocation,
    isFavorite,
    addFavorite,
    removeFavorite
} from "./location-service.ts";

// ==========================================
// DAY 2 - SELECT HTML ELEMENTS
// ==========================================

const locationInput = document.getElementById("location");
const recentSearchesElement = document.getElementById("recentSearches");
const favoriteLocationsElement = document.getElementById("favoriteLocations");
const favoriteButton = document.getElementById("favoriteButton");
const statusElement = document.getElementById("status");

const searchForm = document.getElementById("searchForm");

const searchButton = searchForm.querySelector(
    'button[type="submit"]'
);

const cityElement = document.getElementById("city");
const countryElement = document.getElementById("country");
const latitudeElement = document.getElementById("latitude");
const longitudeElement = document.getElementById("longitude");


// ==========================================
// DAY 3 - LOAD DATA FROM LOCAL STORAGE
// ==========================================

function loadStorage(key) {
    try {
        const savedData = localStorage.getItem(key);

        if (!savedData) {
            return [];
        }

        const parsedData = JSON.parse(savedData);

        return Array.isArray(parsedData) ? parsedData : [];

    } catch (error) {
        console.error(`Failed to load ${key}:`, error);
        return [];
    }
}

let recentCities = loadStorage("recentCities");

let favoriteLocations = loadStorage("favoriteLocations");

let currentLocation = null;


// ==========================================
// DAY 4 - INITIALIZE MAP
// ==========================================

const map = L.map("map").setView(
    [35.6895, 139.69171],
    10
);

maplibreGL({
    style: "https://tiles.openfreemap.org/styles/liberty"
}).addTo(map);

let marker = null;


// ==========================================
// DAY 5 - RENDER RECENT SEARCHES
// ==========================================

function renderRecentSearches() {

    recentSearchesElement.replaceChildren();

    recentCities.forEach(function (city) {

        const recentItem = document.createElement("li");

        recentItem.textContent = city;

        recentSearchesElement.appendChild(recentItem);

    });

}


// ==========================================
// DAY 6 - RENDER FAVORITE LOCATIONS
// ==========================================

function renderFavoriteLocations() {

    favoriteLocationsElement.replaceChildren();

    favoriteLocations.forEach(function (location) {

        const favoriteItem = document.createElement("li");

        const favoriteText = document.createElement("span");

        favoriteText.textContent =
            `${location.name} - ${location.country} `;

        const removeButton = document.createElement("button");

        removeButton.textContent = "Remove";

        removeButton.type = "button";

        removeButton.addEventListener("click", function () {

            // REMOVE FAVORITE USING TYPESCRIPT
            favoriteLocations = removeFavorite(
                favoriteLocations,
                location
            );

            // SAVE UPDATED FAVORITES
            localStorage.setItem(
                "favoriteLocations",
                JSON.stringify(favoriteLocations)
            );

            // UPDATE FAVORITE DISPLAY
            renderFavoriteLocations();

            statusElement.textContent =
                `${location.name} removed from favorites!`;

        });

        favoriteItem.append(
            favoriteText,
            removeButton
        );

        favoriteLocationsElement.appendChild(favoriteItem);

    });

}

renderRecentSearches();

renderFavoriteLocations();

// ==========================================
// DAY 7 - SEARCH FORM EVENT
// ==========================================

searchForm.addEventListener("submit", function (event) {

    event.preventDefault();

    console.log("Form submitted");

    console.log(
        "You searched for:",
        locationInput.value
    );

    getData();

});


// ==========================================
// DAY 8 - ADD FAVORITE LOCATION
// ==========================================

favoriteButton.disabled = true;

favoriteButton.addEventListener("click", function () {

    if (!currentLocation) {
        return;
    }

    // CHECK FAVORITE USING TYPESCRIPT
    const alreadyFavorite = isFavorite(
        favoriteLocations,
        currentLocation
    );

    if (alreadyFavorite) {

        statusElement.textContent =
            `${currentLocation.name} is already in your favorites.`;

        return;

    }

    // ADD FAVORITE USING TYPESCRIPT
    favoriteLocations = addFavorite(
        favoriteLocations,
        currentLocation
    );

    // SAVE UPDATED FAVORITES
    localStorage.setItem(
        "favoriteLocations",
        JSON.stringify(favoriteLocations)
    );

    // UPDATE FAVORITE DISPLAY
    renderFavoriteLocations();

    statusElement.textContent =
        `${currentLocation.name} successfully added to favorites!`;

    console.log(favoriteLocations);

});

// ==========================================
// DAY 9 - SEARCH LOCATION FUNCTION
// ==========================================

async function getData() {

    const city = locationInput.value.trim();

    currentLocation = null;

    favoriteButton.disabled = true;

    if (city === "") {

        statusElement.textContent =
            "Please enter a city.";

        return;

    }

    try {

        searchButton.disabled = true;

        statusElement.textContent = "Loading...";

        // GET LOCATION DATA FROM TYPESCRIPT

        const locationResult = await searchLocation(city);

        console.log(locationResult);


        // DISPLAY LOCATION INFORMATION

        cityElement.textContent = locationResult.name;

        countryElement.textContent = locationResult.country;

        latitudeElement.textContent = locationResult.latitude;

        longitudeElement.textContent = locationResult.longitude;


        // SAVE CURRENT LOCATION

        currentLocation = {
            name: locationResult.name,
            country: locationResult.country
        };

        favoriteButton.disabled = false;


        // DAY 10 - SAVE RECENT SEARCHES

        recentCities = [
            locationResult.name,

            ...recentCities.filter(function (city) {

                return (
                    city.toLowerCase() !==
                    locationResult.name.toLowerCase()
                );

            })

        ].slice(0, 5);

        localStorage.setItem(
            "recentCities",
            JSON.stringify(recentCities)
        );

        renderRecentSearches();


        // DAY 11 - CREATE MAP MARKER

        if (marker) {

            marker.remove();

        }

        const popupContent = document.createElement("div");

        const popupTitle = document.createElement("strong");

        popupTitle.textContent = locationResult.name;

        const popupCountry = document.createElement("p");

        popupCountry.textContent =
            `Country: ${locationResult.country}`;

        const popupLatitude = document.createElement("p");

        popupLatitude.textContent =
            `Latitude: ${locationResult.latitude}`;

        const popupLongitude = document.createElement("p");

        popupLongitude.textContent =
            `Longitude: ${locationResult.longitude}`;

        popupContent.append(
            popupTitle,
            popupCountry,
            popupLatitude,
            popupLongitude
        );

        marker = L.marker([
            locationResult.latitude,
            locationResult.longitude
        ])
            .addTo(map)
            .bindPopup(popupContent)
            .openPopup();


        // MOVE MAP TO SEARCHED LOCATION

        map.setView([
            locationResult.latitude,
            locationResult.longitude
        ], 10);

        statusElement.textContent = "";

    } catch (error) {

        console.error("Search error:", error);

        cityElement.textContent = "";

        countryElement.textContent = "";

        latitudeElement.textContent = "";

        longitudeElement.textContent = "";

        if (marker) {

            marker.remove();

            marker = null;

        }

        currentLocation = null;

        favoriteButton.disabled = true;

        if (error instanceof TypeError) {

            statusElement.textContent =
                "Network error. Please check your internet connection.";

        } else {

            statusElement.textContent =
                error.message || "Something went wrong.";

        }

    } finally {

        searchButton.disabled = false;

    }

}