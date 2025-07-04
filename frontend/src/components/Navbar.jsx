// import React, { useState } from "react";
// import { Link, useLocation } from "react-router-dom";
// import {
//   Bars3Icon,
//   XMarkIcon,
//   ShoppingCartIcon,
//   MagnifyingGlassIcon,
// } from "@heroicons/react/24/outline";

// const logo = "/images and videos/logo.jpg";
// const wishlistIcon = "/images and videos/cookie.png"; // Wishlist icon path

// function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
//   const [isSignUpPopupOpen, setIsSignUpPopupOpen] = useState(false);
//   const [showSearch, setShowSearch] = useState(false);
//   const location = useLocation(); // Get current path

//   const openLogin = () => {
//     setIsLoginPopupOpen(true);
//     setIsSignUpPopupOpen(false);
//   };

//   const openSignUp = () => {
//     setIsSignUpPopupOpen(true);
//     setIsLoginPopupOpen(false);
//   };

//   const toggleSearch = () => {
//     setShowSearch(!showSearch);
//   };

//   const toggleMenu = () => {
//     setIsOpen(!isOpen);
//   };

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
          
//           {/* 🔹 Logo redirects to Home Page */}
//           <div className="flex items-center">
//             <Link to="/">
//               <img src={logo} alt="Bindi's Cupcakery" className="h-12 cursor-pointer" />
//             </Link>
//           </div>

//           {/* 🔹 Centered Navigation Links */}
//           <div className="hidden md:flex flex-grow justify-center space-x-8">
//             {["Home", "Menu", "About Us", "Contact Us"].map((item, index) => {
//               const path = item.toLowerCase().replace(" ", "");
//               return (
//                 <Link
//                   key={index}
//                   to={`/${path === "home" ? "" : path === "aboutus" ? "about" : path === "contactus" ? "contact" : path}`}
//                   className={`text-tertiary hover:text-primary transition-colors ${
//                     location.pathname === `/${path === "aboutus" ? "about" : path === "contactus" ? "contact" : path}` || (path === "home" && location.pathname === "/") 
//                       ? "border-b-2 border-primary pb-1"
//                       : ""
//                   }`}
//                 >
//                   {item}
//                 </Link>
//               );
//             })}
//           </div>

//           {/* 🔹 Right Section (Search Bar, Cart, Wishlist, Sign-In) */}
//           <div className="hidden md:flex items-center space-x-4">
//             {/* Search Bar */}
//             <div className="flex items-center">
//               {showSearch ? (
//                 <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
//                   <input
//                     type="text"
//                     placeholder="Search..."
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     className="pl-4 py-2 w-48 focus:outline-none focus:ring-0"
//                   />
//                   <button onClick={toggleSearch} className="text-tertiary hover:text-primary p-2">
//                     <MagnifyingGlassIcon className="h-5 w-5" />
//                   </button>
//                 </div>
//               ) : (
//                 <button onClick={toggleSearch} className="text-tertiary hover:text-primary p-2">
//                   <MagnifyingGlassIcon className="h-5 w-5" />
//                 </button>
//               )}
//             </div>

//             {/* Cart Button */}
//             <button className="text-tertiary hover:text-primary transition-colors">
//               <ShoppingCartIcon className="h-6 w-6" />
//             </button>

//             {/* Wishlist Image */}
//             <button className="hover:opacity-80 transition-opacity">
//               <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
//             </button>

//             {/* Sign In Button */}
//             <button
//               onClick={openLogin}
//               className="border border-tertiary rounded-full px-4 py-1 text-sm text-tertiary hover:text-primary transition-colors"
//             >
//               Sign In
//             </button>
//           </div>

