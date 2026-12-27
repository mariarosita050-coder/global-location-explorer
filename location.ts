// ==========================================
// DAY 12 - TYPESCRIPT FUNDAMENTALS
// ==========================================

interface LocationData {
    name: string;
    country: string;
    region?: string;
    latitude: number;
    longitude: number;
}

const tokyoLocation: LocationData = {
    name: "Tokyo",
    country: "Japan",
    latitude: 35.6895,
    longitude: 139.69171
};

console.log(tokyoLocation);


// ==========================================
// DAY 13 - ARRAYS AND ARRAY OF OBJECTS
// ==========================================

const cities: string[] = ["Tokyo", "London", "Jakarta"];

console.log(cities);
console.log(cities[0]);
console.log(cities[1]);
console.log(cities[2]);

const locations: LocationData[] = [
    {
        name: "Tokyo",
        country: "Japan",
        latitude: 35.6895,
        longitude: 139.69171
    },
    {
        name: "London",
        country: "United Kingdom",
        latitude: 51.50853,
        longitude: -0.12574
    },
    {
        name: "Jakarta",
        country: "Indonesia",
        latitude: -6.21462,
        longitude: 106.84513
    }
];

console.log(locations);
console.log(locations[1]);
console.log(locations[1].name);


// ==========================================
// DAY 14 - FUNCTIONS AND PARAMETERS
// ==========================================

function getCityName(city: string): string {
    return city;
}

console.log(getCityName("Tokyo"));
console.log(getCityName("London"));
console.log(getCityName("Jakarta"));

function getLocation(
    name: string,
    country: string
): string {
    return `${name} - ${country}`;
}

console.log(getLocation("Pontianak", "Indonesia"));


// ==========================================
// DAY 15 - FUNCTIONS RETURNING OBJECTS
// ==========================================

function getTokyoLocation(): LocationData {
    return {
        name: "Tokyo",
        country: "Japan",
        latitude: 35.6895,
        longitude: 139.69171
    };
}

console.log(getTokyoLocation());

function createLocation(
    name: string,
    country: string,
    latitude: number,
    longitude: number
): LocationData {
    return {
        name: name,
        country: country,
        latitude: latitude,
        longitude: longitude
    };
}

console.log(
    createLocation("Jakarta", "Indonesia", -6.21462, 106.84513)
);

const pontianakLocation = createLocation(
    "Pontianak",
    "Indonesia",
    -0.0263,
    109.3425
);

console.log(pontianakLocation);


// ==========================================
// DAY 16 - FIND METHOD
// ==========================================

const foundLocation = locations.find((location) => {
    return location.name === "London";
});

console.log(foundLocation);

if (foundLocation) {
    console.log(foundLocation.name);
} else {
    console.log("Location not found");
}


// ==========================================
// DAY 17 - FILTER METHOD
// ==========================================

const indonesianLocations = locations.filter((location) => {
    return location.country === "Indonesia";
});

console.log(indonesianLocations);


// ==========================================
// DAY 18 - MAP METHOD
// ==========================================

const upperCaseCities = cities.map((city) => {
    return city.toUpperCase();
});

console.log(upperCaseCities);

const cityNames = locations.map((location) => {
    return location.name;
});

console.log(cityNames);


// ==========================================
// DAY 19 - FOREACH METHOD
// ==========================================

locations.forEach((location) => {
    console.log(location.name);
    console.log(location.country);
});


// ==========================================
// DAY 20 - REDUCE METHOD
// ==========================================

const numbers: number[] = [5, 10, 15];

const total = numbers.reduce((sum, currentNumber) => {
    return sum + currentNumber;
}, 0);

console.log(total);


// ==========================================
// DAY 21 - UNION TYPES
// ==========================================

let searchStatus: "loading" | "success" | "error";

searchStatus = "loading";
console.log(searchStatus);

searchStatus = "success";
console.log(searchStatus);


// ==========================================
// DAY 22 - TYPE NARROWING
// ==========================================

function showSearchStatus(
    status: "loading" | "success" | "error"
): void {
    if (status === "loading") {
        console.log("Searching location...");
    } else if (status === "success") {
        console.log("Location found!");
    } else {
        console.log("Something went wrong.");
    }
}

showSearchStatus(searchStatus);


// ==========================================
// DAY 23 - OPTIONAL PROPERTY
// ==========================================

const pontianakData: LocationData = {
    name: "Pontianak",
    country: "Indonesia",
    region: "West Kalimantan",
    latitude: -0.0263,
    longitude: 109.3425
};

