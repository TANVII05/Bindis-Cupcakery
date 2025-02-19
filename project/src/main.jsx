import React, { useState, useEffect } from 'react';
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
// import InfiniteMovingCards from './componentsz/infinitemovingcards copy.js'
// import WorldMap from './components/worldmap.jsx'
import './index.css'
// import Cursor from "./componentsz/cursor.js";
// import Loader from './components/loader.jsx';
// import Banner from './componentsz/banner.js';
import { BrowserRouter } from 'react-router-dom'


// Sample data for the moving cards
// const cardItems = [
//   {
//     type: 'video',
//     url: 'public/images and videos/3992584-uhd_4096_2160_25fps.mp4',
//     title: 'Cakes',
//     description: 'Delight in Every Bite - Fresh, Delicious, and Made with Love! ',
//     id: 'Cakes'
//   },
//   {
//     type: 'video',
//     url: 'public/images and videos/5515577-hd_1080_1920_25fps.mp4',
//     title: 'Cupcakes',
//     description: 'Little Treats, Big Smiles - Sweeten Your Day with Cupcakes!',
//     id: 'Cupcakes'
//   },
//   {
//     type: 'video',
//     url: 'public/images and videos/8901122-hd_1080_1920_25fps.mp4',
//     title: 'Cake Pops',
//     description: 'weet Bites of Happiness - Cake Pops Made to Delight!',
//     id: 'Cake Pops'
//   },
//   {
//     type: 'video',
//     url: 'public/images and videos/4109580-hd_1920_1080_25fps.mp4',
//     title: 'Donuts',
//     description: 'Donut Worry, Be Happy! 🍩 Fresh, Sweet, and Irresistible!',
//     id: 'Donuts'
//   },
//   {
//     type: 'video',
//     url: 'public/images and videos/13156215-uhd_2160_3840_24fps.mp4',
//     title: 'Cookies',
//     description: 'Freshly Baked, Perfectly Sweet - One Bite of Happiness! 🍪',
//     id: 'Cookies'
//   }
// ];

// Add utility function for className merging
const cn = (...classes) => {
  return classes.filter(Boolean).join(' ');
};

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </React.StrictMode>,
)