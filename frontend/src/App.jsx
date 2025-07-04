// import React, { useState, useEffect } from 'react';
// import { Routes, Route } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Home from './components/HomePage/Home';
// // import Cursor from "./componentsz/cursor";
// import Menu from './components/Menu/Menu';
// import About from './components/AboutUs/About';
// import Banner from './components/HomePage/Banner';
// import Contact from './components/ContactUs/Contact';
// import Footer from './components/Footer';
// import Cart from './components/Cart/Cart';
// import Checkout from './components/Cart/Checkout';
// import Jar from './components/jar'; // Import the Jar component
// import { StoreProvider } from './components/context/StoreContext';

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
//           {/* <Cursor /> */}
//           {showBanner && <Banner onClose={() => setShowBanner(false)} />} {/* Show banner on website load */}
//           <Navbar />

//           <Routes>
//             <Route path="/" element={<Home />} />
//             <Route path="/menu" element={<Menu />} />
//             <Route path="/about" element={<About />} />
//             <Route path="/contact" element={<Contact />} />
//             <Route path="/cart" element={<Cart />} />
//             <Route path="/checkout" element={<Checkout />} />
//             <Route path="/jar" element={<Jar />} /> {/* Add the Jar route */}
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
// import Navbar from './components/Navbar';
// import Home from './components/HomePage/Home';
// // import Cursor from "./componentsz/cursor";
// import Menu from './components/Menu/Menu';
// import About from './components/AboutUs/About';
// import Banner from './components/HomePage/Banner';
// import Contact from './components/ContactUs/Contact';
// import Footer from './components/Footer';
// import Cart from './components/Cart/Cart';
// import Checkout from './components/Cart/Checkout';
// import Jar from './components/jar'; // Import the Jar component
// import { StoreProvider } from './components/context/StoreContext';
// import Loader from './components/Loader';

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
//           {/* <Cursor /> */}
//           {showBanner ? (
//             <>
//               <Banner onClose={() => setShowBanner(false)} />
//               <Loader />
//             </>
//           ) : (
//             <>
//               <Navbar />
//               <Routes>
//                 <Route path="/" element={<Home />} />
//                 <Route path="/menu" element={<Menu />} />
//                 <Route path="/about" element={<About />} />
//                 <Route path="/contact" element={<Contact />} />
//                 <Route path="/cart" element={<Cart />} />
//                 <Route path="/checkout" element={<Checkout />} />
//                 <Route path="/jar" element={<Jar />} /> {/* Add the Jar route */}
//               </Routes>
//               <Footer />
//             </>
//           )}
//         </div>
//       </div>
//     </StoreProvider>
//   );
// } 
// export default App;

// import React, { useState, useEffect } from 'react';
// import { Routes, Route, useLocation } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Home from './components/HomePage/Home';
// // import Cursor from "./componentsz/cursor";
// import Menu from './components/Menu/Menu';
// import About from './components/AboutUs/About';
// import Banner from './components/HomePage/Banner';
// import Contact from './components/ContactUs/Contact';
// import Footer from './components/Footer';
// import Cart from './components/Cart/Cart';
// import Checkout from './components/Cart/Checkout';
// import Jar from './components/jar'; // Import the Jar component
// import { StoreProvider } from './components/context/StoreContext';
// import Loader from './components/Loader';

// function App() {
//   const [showBanner, setShowBanner] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const location = useLocation();

//   // Banner on initial load
//   useEffect(() => {
//     setTimeout(() => {
//       setShowBanner(false);
//     }, 2000);
//   }, []);

//   // Loader on every route change (except initial banner)
//   useEffect(() => {
//     if (!showBanner) {
//       setLoading(true);
//       const timer = setTimeout(() => setLoading(false), 1000); // 1s loader
//       return () => clearTimeout(timer);
//     }
//   }, [location, showBanner]);

//   return (
//     <StoreProvider>
//       <div className="min-h-screen bg-white">
//         <div className="relative">
//           {/* <Cursor /> */}
//           {showBanner ? (
//             <>
//               <Banner onClose={() => setShowBanner(false)} />
//               <Loader />
//             </>
//           ) : loading ? (
//             <Loader />
//           ) : (
//             <>
//               <Navbar />
//               <Routes>
//                 <Route path="/" element={<Home />} />
//                 <Route path="/menu" element={<Menu />} />
//                 <Route path="/about" element={<About />} />
//                 <Route path="/contact" element={<Contact />} />
//                 <Route path="/cart" element={<Cart />} />
//                 <Route path="/checkout" element={<Checkout />} />
//                 <Route path="/jar" element={<Jar />} />
//               </Routes>
//               <Footer />
//             </>
//           )}
//         </div>
//       </div>
//     </StoreProvider>
//   );
// }

// export default App;

// import React, { useState, useEffect } from 'react';
// import { Routes, Route, useLocation } from 'react-router-dom';
// import Navbar from './components/Navbar';
// import Home from './components/HomePage/Home';
// // import Cursor from "./componentsz/cursor";
// import Menu from './components/Menu/Menu';
// import About from './components/AboutUs/About';
// import Banner from './components/HomePage/Banner';
// import Contact from './components/ContactUs/Contact';
// import Footer from './components/Footer';
// import Cart from './components/Cart/Cart';
// import Checkout from './components/Cart/Checkout';
// import Jar from './components/jar'; // Import the Jar component
// import { StoreProvider } from './components/context/StoreContext';
// import Loader from './components/Loader';