console.log(pontianakData);


// ==========================================
// DAY 24 - NULL AND UNDEFINED
// ==========================================

let selectedCity: string | null = null;

console.log(selectedCity);

selectedCity = "Pontianak";

console.log(selectedCity);

let cityName: string | undefined;

console.log(cityName);

cityName = "Jakarta";

console.log(cityName);


// ==========================================
// DAY 25 - PROMISE
// ==========================================

function getCityData(): Promise<string> {
    return new Promise((resolve) => {
        setTimeout(() => {
            resolve("Pontianak");
        }, 2000);
    });
}

getCityData().then((city) => {
    console.log(city);
});


// DAY 25 - ASYNC AWAIT

async function showCity() {
    const city = await getCityData();

    console.log("City from async/await:", city);
}

showCity();


// ==========================================
// DAY 26 - TRY CATCH
// ==========================================

try {
    console.log("Searching for location...");

    throw new Error("Location not found");

} catch (error) {
    if (error instanceof Error) {
        console.log(error.message);
    } else {
        console.log("Unknown error");
    }
}


// DAY 26 - ASYNC AWAIT WITH TRY CATCH

async function searchCity() {
    try {
        console.log("Searching city...");

        const city = await getCityData();

        console.log("City found:", city);

    } catch (error) {
        if (error instanceof Error) {
            console.log("Search failed:", error.message);
        } else {
            console.log("Unknown error");
        }
    }
}

searchCity();


// ==========================================
// DAY 27 - FETCH API AND RESPONSE INTERFACE
// ==========================================

interface GeocodingResult {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
}

interface GeocodingResponse {
    results?: GeocodingResult[];
}


// ==========================================
// DAY 28 - DYNAMIC SEARCH
// ==========================================

async function searchLocation(city: string): Promise<void> {

    // CHECK INPUT VALIDATION

    if (!validateCity(city)) {
        return;
    }

    // CLEAN CITY NAME

    const cleanCity = city.trim();

    try {
        const response = await fetch(
            `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanCity)}&count=1&language=en&format=json`
        );

        // CHECK HTTP RESPONSE

        if (!response.ok) {
            throw new Error(
                `HTTP Error: ${response.status} ${response.statusText}`
            );
        }

        // CONVERT RESPONSE TO JSON

        const data: GeocodingResponse = await response.json();

        const location = data.results?.[0];

        // CHECK LOCATION RESULT

        if (location) {
            console.log("City:", location.name);
            console.log("Country:", location.country);
            console.log("Latitude:", location.latitude);
            console.log("Longitude:", location.longitude);
        } else {
            console.log("Location not found");
        }

    } catch (error) {
        if (error instanceof Error) {
            console.log("Search failed:", error.message);
        } else {
            console.log("Unknown error:", error);
        }
    }
}


// ==========================================
// DAY 29 - INPUT VALIDATION
// ==========================================

function validateCity(city: string): boolean {

    const cleanCity = city.trim();

    if (cleanCity === "") {
        console.log("Please enter a city name.");
        return false;
    }

    console.log("Valid city:", cleanCity);

    return true;
}


// ==========================================
// DAY 29 - TEST VALIDATION
// ==========================================

validateCity("Pontianak");
validateCity("");
validateCity("   ");


// ==========================================
// DAY 29 - TEST DYNAMIC SEARCH
// ==========================================

searchLocation("Sintang");
searchLocation("");
searchLocation("   ");

// ==========================================
// DAY 30 - RETURN FUNCTION
// ==========================================

function getCity(): string {
    return "Sintang";
}

const city = getCity();

console.log("Returned city:", city);

// ==========================================
// DAY 30 - RETURN LOCATION OBJECT
// ==========================================

function getSintangLocation(): LocationData {
    return {
        name: "Sintang",
        country: "Indonesia",
        latitude: 0.06667,
        longitude: 111.5
    };
}

const sintang = getSintangLocation();

console.log("Returned location:", sintang);
console.log("City name:", sintang.name);
console.log("Country:", sintang.country);


// ==========================================
// DAY 30 - FUNCTION WITH PARAMETERS
// ==========================================

function createCity(
    name: string,
    country: string,
    latitude: number,
    longitude: number
): LocationData {
    return {
        name: name,
        country: country,
        latitude: latitude,
        longitude: longitude
    };
}

// TEST CREATE CITY

const jakarta = createCity(
    "Jakarta",
    "Indonesia",
    -6.21462,
    106.84513
);

