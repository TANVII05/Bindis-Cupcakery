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

// // --- Cake Loader Component ---
// const CakeLoader = () => (
//   <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-70">
//     <div className="cake-loader">
//       <svg width="80" height="80" viewBox="0 0 80 80">
//         {/* Cake base */}
//         <ellipse cx="40" cy="60" rx="28" ry="10" fill="#fbbf24" />
//         {/* Cake body */}
//         <rect x="12" y="30" width="56" height="30" rx="14" fill="#f9e7ef" />
//         {/* Cake icing */}
//         <path
//           d="M12 40 Q20 35 28 40 Q36 45 44 40 Q52 35 68 40 L68 60 Q68 70 40 70 Q12 70 12 60 Z"
//           fill="#f472b6"
//         />
//         {/* Candle */}
//         <rect x="37" y="18" width="6" height="16" rx="3" fill="#a7c1a8">
//           <animate
//             attributeName="y"
//             values="18;15;18"
//             dur="1s"
//             repeatCount="indefinite"
//           />
//         </rect>
//          {/* Flame */}
//         <ellipse cx="40" cy="15" rx="2" ry="4" fill="#fbbf24">
//           <animate
//             attributeName="cy"
//             values="15;12;15"
//             dur="1s"
//             repeatCount="indefinite"
//           />
//           <animate
//             attributeName="opacity"
//             values="1;0.7;1"
//             dur="1s"
//             repeatCount="indefinite"
//           />
//         </ellipse>
//       </svg>
//       <div className="cake-loader-text"></div>
//       <style>{`
//         .cake-loader svg {
//           display: block;
//           margin: 0 auto;
//         }
//         .cake-loader-text {
//           text-align: center;
//           margin-top: 12px;
//           font-weight: bold;
//           color: #8E8DBE;
//           letter-spacing: 0.05em;
//           font-family: 'Poppins', sans-serif;
//           font-size: 1.1rem;
//           animation: cake-text-fade 1.2s infinite alternate;
//         }
//         @keyframes cake-text-fade {
//           0% { opacity: 1; }
//           100% { opacity: 0.6; }
//         }
//       `}</style>
//     </div>
//   </div>
// );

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
//               <CakeLoader />
//             </>
//           ) : loading ? (
//             <CakeLoader />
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

// // --- Donut Loader Component ---
// const DonutLoader = () => (
//   <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-70">
//     <div className="donut-loader flex flex-col items-center">
//       <svg width="80" height="80" viewBox="0 0 80 80">
//         {/* Donut base */}
//         <circle
//           cx="40"
//           cy="40"
//           r="28"
//           fill="#f9e7ef"
//           stroke="#fbbf24"
//           strokeWidth="6"
//         />
//         {/* Donut icing */}
//         <path
//           d="M12,40
//             a28,28 0 1,1 56,0
//             q-2,6 -8,2
//             q-4,-3 -8,2
//             q-4,5 -8,0
//             q-4,-5 -8,0
//             q-6,4 -8,-2
//             z"
//           fill="#f472b6"
//         />
//         {/* Sprinkles */}
//         <circle cx="30" cy="28" r="2" fill="#8E8DBE">
//           <animate attributeName="cy" values="28;24;28" dur="1.2s" repeatCount="indefinite" />
//         </circle>
//         <circle cx="50" cy="25" r="2" fill="#a7c1a8">
//           <animate attributeName="cy" values="25;21;25" dur="1.1s" repeatCount="indefinite" />
//         </circle>
//         <circle cx="60" cy="38" r="2" fill="#fbbf24">
//           <animate attributeName="cy" values="38;34;38" dur="1.3s" repeatCount="indefinite" />
//         </circle>
//         <circle cx="40" cy="55" r="2" fill="#8E8DBE">
//           <animate attributeName="cy" values="55;59;55" dur="1.2s" repeatCount="indefinite" />
//         </circle>
//         {/* Animated donut spin */}
//         <g>
//           <circle
//             cx="40"
//             cy="40"
//             r="28"
//             fill="none"
//             stroke="#a7c1a8"
//             strokeWidth="6"
//             strokeDasharray="44 120"
//             strokeLinecap="round"
//           >
//             <animateTransform
//               attributeName="transform"
//               type="rotate"
//               from="0 40 40"
//               to="360 40 40"
//               dur="1.2s"
//               repeatCount="indefinite"
//             />
//           </circle>
//         </g>
//       </svg>
//       <div className="donut-loader-text">Loading...</div>
//       <style>{`
//         .donut-loader-text {
//           text-align: center;
//           margin-top: 12px;
//           font-weight: bold;
//           color: #8E8DBE;
//           letter-spacing: 0.05em;
//           font-family: 'Poppins', sans-serif;
//           font-size: 1.1rem;
//           animation: donut-text-fade 1.2s infinite alternate;
//         }
//         @keyframes donut-text-fade {
//           0% { opacity: 1; }
//           100% { opacity: 0.6; }
//         }
//       `}</style>
//     </div>
//   </div>
// );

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
//               <DonutLoader />
//             </>
//           ) : loading ? (
//             <DonutLoader />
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
import Jar from './components/jar';
import { StoreProvider } from './components/context/StoreContext';

