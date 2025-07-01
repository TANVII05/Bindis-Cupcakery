import React, { useState, useEffect } from 'react';
import { Routes, Route } from 'react-router-dom';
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
          {/* <Cursor /> */}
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