const pontianak = createCity(
    "Pontianak",
    "Indonesia",
    -0.0263,
    109.3425
);

console.log("Jakarta:", jakarta);
console.log("Pontianak:", pontianak);


// ==========================================
// DAY 30 - STEP 9: ASYNC FUNCTION
// ==========================================

async function getCityNameAsync(): Promise<string> {
    return "Pontianak";
}

console.log(getCityNameAsync());


// ==========================================
// DAY 30 - STEP 10: USING AWAIT
// ==========================================

async function showCityName(): Promise<void> {
    const city = await getCityNameAsync();

    console.log("City name:", city);
}

showCityName();


// ==========================================
// DAY 30 - STEP 12: ASYNC FUNCTION WITH PARAMETER
// ==========================================

async function getCityNameWithParameter(
    cityName: string
): Promise<string> {
    return cityName;
}

async function displaySelectedCity(
    cityName: string
): Promise<void> {
    const result = await getCityNameWithParameter(cityName);

    console.log("Selected city:", result);
}

displaySelectedCity("Jakarta");
displaySelectedCity("Pontianak");


// ==========================================
// DAY 31 - STEP 3: CREATING PROMISE
// ==========================================

function getCityPromise(): Promise<string> {
    return Promise.resolve("Pontianak");
}

getCityPromise().then((city) => {
    console.log("Promise result:", city);
});


// ==========================================
// DAY 31 - STEP 5: PROMISE CATCH
// ==========================================

function getCityWithError(): Promise<string> {
    return Promise.reject("City not found!");
}

getCityWithError()
    .then((city) => {
        console.log("City:", city);
    })
    .catch((error) => {
        console.log("Error:", error);
    });


// ==========================================
// DAY 31 - STEP 7: THEN AND CATCH TOGETHER
// ==========================================

function searchCityPromise(): Promise<string> {
    return Promise.resolve("Sintang");
}

searchCityPromise()
    .then((city) => {
        console.log("Search successful:", city);
    })
    .catch((error) => {
        console.log("Search failed:", error);
    });


// ==========================================
// DAY 31 - STEP 8: TEST REJECTED PROMISE
// ==========================================

function searchCityWithError(): Promise<string> {
    return Promise.reject("Network error");
}

searchCityWithError()
    .then((city) => {
        console.log("Search successful:", city);
    })
    .catch((error) => {
        console.log("Search failed:", error);
    });


// ==========================================
// DAY 31 - STEP 10: ASYNC AWAIT TRY CATCH
// ==========================================

async function testAsyncError(): Promise<void> {
    try {
        const result = await Promise.reject("Connection failed");

        console.log("Result:", result);
    } catch (error) {
        console.log("Async error:", error);
    }
}

testAsyncError();


// ==========================================
// DAY 31 - STEP 12: ASYNC AWAIT SUCCESS
// ==========================================

function getCityDataDay31(): Promise<string> {
    return Promise.resolve("Pontianak");
}

async function displayCityData(): Promise<void> {
    try {
        const city = await getCityDataDay31();

        console.log("Async city result:", city);
    } catch (error) {
        console.log("Async city error:", error);
    }
}

displayCityData();


// ==========================================
// DAY 32 - FETCH API WITH TYPESCRIPT
// ==========================================

// STEP 1: INTERFACE UNTUK DATA LOKASI
interface Day32Location {
    name: string;
    country: string;
    latitude: number;
    longitude: number;
}

interface Day32Response {
    results?: Day32Location[];
}

// STEP 2: FUNCTION UNTUK MENCARI KOTA
async function searchCityDay32(city: string): Promise<void> {
    const cleanCity = city.trim();

    if (cleanCity === "") {
        console.log("Please enter a city name.");
        return;
    }

    try {
        const url = `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(cleanCity)}&count=1&language=en&format=json`;

        const response = await fetch(url);

        if (!response.ok) {
            throw new Error("Failed to get data from API.");
        }

        const data: Day32Response = await response.json();

        if (!data.results || data.results.length === 0) {
            console.log("City not found:", cleanCity);
            return;
        }

        const location = data.results[0];

        console.log("City found:", location.name);
        console.log("Country:", location.country);
        console.log("Latitude:", location.latitude);
        console.log("Longitude:", location.longitude);

    } catch (error) {
        console.log("Search error:", error);
    }
}

// STEP 3: TEST SEARCH CITY
searchCityDay32("Sintang");
searchCityDay32("Pontianak");
searchCityDay32("Jakarta");