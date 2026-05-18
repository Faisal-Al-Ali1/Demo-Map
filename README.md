# 3D Map Demo (Baghdad International Expo)

This project is an interactive 3D map prototype built with React and Three.js tools.

The goal is to recreate a venue-style map (Baghdad International Expo) in 3D, where users can:

- Explore the site from different camera angles.
- Identify halls/buildings by Arabic labels.
- Click buildings to view quick information.
- Understand zones through a visual legend.

## Tech Stack

- React (Vite)
- Three.js
- React Three Fiber (`@react-three/fiber`)
- Drei helpers (`@react-three/drei`)

## Current Features

- Interactive 3D scene rendered in WebGL.
- Custom building layout using tuned positions and sizes.
- Arabic building names displayed as top labels.
- Hover and selection feedback for buildings.
- Details panel for the selected building.
- Extra environment elements:
  - Roads
  - Boundary walls
  - Green zones
  - Restaurant
  - Fountains
  - Parking lots
  - Main entrance gates
- Orbit controls:
  - Drag to rotate
  - Scroll to zoom
  - Pan enabled

## Project Structure

```text
src/
	App.jsx        # Main 3D scene, map data, UI overlays
	main.jsx       # React app entry point
	index.css      # Global styles
	App.css        # App-level styles (if used)
```

## Getting Started

### 1) Install dependencies

```bash
npm install
```

### 2) Start development server

```bash
npm run dev
```

Then open the local URL shown in the terminal (usually `http://localhost:5173`).

### 3) Build for production

```bash
npm run build
```

### 4) Preview production build

```bash
npm run preview
```

## Development Focus

This repository is currently an experiment/prototype focused on map modeling and interaction.

Near-term goals:

- Improve spatial accuracy to match the real 2D reference map.
- Add search/filter by hall name or category.
- Add routing/navigation between key locations.
- Improve mobile interaction and performance.
- Connect building metadata from an external data source.

## Notes

- This is an actively evolving demo.
- Building coordinates, colors, and categories are subject to refinement as the map gets more accurate.