// function App() {
//   const [showBanner, setShowBanner] = useState(true);
//   const [loading, setLoading] = useState(false);
//   const location = useLocation();

//   // Show banner on initial load
//   useEffect(() => {
//     setTimeout(() => {
//       setShowBanner(false);
//     }, 2000);
//   }, []);

//   // Show loader on every route change (except initial banner)
//   useEffect(() => {
//     if (!showBanner) {
//       setLoading(true);
//       const timer = setTimeout(() => setLoading(false), 1000); // 1s loader
//       return () => clearTimeout(timer);
//     }
//   }, [location, showBanner]);

//   return (
//     <StoreProvider>
//       <div className="min-h-screen bg-white">
//         <div className="relative">
//           {/* <Cursor /> */}
//           {showBanner ? (
//             <>
//               <Banner onClose={() => setShowBanner(false)} />
//               <Loader />
//             </>
//           ) : loading ? (
//             <Loader />
//           ) : (
//             <>
//               <Navbar />
//               <Routes>
//                 <Route path="/" element={<Home />} />
//                 <Route path="/menu" element={<Menu />} />
//                 <Route path="/about" element={<About />} />
//                 <Route path="/contact" element={<Contact />} />
//                 <Route path="/cart" element={<Cart />} />
//                 <Route path="/checkout" element={<Checkout />} />
//                 <Route path="/jar" element={<Jar />} />
//               </Routes>
//               <Footer />
//             </>
//           )}
//         </div>
//       </div>
//     </StoreProvider>
//   );
// }

// export default App;

import React, { useState, useEffect } from 'react';
import { Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './components/HomePage/Home';
// import Cursor from "./componentsz/cursor";
import Menu from './components/Menu/Menu';
import About from './components/AboutUs/About';
import Banner from './components/HomePage/Banner';
import Contact from './components/ContactUs/Contact';
import Footer from './components/Footer';
import Cart from './components/Cart/Cart';
import Checkout from './components/Cart/Checkout';
import Jar from './components/jar'; // Import the Jar component
import { StoreProvider } from './components/context/StoreContext';

// --- Cake Loader Component ---
const CakeLoader = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-70">
    <div className="cake-loader">
      <svg width="80" height="80" viewBox="0 0 80 80">
        {/* Cake base */}
        <ellipse cx="40" cy="60" rx="28" ry="10" fill="#fbbf24" />
        {/* Cake body */}
        <rect x="12" y="30" width="56" height="30" rx="14" fill="#f9e7ef" />
        {/* Cake icing */}
        <path
          d="M12 40 Q20 35 28 40 Q36 45 44 40 Q52 35 68 40 L68 60 Q68 70 40 70 Q12 70 12 60 Z"
          fill="#f472b6"
        />
        {/* Candle */}
        <rect x="37" y="18" width="6" height="16" rx="3" fill="#a7c1a8">
          <animate
            attributeName="y"
            values="18;15;18"
            dur="1s"
            repeatCount="indefinite"
          />
        </rect>
         {/* Flame */}
        <ellipse cx="40" cy="15" rx="2" ry="4" fill="#fbbf24">
          <animate
            attributeName="cy"
            values="15;12;15"
            dur="1s"
            repeatCount="indefinite"
          />
          <animate
            attributeName="opacity"
            values="1;0.7;1"
            dur="1s"
            repeatCount="indefinite"
          />
        </ellipse>
      </svg>
      <div className="cake-loader-text"></div>
      <style>{`
        .cake-loader svg {
          display: block;
          margin: 0 auto;
        }
        .cake-loader-text {
          text-align: center;
          margin-top: 12px;
          font-weight: bold;
          color: #8E8DBE;
          letter-spacing: 0.05em;
          font-family: 'Poppins', sans-serif;
          font-size: 1.1rem;
          animation: cake-text-fade 1.2s infinite alternate;
        }
        @keyframes cake-text-fade {
          0% { opacity: 1; }
          100% { opacity: 0.6; }
        }
      `}</style>
    </div>
  </div>
);

function App() {
  const [showBanner, setShowBanner] = useState(true);
  const [loading, setLoading] = useState(false);
  const location = useLocation();

  // Show banner on initial load
  useEffect(() => {
    setTimeout(() => {
      setShowBanner(false);
    }, 2000);
  }, []);

  // Show loader on every route change (except initial banner)
  useEffect(() => {
    if (!showBanner) {
      setLoading(true);
      const timer = setTimeout(() => setLoading(false), 1000); // 1s loader
      return () => clearTimeout(timer);
    }
  }, [location, showBanner]);

  return (
    <StoreProvider>
      <div className="min-h-screen bg-white">
        <div className="relative">
          {/* <Cursor /> */}
          {showBanner ? (
            <>
              <Banner onClose={() => setShowBanner(false)} />
              <CakeLoader />
            </>
          ) : loading ? (
            <CakeLoader />
          ) : (
            <>
              <Navbar />
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/menu" element={<Menu />} />
                <Route path="/about" element={<About />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/cart" element={<Cart />} />
                <Route path="/checkout" element={<Checkout />} />
                <Route path="/jar" element={<Jar />} />
              </Routes>
              <Footer />
            </>
          )}
        </div>
      </div>
    </StoreProvider>
  );
}

export default App;