//           {/* 🔹 Mobile Menu Button */}
//           <div className="md:hidden flex items-center">
//             <button onClick={toggleMenu} className="text-tertiary hover:text-primary">
//               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* 🔹 Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden">
//           <div className="px-4 pt-2 pb-3 space-y-2">
//             {["Home", "Menu", "About Us", "Contact Us"].map((item, index) => {
//               const path = item.toLowerCase().replace(" ", "");
//               return (
//                 <Link
//                   key={index}
//                   to={`/${path === "home" ? "" : path === "aboutus" ? "about" : path === "contactus" ? "contact" : path}`}
//                   className={`block text-tertiary hover:text-primary ${
//                     location.pathname === `/${path === "aboutus" ? "about" : path === "contactus" ? "contact" : path}` || (path === "home" && location.pathname === "/") 
//                       ? "border-b-2 border-primary pb-1"
//                       : ""
//                   }`}
//                   onClick={toggleMenu}
//                 >
//                   {item}
//                 </Link>
//               );
//             })}

//             {/* Mobile Search */}
//             <div className="relative w-full">
//               {showSearch ? (
//                 <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
//                   <input
//                     type="text"
//                     placeholder="Search..."
//                     value={searchQuery}
//                     onChange={(e) => setSearchQuery(e.target.value)}
//                     className="pl-4 py-2 flex-1 focus:outline-none focus:ring-0"
//                   />
//                   <button onClick={toggleSearch} className="text-tertiary hover:text-primary p-2">
//                     <MagnifyingGlassIcon className="h-5 w-5" />
//                   </button>
//                 </div>
//               ) : (
//                 <button onClick={toggleSearch} className="text-tertiary hover:text-primary flex items-center py-2">
//                   <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
//                   Search
//                 </button>
//               )}
//             </div>

//             {/* Mobile Cart Button */}
//             <button className="flex items-center justify-center w-full py-2 text-tertiary hover:text-primary">
//               <ShoppingCartIcon className="h-6 w-6" />
//             </button>

//             {/* Mobile Wishlist Button */}
//             <button className="flex items-center justify-center w-full py-2 hover:opacity-80 transition-opacity">
//               <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
//             </button>

//             {/* Mobile Sign In Button */}
//             <button onClick={openLogin} className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full text-sm">
//               Sign In
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Login & Sign Up Popups */}
//       {isLoginPopupOpen && <LoginPopup onClose={() => setIsLoginPopupOpen(false)} openSignUp={openSignUp} />}
//       {isSignUpPopupOpen && <SignUpPopup onClose={() => setIsSignUpPopupOpen(false)} openLogin={openLogin} />}
//     </nav>
//   );
// }

// export default Navbar;

import React, { useState } from "react";
import { Link, useLocation } from "react-router-dom";
import {
  Bars3Icon,
  XMarkIcon,
  ShoppingCartIcon,
  MagnifyingGlassIcon,
} from "@heroicons/react/24/outline";

const logo = "/images and videos/logo.jpg";
const wishlistIcon = "/images and videos/cookie.png"; // Wishlist icon path

