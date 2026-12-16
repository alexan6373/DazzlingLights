# Dazzling Lights

Explore holiday light displays and attractions around Vancouver, BC, on an interactive Google map. The site uses React, React Router, Vite, and `@vis.gl/react-google-maps`.

## Run locally

Install [Git](https://git-scm.com/downloads) and [Node.js](https://nodejs.org/) with npm. Node.js 22 or a newer LTS release is recommended.

### 1. Clone the repository

```sh
git clone https://github.com/alexan6373/DazzlingLights.git
cd DazzlingLights
```

Already cloned the repository? Open a terminal in the folder containing `package.json` and continue with step 2.

### 2. Install dependencies

```sh
npm ci
```

This installs all libraries and development tools at the versions recorded in `package-lock.json`. You don't need to install React, Vite, or the Maps library separately.

### 3. Configure Google Maps

Get a [Google Maps JavaScript API key](https://developers.google.com/maps/documentation/javascript/get-api-key). For a standard Google Cloud key, enable billing and the Maps JavaScript API in your project.

Create a file named `.env.local` beside `package.json`. Copy these two lines into it and replace `your_api_key_here` with your key.

```dotenv
VITE_MAPS_API=your_api_key_here
VITE_MAP_ID=DEMO_MAP_ID
```

Google provides `DEMO_MAP_ID` for [testing advanced markers](https://developers.google.com/maps/documentation/javascript/advanced-markers/start). Use your own map ID for production.

Git ignores `.env.local`, but browsers can see values Vite exposes through `VITE_` variables. Restrict your browser key to the Maps JavaScript API and allow your local website address, such as `http://localhost:5173/*`.

### 4. Start the website

```sh
npm run dev
```

Open the **Local** URL printed by Vite, usually [http://localhost:5173](http://localhost:5173). You should see a Vancouver map with location pins. Keep the terminal running while you work. Press **Ctrl+C** to stop the server.

If the map fails to load, check the browser console for a Maps error. Verify that the allowed website address matches the port Vite selected. Restart the server after changing `.env.local`.

## Preview a production build

```sh
npm run build
npm run preview
```

The first command creates `dist/`. The second serves that build locally. Open the URL printed in the terminal.
