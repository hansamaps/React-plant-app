// src/main.tsx
import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './index.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import type { Plant } from './types';

const plants: Plant[] = [
  {
    id: 1,
    name: 'Snake Plant',
    scientific: 'Sansevieria trifasciata',
    difficulty: 'Easy',
    light: 'Low',
    water: 'Low',
    rarity: 'Common',
    description: 'Tolerant plant that thrives on neglect. Great for beginners.'
  },
  {
    id: 2,
    name: 'Fiddle Leaf Fig',
    scientific: 'Ficus lyrata',
    difficulty: 'Medium',
    light: 'Bright',
    water: 'Moderate',
    rarity: 'Uncommon',
    description: 'Large-leaved decorative plant; prefers bright, indirect light.'
  },
  {
    id: 3,
    name: 'Staghorn Fern',
    scientific: 'Platycerium spp.',
    difficulty: 'Hard',
    light: 'Medium',
    water: 'Frequent',
    rarity: 'Rare',
    description: 'An epiphytic fern with unique fronds; needs humidity and attention.'
  }
];

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Root element not found. Make sure index.html has a div with id='root'.");
}

createRoot(rootElement).render(
  <React.StrictMode>
    <App plants={plants} />
  </React.StrictMode>
);