function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
  const [isSignUpPopupOpen, setIsSignUpPopupOpen] = useState(false);
  const [showSearch, setShowSearch] = useState(false);
  const location = useLocation(); // Get current path

  const openLogin = () => {
    setIsLoginPopupOpen(true);
    setIsSignUpPopupOpen(false);
  };

  const openSignUp = () => {
    setIsSignUpPopupOpen(true);
    setIsLoginPopupOpen(false);
  };

  const toggleSearch = () => {
    setShowSearch(!showSearch);
  };

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          
          {/* 🔹 Logo redirects to Home Page */}
          <div className="flex items-center">
            <Link to="/">
              <img src={logo} alt="Bindi's Cupcakery" className="h-12 cursor-pointer" />
            </Link>
          </div>

          {/* 🔹 Centered Navigation Links */}
          <div className="hidden md:flex flex-grow justify-center space-x-8">
            {["Home", "About Us", "Menu", "Contact Us"].map((item, index) => {
              const path = item.toLowerCase().replace(/\s/g, "");
              return (
                <Link
                  key={index}
                  to={`/${path === "home" ? "" : path === "aboutus" ? "about" : path === "contactus" ? "contact" : path}`}
                  className={`text-tertiary hover:text-primary transition-colors ${
                    location.pathname === `/${path === "aboutus" ? "about" : path === "contactus" ? "contact" : path}` || (path === "home" && location.pathname === "/") 
                      ? "border-b-2 border-primary pb-1"
                      : ""
                  }`}
                >
                  {item}
                </Link>
              );
            })}
          </div>

          {/* 🔹 Right Section (Search Bar, Cart, Wishlist, Sign-In) */}
          <div className="hidden md:flex items-center space-x-4">
            {/* Search Bar */}
            <div className="flex items-center">
              {showSearch ? (
                <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-4 py-2 w-48 focus:outline-none focus:ring-0"
                  />
                  <button onClick={toggleSearch} className="text-tertiary hover:text-primary p-2">
                    <MagnifyingGlassIcon className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <button onClick={toggleSearch} className="text-tertiary hover:text-primary p-2">
                  <MagnifyingGlassIcon className="h-5 w-5" />
                </button>
              )}
            </div>

            {/* Cart Button */}
            <button className="text-tertiary hover:text-primary transition-colors">
              <ShoppingCartIcon className="h-6 w-6" />
            </button>

            {/* Wishlist Image */}
            <button className="hover:opacity-80 transition-opacity">
              <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
            </button>

            {/* Sign In Button */}
            <button
              onClick={openLogin}
              className="border border-tertiary rounded-full px-4 py-1 text-sm text-tertiary hover:text-primary transition-colors"
            >
              Sign In
            </button>
          </div>

          {/* 🔹 Mobile Menu Button */}
          <div className="md:hidden flex items-center">
            <button onClick={toggleMenu} className="text-tertiary hover:text-primary">
              {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
            </button>
          </div>
        </div>
      </div>

      {/* 🔹 Mobile Menu */}
      {isOpen && (
        <div className="md:hidden">
          <div className="px-4 pt-2 pb-3 space-y-2">
            {["Home", "About Us", "Menu", "Contact Us"].map((item, index) => {
              const path = item.toLowerCase().replace(/\s/g, "");
              return (
                <Link
                  key={index}
                  to={`/${path === "home" ? "" : path === "aboutus" ? "about" : path === "contactus" ? "contact" : path}`}
                  className={`block text-tertiary hover:text-primary ${
                    location.pathname === `/${path === "aboutus" ? "about" : path === "contactus" ? "contact" : path}` || (path === "home" && location.pathname === "/") 
                      ? "border-b-2 border-primary pb-1"
                      : ""
                  }`}
                  onClick={toggleMenu}
                >
                  {item}
                </Link>
              );
            })}

            {/* Mobile Search */}
            <div className="relative w-full">
              {showSearch ? (
                <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
                  <input
                    type="text"
                    placeholder="Search..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-4 py-2 flex-1 focus:outline-none focus:ring-0"
                  />
                  <button onClick={toggleSearch} className="text-tertiary hover:text-primary p-2">
                    <MagnifyingGlassIcon className="h-5 w-5" />
                  </button>
                </div>
              ) : (
                <button onClick={toggleSearch} className="text-tertiary hover:text-primary flex items-center py-2">
                  <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
                  Search
                </button>
              )}
            </div>

            {/* Mobile Cart Button */}
            <button className="flex items-center justify-center w-full py-2 text-tertiary hover:text-primary">
              <ShoppingCartIcon className="h-6 w-6" />
            </button>

            {/* Mobile Wishlist Button */}
            <button className="flex items-center justify-center w-full py-2 hover:opacity-80 transition-opacity">
              <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
            </button>

            {/* Mobile Sign In Button */}
            <button onClick={openLogin} className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full text-sm">
              Sign In
            </button>
          </div>
        </div>
      )}

      {/* Login & Sign Up Popups */}
      {isLoginPopupOpen && <LoginPopup onClose={() => setIsLoginPopupOpen(false)} openSignUp={openSignUp} />}
      {isSignUpPopupOpen && <SignUpPopup onClose={() => setIsSignUpPopupOpen(false)} openLogin={openLogin} />}
    </nav>
  );
}

export default Navbar;