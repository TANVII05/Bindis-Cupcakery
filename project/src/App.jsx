// import React from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Navbar from './componentsz/Navbar';
// import Home from './componentsz/Home';
// // import WorldMap from './components/worldmap';
// import Cursor from "./componentsz/Cursor";
// import Menu from './components/Menu';
// import About from './components/About';
// import Banner from './componentsz/banner';
// // import Loader from './components/loader'
// import Contact from './componentsz/Contact';
// import Footer from './componentsz/Footer';
// import {useState, useEffect } from 'react';

// function App() {
//   const [showBanner, setShowBanner] = useState(true);

//   useEffect(() => {
//     // Simulating a delay for app loading
//     setTimeout(() => {
//       setLoading(false);
//     }, 2000);
//   }, []);

//   return (
//     <div className="min-h-screen bg-white">
//         <div className="relative">
//           <Cursor />
//           {showBanner && <Banner onClose={() => setShowBanner(false)} />} {/* Show banner on website load */}
//           <Navbar />

//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/menu" element={<Menu />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//           </Routes>

//           <Footer />
//         </div>
//       )
//     </div>
//   );
// }

// export default App;

// import React, { useState, useEffect } from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Navbar from './componentsz/Navbar';
// import Home from './componentsz/Home';
// // import WorldMap from './components/worldmap';
// import Cursor from "./componentsz/Cursor";
// import Menu from './components/Menu';
// import About from './components/About';
// import Banner from './componentsz/banner';
// // import Loader from './components/loader'
// import Contact from './componentsz/Contact';
// import Footer from './componentsz/Footer';
// import ItemList from './components/ItemList';
// import Cart from './components/Cart';
// import { StoreProvider } from './context/StoreContext';

// function App() {
//   const [showBanner, setShowBanner] = useState(true);

//   useEffect(() => {
//     // Simulating a delay for app loading
//     setTimeout(() => {
//       setShowBanner(false);
//     }, 2000);
//   }, []);

//   return (
//     <StoreProvider>
//       <div className="min-h-screen bg-white">
//         <div className="relative">
//           <Cursor />
//           {showBanner && <Banner onClose={() => setShowBanner(false)} />} {/* Show banner on website load */}
//           <Navbar />

//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/menu" element={<Menu />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/items" element={<ItemList />} />
//             <Route path="/cart" element={<Cart />} />
//           </Routes>

//           <Footer />
//         </div>
//       </div>
//     </StoreProvider>
//   );
// }

// export default App;


// import React, { useState, useEffect } from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Navbar from './componentsz/Navbar';
// import Home from './componentsz/Home';
// import Cursor from "./componentsz/Cursor";
// import Menu from './components/Menu';
// import About from './components/About';
// import Banner from './componentsz/banner';
// import Contact from './componentsz/Contact';
// import Footer from './componentsz/Footer';
// import Cart from './components/Cart';
// import { StoreProvider } from './context/StoreContext';

// function App() {
//   const [showBanner, setShowBanner] = useState(true);

//   useEffect(() => {
//     // Simulating a delay for app loading
//     setTimeout(() => {
//       setShowBanner(false);
//     }, 2000);
//   }, []);

//   return (
//     <StoreProvider>
//       <div className="min-h-screen bg-white">
//         <div className="relative">
//           <Cursor />
//           {showBanner && <Banner onClose={() => setShowBanner(false)} />} {/* Show banner on website load */}
//           <Navbar />

//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/menu" element={<Menu />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/cart" element={<Cart />} />
//           </Routes>

//           <Footer />
//         </div>
//       </div>
//     </StoreProvider>
//   );
// }

// export default App;


// import React, { useState, useEffect } from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Navbar from './componentsz/Navbar';
// import Home from './componentsz/Home';
// import Cursor from "./componentsz/cursor";
// import Menu from './components/Menu';
// import About from './components/About';
// import Banner from './componentsz/banner';
// import Contact from './componentsz/Contact';
// import Footer from './componentsz/Footer';
// import Cart from './components/Cart';
// import Checkout from './components/Checkout';
// import { StoreProvider } from './context/StoreContext';

// function App() {
//   const [showBanner, setShowBanner] = useState(true);

//   useEffect(() => {
//     // Simulating a delay for app loading
//     setTimeout(() => {
//       setShowBanner(false);
//     }, 2000);
//   }, []);

//   return (
//     <StoreProvider>
//       <div className="min-h-screen bg-white">
//         <div className="relative">
//           <Cursor />
//           {showBanner && <Banner onClose={() => setShowBanner(false)} />} {/* Show banner on website load */}
//           <Navbar />

//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/menu" element={<Menu />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/cart" element={<Cart />} />
//             <Route path="/checkout" element={<Checkout />} />
//           </Routes>

//           <Footer />
//         </div>
//       </div>
//     </StoreProvider>
//   );
// }

// export default App;


import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './componentsz/Navbar';
import Home from './componentsz/Home';
import Cursor from "./componentsz/cursor";
import Menu from './components/Menu';
import About from './components/About';
import Banner from './componentsz/banner';
import Contact from './componentsz/Contact';
import Footer from './componentsz/Footer';
import Cart from './components/Cart';
import Checkout from './components/Checkout';
import Jar from './components/jar'; // Import the Jar component
import Jar from './components/jar'; // Import the Jar component
import { StoreProvider } from './context/StoreContext';

function App() {
  const [showBanner, setShowBanner] = useState(true);

  useEffect(() => {
    // Simulating a delay for app loading
    setTimeout(() => {
      setShowBanner(false);
    }, 2000);
  }, []);

  return (
    <StoreProvider>
      <div className="min-h-screen bg-white">
        <div className="relative">
          <Cursor />
          {showBanner && <Banner onClose={() => setShowBanner(false)} />} {/* Show banner on website load */}
          <Navbar />

          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/menu" element={<Menu />} />
            <Route path="/about" element={<About />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="/cart" element={<Cart />} />
            <Route path="/checkout" element={<Checkout />} />
            <Route path="/jar" element={<Jar />} /> {/* Add the Jar route */}
          </Routes>

          <Footer />
        </div>
      </div>
    </StoreProvider>
  );
}

export default App;