// --- Improved Donut Loader Component ---
const DonutLoader = () => (
  <div className="fixed inset-0 z-50 flex items-center justify-center bg-white bg-opacity-70">
    <div className="donut-loader flex flex-col items-center">
      <svg width="100" height="100" viewBox="0 0 100 100">
        {/* Donut base (dough) */}
        <circle
          cx="50"
          cy="50"
          r="38"
          fill="#f5d6b4"
          stroke="#e2b07a"
          strokeWidth="6"
        />
        {/* Donut icing (chocolate) */}
        <path
          d="M15,50
            a35,35 0 1,1 70,0
            q-3,8 -12,3
            q-7,-4 -12,3
            q-5,7 -12,0
            q-7,-7 -12,0
            q-9,5 -12,-3
            z"
          fill="#7B3F00"
        />
        {/* Icing shine */}
        <ellipse cx="60" cy="38" rx="12" ry="4" fill="#a67c52" opacity="0.25" />
        {/* Sprinkles */}
        <rect x="35" y="28" width="3" height="8" rx="1.5" fill="#fbbf24" transform="rotate(-20 36.5 32)" />
        <rect x="60" y="25" width="3" height="8" rx="1.5" fill="#f472b6" transform="rotate(15 61.5 29)" />
        <rect x="70" y="40" width="3" height="8" rx="1.5" fill="#8E8DBE" transform="rotate(30 71.5 44)" />
        <rect x="45" y="22" width="3" height="8" rx="1.5" fill="#a7c1a8" transform="rotate(-10 46.5 26)" />
        <rect x="55" y="60" width="3" height="8" rx="1.5" fill="#fbbf24" transform="rotate(40 56.5 64)" />
        <rect x="30" y="60" width="3" height="8" rx="1.5" fill="#f472b6" transform="rotate(-30 31.5 64)" />
        {/* Animated donut spin */}
        <g>
          <circle
            cx="50"
            cy="50"
            r="38"
            fill="none"
            stroke="#a7c1a8"
            strokeWidth="6"
            strokeDasharray="60 180"
            strokeLinecap="round"
          >
            <animateTransform
              attributeName="transform"
              type="rotate"
              from="0 50 50"
              to="360 50 50"
              dur="1.1s"
              repeatCount="indefinite"
            />
          </circle>
        </g>
        {/* Donut hole */}
        <circle cx="50" cy="50" r="15" fill="#fff" />
      </svg>
      <div className="donut-loader-text">Loading...</div>
      <style>{`
        .donut-loader-text {
          text-align: center;
          margin-top: 12px;
          font-weight: bold;
          color: #7B3F00;
          letter-spacing: 0.05em;
          font-family: 'Poppins', sans-serif;
          font-size: 1.1rem;
          animation: donut-text-fade 1.2s infinite alternate;
        }
        @keyframes donut-text-fade {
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
              <DonutLoader />
            </>
          ) : loading ? (
            <DonutLoader />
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