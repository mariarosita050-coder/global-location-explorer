# Global Location Explorer

An interactive web application that allows users to search for cities worldwide and explore their locations on an interactive map.

## Live Demo

[View Global Location Explorer](https://global-location-explorer.vercel.app/)

## Project Overview

Global Location Explorer is a web application that helps users find geographic locations by searching for city names.

The application retrieves location data from the Open-Meteo Geocoding API and displays the results on an interactive map using Leaflet and OpenStreetMap.

Users can also save favorite locations and review their recent searches.

## Features

- **City Search:** Search for cities around the world.
- **Interactive Map:** Display searched locations with map markers.
- **Location Details:** View the country, latitude, and longitude.
- **Recent Searches:** Keep track of recently searched cities.
- **Favorite Locations:** Save frequently visited locations.
- **Remove Favorites:** Remove saved locations from the favorites list.
- **Local Storage:** Preserve recent searches and favorite locations after refreshing the page.
- **Error Handling:** Display helpful messages for empty input and locations that cannot be found.

## Screenshots

### Main Application

![Global Location Explorer Main](screenshots/global-location-explorer-main.png)

### Favorite Locations

![Global Location Explorer Favorites](screenshots/global-location-explorer-favorites.png)

## Technologies Used

- HTML5
- CSS3
- JavaScript (ES6+)
- TypeScript
- Leaflet
- OpenStreetMap
- Open-Meteo Geocoding API
- Vite
- Git and GitHub
- Vercel

## API Integration

This project uses the Open-Meteo Geocoding API to retrieve geographic information based on city names.

The API provides:

- City name
- Country
- Latitude
- Longitude

The application uses these coordinates to display the selected location on the interactive map.

## Installation and Setup

### Prerequisites

- Node.js
- npm
- Git

### Steps

1. Clone this repository:

   ```bash
   git clone https://github.com/mariarosita050-coder/global-location-explorer.git
   ```

2. Navigate to the project folder:

   ```bash
   cd global-location-explorer
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the development server:

   ```bash
   npm run dev
   ```

5. Open the local URL displayed in your terminal.

## Build for Production

To create a production build, run:

```bash
npm run build
```

The production files will be generated in the `dist` folder.

## What I Learned

Through this project, I practiced:

- Building web applications using HTML, CSS, and JavaScript.
- Using TypeScript interfaces and functions.
- Fetching and handling data from an external API.
- Working with asynchronous JavaScript using async/await.
- Integrating interactive maps with Leaflet.
- Managing application data with Local Storage.
- Handling user input and API errors.
- Using Git and GitHub for version control.
- Deploying a web application using Vercel.

## Author

**Maria Rosita**

GitHub: [mariarosita050-coder](https://github.com/mariarosita050-coder)
