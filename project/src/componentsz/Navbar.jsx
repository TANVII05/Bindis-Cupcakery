// // // // // // // // import React, { useState } from "react";
// // // // // // // // import { Link } from "react-router-dom";
// // // // // // // // import {
// // // // // // // //   Bars3Icon,
// // // // // // // //   XMarkIcon,
// // // // // // // //   ShoppingCartIcon,
// // // // // // // //   MagnifyingGlassIcon,
// // // // // // // // } from "@heroicons/react/24/outline";

// // // // // // // // // Correct image paths from the public folder
// // // // // // // // const logo = "/images and videos/logo.jpg";

// // // // // // // // function Navbar() {
// // // // // // // //   const [isOpen, setIsOpen] = useState(false);
// // // // // // // //   const [searchQuery, setSearchQuery] = useState("");

// // // // // // // //   return (
// // // // // // // //     <nav className="bg-white shadow-md">
// // // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // // // // // //         <div className="flex justify-between items-center h-16">
// // // // // // // //           {/* Logo */}
// // // // // // // //           <div className="flex items-center">
// // // // // // // //             <img src={logo} alt="Atul Bakery" className="h-12" />
// // // // // // // //           </div>

// // // // // // // //           {/* Centered Navigation Links */}
// // // // // // // //           <div className="hidden md:flex flex-grow justify-center space-x-8">
// // // // // // // //             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
// // // // // // // //             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
// // // // // // // //             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About Us</Link>
// // // // // // // //             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact Us</Link>
// // // // // // // //           </div>

// // // // // // // //           {/* Right Section (Search Bar & Cart) */}
// // // // // // // //           <div className="hidden md:flex items-center space-x-4">
// // // // // // // //             {/* Search Bar */}
// // // // // // // //             <div className="relative">
// // // // // // // //               <input
// // // // // // // //                 type="text"
// // // // // // // //                 placeholder="Search..."
// // // // // // // //                 value={searchQuery}
// // // // // // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // // // // // //                 className="pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all w-64"
// // // // // // // //               />
// // // // // // // //               {/* Search Icon */}
// // // // // // // //               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // // // //                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // // // //               </div>
// // // // // // // //             </div>

// // // // // // // //             {/* Cart Button */}
// // // // // // // //             <button className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // // // //               <span>Add to Cart</span>
// // // // // // // //             </button>
// // // // // // // //           </div>

// // // // // // // //           {/* Mobile Menu Button */}
// // // // // // // //           <div className="md:hidden flex items-center">
// // // // // // // //             <button onClick={() => setIsOpen(!isOpen)} className="text-tertiary hover:text-primary transition-colors">
// // // // // // // //               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
// // // // // // // //             </button>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       </div>

// // // // // // // //       {/* Mobile Menu */}
// // // // // // // //       {isOpen && (
// // // // // // // //         <div className="md:hidden">
// // // // // // // //           <div className="px-4 pt-2 pb-3 space-y-2">
// // // // // // // //             <Link to="/" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
// // // // // // // //             <Link to="/menu" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Menu</Link>
// // // // // // // //             <Link to="/about" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>About Us</Link>
// // // // // // // //             <Link to="/contact" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Contact Us</Link>

// // // // // // // //             {/* Mobile Search Bar */}
// // // // // // // //             <div className="relative w-full">
// // // // // // // //               <input
// // // // // // // //                 type="text"
// // // // // // // //                 placeholder="Search..."
// // // // // // // //                 value={searchQuery}
// // // // // // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // // // // // //                 className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
// // // // // // // //               />
// // // // // // // //               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // // // //                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // // // //               </div>
// // // // // // // //             </div>

// // // // // // // //             {/* Mobile Cart Button */}
// // // // // // // //             <button className="flex items-center justify-center w-full py-2 text-tertiary hover:text-primary transition-colors">
// // // // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // // // //               <span className="ml-2">Add to Cart</span>
// // // // // // // //             </button>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //     </nav>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // export default Navbar;

// // // // // // // // import React, { useState } from "react";
// // // // // // // // import { Link } from "react-router-dom";
// // // // // // // // import {
// // // // // // // //   Bars3Icon,
// // // // // // // //   XMarkIcon,
// // // // // // // //   ShoppingCartIcon,
// // // // // // // //   MagnifyingGlassIcon,
// // // // // // // // } from "@heroicons/react/24/outline";

// // // // // // // // // Correct image paths from the public folder
// // // // // // // // const logo = "/images and videos/logo.jpg";

// // // // // // // // function Navbar() {
// // // // // // // //   const [isOpen, setIsOpen] = useState(false);
// // // // // // // //   const [searchQuery, setSearchQuery] = useState("");

// // // // // // // //   return (
// // // // // // // //     <nav className="bg-white shadow-md">
// // // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // // // // // //         <div className="flex justify-between items-center h-16">
// // // // // // // //           {/* Logo */}
// // // // // // // //           <div className="flex items-center">
// // // // // // // //             <img src={logo} alt="Atul Bakery" className="h-12" />
// // // // // // // //           </div>

// // // // // // // //           {/* Centered Navigation Links */}
// // // // // // // //           <div className="hidden md:flex flex-grow justify-center space-x-8">
// // // // // // // //             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
// // // // // // // //             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
// // // // // // // //             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About Us</Link>
// // // // // // // //             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact Us</Link>
// // // // // // // //           </div>

// // // // // // // //           {/* Right Section (Search Bar & Cart) */}
// // // // // // // //           <div className="hidden md:flex items-center space-x-4">
// // // // // // // //             {/* Search Bar */}
// // // // // // // //             <div className="relative">
// // // // // // // //               <input
// // // // // // // //                 type="text"
// // // // // // // //                 placeholder="Search..."
// // // // // // // //                 value={searchQuery}
// // // // // // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // // // // // //                 className="pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all w-64"
// // // // // // // //               />
// // // // // // // //               {/* Search Icon */}
// // // // // // // //               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // // // //                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // // // //               </div>
// // // // // // // //             </div>

// // // // // // // //             {/* Cart Button */}
// // // // // // // //             <button className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // // // //             </button>

// // // // // // // //             {/* Sign In Button */}
// // // // // // // //             <Link to="/signin" className="text-tertiary hover:text-primary transition-colors">
// // // // // // // //               Sign In
// // // // // // // //             </Link>
// // // // // // // //           </div>

// // // // // // // //           {/* Mobile Menu Button */}
// // // // // // // //           <div className="md:hidden flex items-center">
// // // // // // // //             <button onClick={() => setIsOpen(!isOpen)} className="text-tertiary hover:text-primary transition-colors">
// // // // // // // //               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
// // // // // // // //             </button>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       </div>

// // // // // // // //       {/* Mobile Menu */}
// // // // // // // //       {isOpen && (
// // // // // // // //         <div className="md:hidden">
// // // // // // // //           <div className="px-4 pt-2 pb-3 space-y-2">
// // // // // // // //             <Link to="/" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
// // // // // // // //             <Link to="/menu" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Menu</Link>
// // // // // // // //             <Link to="/about" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>About Us</Link>
// // // // // // // //             <Link to="/contact" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Contact Us</Link>

// // // // // // // //             {/* Mobile Search Bar */}
// // // // // // // //             <div className="relative w-full">
// // // // // // // //               <input
// // // // // // // //                 type="text"
// // // // // // // //                 placeholder="Search..."
// // // // // // // //                 value={searchQuery}
// // // // // // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // // // // // //                 className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
// // // // // // // //               />
// // // // // // // //               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // // // //                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // // // //               </div>
// // // // // // // //             </div>

// // // // // // // //             {/* Mobile Cart Button */}
// // // // // // // //             <button className="flex items-center justify-center w-full py-2 text-tertiary hover:text-primary transition-colors">
// // // // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // // // //             </button>

// // // // // // // //             {/* Mobile Sign In Button */}
// // // // // // // //             <Link to="/signin" className="block text-tertiary hover:text-primary text-center py-2" onClick={() => setIsOpen(false)}>
// // // // // // // //               Sign In
// // // // // // // //             </Link>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //     </nav>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // export default Navbar;


// // // // // // // // import React, { useState } from "react";
// // // // // // // // import { Link } from "react-router-dom";
// // // // // // // // import {
// // // // // // // //   Bars3Icon,
// // // // // // // //   XMarkIcon,
// // // // // // // //   ShoppingCartIcon,
// // // // // // // //   MagnifyingGlassIcon,
// // // // // // // // } from "@heroicons/react/24/outline";

// // // // // // // // // Correct image paths from the public folder
// // // // // // // // const logo = "/images and videos/logo.jpg";

// // // // // // // // function Navbar() {
// // // // // // // //   const [isOpen, setIsOpen] = useState(false);
// // // // // // // //   const [searchQuery, setSearchQuery] = useState("");

// // // // // // // //   return (
// // // // // // // //     <nav className="bg-white shadow-md">
// // // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // // // // // //         <div className="flex justify-between items-center h-16">
// // // // // // // //           {/* Logo */}
// // // // // // // //           <div className="flex items-center">
// // // // // // // //             <img src={logo} alt="Atul Bakery" className="h-12" />
// // // // // // // //           </div>

// // // // // // // //           {/* Centered Navigation Links */}
// // // // // // // //           <div className="hidden md:flex flex-grow justify-center space-x-8">
// // // // // // // //             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
// // // // // // // //             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
// // // // // // // //             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About Us</Link>
// // // // // // // //             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact Us</Link>
// // // // // // // //           </div>

// // // // // // // //           {/* Right Section (Search Bar & Cart) */}
// // // // // // // //           <div className="hidden md:flex items-center space-x-4">
// // // // // // // //             {/* Search Bar */}
// // // // // // // //             <div className="relative">
// // // // // // // //               <input
// // // // // // // //                 type="text"
// // // // // // // //                 placeholder="Search..."
// // // // // // // //                 value={searchQuery}
// // // // // // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // // // // // //                 className="pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all w-64"
// // // // // // // //               />
// // // // // // // //               {/* Search Icon */}
// // // // // // // //               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // // // //                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // // // //               </div>
// // // // // // // //             </div>

// // // // // // // //             {/* Cart Button */}
// // // // // // // //             <button className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // // // //             </button>

// // // // // // // //             {/* Sign In Button */}
// // // // // // // //             <Link to="/signin" className="text-tertiary hover:text-primary transition-colors border border-tertiary rounded-full px-4 py-2">
// // // // // // // //               Sign In
// // // // // // // //             </Link>
// // // // // // // //           </div>

// // // // // // // //           {/* Mobile Menu Button */}
// // // // // // // //           <div className="md:hidden flex items-center">
// // // // // // // //             <button onClick={() => setIsOpen(!isOpen)} className="text-tertiary hover:text-primary transition-colors">
// // // // // // // //               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
// // // // // // // //             </button>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       </div>

// // // // // // // //       {/* Mobile Menu */}
// // // // // // // //       {isOpen && (
// // // // // // // //         <div className="md:hidden">
// // // // // // // //           <div className="px-4 pt-2 pb-3 space-y-2">
// // // // // // // //             <Link to="/" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
// // // // // // // //             <Link to="/menu" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Menu</Link>
// // // // // // // //             <Link to="/about" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>About Us</Link>
// // // // // // // //             <Link to="/contact" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Contact Us</Link>

// // // // // // // //             {/* Mobile Search Bar */}
// // // // // // // //             <div className="relative w-full">
// // // // // // // //               <input
// // // // // // // //                 type="text"
// // // // // // // //                 placeholder="Search..."
// // // // // // // //                 value={searchQuery}
// // // // // // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // // // // // //                 className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
// // // // // // // //               />
// // // // // // // //               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // // // //                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // // // //               </div>
// // // // // // // //             </div>

// // // // // // // //             {/* Mobile Cart Button */}
// // // // // // // //             <button className="flex items-center justify-center w-full py-2 text-tertiary hover:text-primary transition-colors">
// // // // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // // // //             </button>

// // // // // // // //             {/* Mobile Sign In Button */}
// // // // // // // //             <Link to="/signin" className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full">
// // // // // // // //               Sign in
// // // // // // // //             </Link>
// // // // // // // //           </div>
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //     </nav>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // export default Navbar;


// // // // // // // import React, { useState } from "react";
// // // // // // // import { Link } from "react-router-dom";
// // // // // // // import {
// // // // // // //   Bars3Icon,
// // // // // // //   XMarkIcon,
// // // // // // //   ShoppingCartIcon,
// // // // // // //   MagnifyingGlassIcon,
// // // // // // // } from "@heroicons/react/24/outline";
// // // // // // // import LoginPopup from '../components/LoginPopup/LoginPopup';

// // // // // // // // Correct image paths from the public folder
// // // // // // // const logo = "/images and videos/logo.jpg";

// // // // // // // function Navbar() {
// // // // // // //   const [isOpen, setIsOpen] = useState(false);
// // // // // // //   const [searchQuery, setSearchQuery] = useState("");
// // // // // // //   const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);

// // // // // // //   return (
// // // // // // //     <nav className="bg-white shadow-md">
// // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // // // // //         <div className="flex justify-between items-center h-16">
// // // // // // //           {/* Logo */}
// // // // // // //           <div className="flex items-center">
// // // // // // //             <img src={logo} alt="Atul Bakery" className="h-12" />
// // // // // // //           </div>

// // // // // // //           {/* Centered Navigation Links */}
// // // // // // //           <div className="hidden md:flex flex-grow justify-center space-x-8">
// // // // // // //             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
// // // // // // //             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
// // // // // // //             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About Us</Link>
// // // // // // //             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact Us</Link>
// // // // // // //           </div>

// // // // // // //           {/* Right Section (Search Bar & Cart) */}
// // // // // // //           <div className="hidden md:flex items-center space-x-4">
// // // // // // //             {/* Search Bar */}
// // // // // // //             <div className="relative">
// // // // // // //               <input
// // // // // // //                 type="text"
// // // // // // //                 placeholder="Search..."
// // // // // // //                 value={searchQuery}
// // // // // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // // // // //                 className="pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all w-64"
// // // // // // //               />
// // // // // // //               {/* Search Icon */}
// // // // // // //               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // // //                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // // //               </div>
// // // // // // //             </div>

// // // // // // //             {/* Cart Button */}
// // // // // // //             <button className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // // //             </button>

// // // // // // //             {/* Sign In Button */}
// // // // // // //             <button
// // // // // // //               onClick={() => setIsLoginPopupOpen(true)}
// // // // // // //               className="text-tertiary hover:text-primary transition-colors border border-tertiary rounded-full px-4 py-1 text-sm"
// // // // // // //             >
// // // // // // //               Sign In
// // // // // // //             </button>
// // // // // // //           </div>

// // // // // // //           {/* Mobile Menu Button */}
// // // // // // //           <div className="md:hidden flex items-center">
// // // // // // //             <button onClick={() => setIsOpen(!isOpen)} className="text-tertiary hover:text-primary transition-colors">
// // // // // // //               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
// // // // // // //             </button>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       </div>

// // // // // // //       {/* Mobile Menu */}
// // // // // // //       {isOpen && (
// // // // // // //         <div className="md:hidden">
// // // // // // //           <div className="px-4 pt-2 pb-3 space-y-2">
// // // // // // //             <Link to="/" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
// // // // // // //             <Link to="/menu" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Menu</Link>
// // // // // // //             <Link to="/about" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>About Us</Link>
// // // // // // //             <Link to="/contact" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Contact Us</Link>

// // // // // // //             {/* Mobile Search Bar */}
// // // // // // //             <div className="relative w-full">
// // // // // // //               <input
// // // // // // //                 type="text"
// // // // // // //                 placeholder="Search..."
// // // // // // //                 value={searchQuery}
// // // // // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // // // // //                 className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
// // // // // // //               />
// // // // // // //               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // // //                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // // //               </div>
// // // // // // //             </div>

// // // // // // //             {/* Mobile Cart Button */}
// // // // // // //             <button className="flex items-center justify-center w-full py-2 text-tertiary hover:text-primary transition-colors">
// // // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // // //             </button>

// // // // // // //             {/* Mobile Sign In Button */}
// // // // // // //             <button
// // // // // // //               onClick={() => setIsLoginPopupOpen(true)}
// // // // // // //               className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full text-sm"
// // // // // // //             >
// // // // // // //               Sign In
// // // // // // //             </button>
// // // // // // //           </div>
// // // // // // //         </div>
// // // // // // //       )}

// // // // // // //       {/* Login Popup */}
// // // // // // //       {isLoginPopupOpen && <LoginPopup onClose={() => setIsLoginPopupOpen(false)} />}
// // // // // // //     </nav>
// // // // // // //   );
// // // // // // // }

// // // // // // // export default Navbar;

// // // // // // import React, { useState } from "react";
// // // // // // import { Link } from "react-router-dom";
// // // // // // import {
// // // // // //   Bars3Icon,
// // // // // //   XMarkIcon,
// // // // // //   ShoppingCartIcon,
// // // // // //   MagnifyingGlassIcon,
// // // // // // } from "@heroicons/react/24/outline";
// // // // // // import LoginPopup from '../components/LoginPopup/LoginPopup';
// // // // // // import SignUpPopup from '../components/LoginPopup/SignUpPopup';

// // // // // // // Correct image paths from the public folder
// // // // // // const logo = "/images and videos/logo.jpg";

// // // // // // function Navbar() {
// // // // // //   const [isOpen, setIsOpen] = useState(false);
// // // // // //   const [searchQuery, setSearchQuery] = useState("");
// // // // // //   const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
// // // // // //   const [isSignUpPopupOpen, setIsSignUpPopupOpen] = useState(false);

// // // // // //   const openLogin = () => {
// // // // // //     setIsLoginPopupOpen(true);
// // // // // //     setIsSignUpPopupOpen(false);
// // // // // //   };

// // // // // //   const openSignUp = () => {
// // // // // //     setIsSignUpPopupOpen(true);
// // // // // //     setIsLoginPopupOpen(false);
// // // // // //   };

// // // // // //   return (
// // // // // //     <nav className="bg-white shadow-md">
// // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // // // //         <div className="flex justify-between items-center h-16">
// // // // // //           {/* Logo */}
// // // // // //           <div className="flex items-center">
// // // // // //             <img src={logo} alt="Atul Bakery" className="h-12" />
// // // // // //           </div>

// // // // // //           {/* Centered Navigation Links */}
// // // // // //           <div className="hidden md:flex flex-grow justify-center space-x-8">
// // // // // //             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
// // // // // //             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
// // // // // //             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About Us</Link>
// // // // // //             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact Us</Link>
// // // // // //           </div>

// // // // // //           {/* Right Section (Search Bar & Cart) */}
// // // // // //           <div className="hidden md:flex items-center space-x-4">
// // // // // //             {/* Search Bar */}
// // // // // //             <div className="relative">
// // // // // //               <input
// // // // // //                 type="text"
// // // // // //                 placeholder="Search..."
// // // // // //                 value={searchQuery}
// // // // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // // // //                 className="pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all w-64"
// // // // // //               />
// // // // // //               {/* Search Icon */}
// // // // // //               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // //                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // //               </div>
// // // // // //             </div>

// // // // // //             {/* Cart Button */}
// // // // // //             <button className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // //             </button>

// // // // // //             {/* Sign In Button */}
// // // // // //             <button
// // // // // //               onClick={openLogin}
// // // // // //               className="text-tertiary hover:text-primary transition-colors border border-tertiary rounded-full px-4 py-1 text-sm"
// // // // // //             >
// // // // // //               Sign In
// // // // // //             </button>
// // // // // //           </div>

// // // // // //           {/* Mobile Menu Button */}
// // // // // //           <div className="md:hidden flex items-center">
// // // // // //             <button onClick={() => setIsOpen(!isOpen)} className="text-tertiary hover:text-primary transition-colors">
// // // // // //               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       {/* Mobile Menu */}
// // // // // //       {isOpen && (
// // // // // //         <div className="md:hidden">
// // // // // //           <div className="px-4 pt-2 pb-3 space-y-2">
// // // // // //             <Link to="/" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
// // // // // //             <Link to="/menu" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Menu</Link>
// // // // // //             <Link to="/about" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>About Us</Link>
// // // // // //             <Link to="/contact" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Contact Us</Link>

// // // // // //             {/* Mobile Search Bar */}
// // // // // //             <div className="relative w-full">
// // // // // //               <input
// // // // // //                 type="text"
// // // // // //                 placeholder="Search..."
// // // // // //                 value={searchQuery}
// // // // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // // // //                 className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
// // // // // //               />
// // // // // //               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // //                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // //               </div>
// // // // // //             </div>

// // // // // //             {/* Mobile Cart Button */}
// // // // // //             <button className="flex items-center justify-center w-full py-2 text-tertiary hover:text-primary transition-colors">
// // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // //             </button>

// // // // // //             {/* Mobile Sign In Button */}
// // // // // //             <button
// // // // // //               onClick={openLogin}
// // // // // //               className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full text-sm"
// // // // // //             >
// // // // // //               Sign In
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       )}

// // // // // //       {/* Login Popup */}
// // // // // //       {isLoginPopupOpen && <LoginPopup onClose={() => setIsLoginPopupOpen(false)} openSignUp={openSignUp} />}
// // // // // //       {/* Sign Up Popup */}
// // // // // //       {isSignUpPopupOpen && <SignUpPopup onClose={() => setIsSignUpPopupOpen(false)} openLogin={openLogin} />}
// // // // // //     </nav>
// // // // // //   );
// // // // // // }

// // // // // // export default Navbar;

// // // // // // import React, { useState } from "react";
// // // // // // import { Link } from "react-router-dom";
// // // // // // import {
// // // // // //   Bars3Icon,
// // // // // //   XMarkIcon,
// // // // // //   ShoppingCartIcon,
// // // // // //   MagnifyingGlassIcon,
// // // // // // } from "@heroicons/react/24/outline";
// // // // // // import LoginPopup from '../components/LoginPopup/LoginPopup';
// // // // // // import SignUpPopup from '../components/LoginPopup/SignUpPopup';

// // // // // // // Correct image paths from the public folder
// // // // // // const logo = "/images and videos/logo.jpg";

// // // // // // function Navbar() {
// // // // // //   const [isOpen, setIsOpen] = useState(false);
// // // // // //   const [searchQuery, setSearchQuery] = useState("");
// // // // // //   const [isSearchOpen, setIsSearchOpen] = useState(false);
// // // // // //   const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
// // // // // //   const [isSignUpPopupOpen, setIsSignUpPopupOpen] = useState(false);

// // // // // //   const openLogin = () => {
// // // // // //     setIsLoginPopupOpen(true);
// // // // // //     setIsSignUpPopupOpen(false);
// // // // // //   };

// // // // // //   const openSignUp = () => {
// // // // // //     setIsSignUpPopupOpen(true);
// // // // // //     setIsLoginPopupOpen(false);
// // // // // //   };

// // // // // //   return (
// // // // // //     <nav className="bg-white shadow-md">
// // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // // // //         <div className="flex justify-between items-center h-16">
// // // // // //           {/* Logo */}
// // // // // //           <div className="flex items-center">
// // // // // //             <img src={logo} alt="Atul Bakery" className="h-12" />
// // // // // //           </div>

// // // // // //           {/* Centered Navigation Links */}
// // // // // //           <div className="hidden md:flex flex-grow justify-center space-x-8">
// // // // // //             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
// // // // // //             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
// // // // // //             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About Us</Link>
// // // // // //             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact Us</Link>
// // // // // //           </div>

// // // // // //           {/* Right Section (Search Bar & Cart) */}
// // // // // //           <div className="hidden md:flex items-center space-x-4">
// // // // // //             {/* Search Button */}
// // // // // //             <button
// // // // // //               onClick={() => setIsSearchOpen(!isSearchOpen)}
// // // // // //               className="text-tertiary hover:text-primary transition-colors"
// // // // // //             >
// // // // // //               <MagnifyingGlassIcon className="h-6 w-6" />
// // // // // //             </button>

// // // // // //             {/* Conditionally Render Search Bar */}
// // // // // //             {isSearchOpen && (
// // // // // //               <div className="relative">
// // // // // //                 <input
// // // // // //                   type="text"
// // // // // //                   placeholder="Search..."
// // // // // //                   value={searchQuery}
// // // // // //                   onChange={(e) => setSearchQuery(e.target.value)}
// // // // // //                   className="pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all w-64"
// // // // // //                 />
// // // // // //                 {/* Search Icon */}
// // // // // //                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // //                   <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // //                 </div>
// // // // // //               </div>
// // // // // //             )}

// // // // // //             {/* Cart Button */}
// // // // // //             <button className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // //             </button>

// // // // // //             {/* Sign In Button */}
// // // // // //             <button
// // // // // //               onClick={openLogin}
// // // // // //               className="text-tertiary hover:text-primary transition-colors border border-tertiary rounded-full px-4 py-1 text-sm"
// // // // // //             >
// // // // // //               Sign In
// // // // // //             </button>
// // // // // //           </div>

// // // // // //           {/* Mobile Menu Button */}
// // // // // //           <div className="md:hidden flex items-center">
// // // // // //             <button onClick={() => setIsOpen(!isOpen)} className="text-tertiary hover:text-primary transition-colors">
// // // // // //               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       </div>

// // // // // //       {/* Mobile Menu */}
// // // // // //       {isOpen && (
// // // // // //         <div className="md:hidden">
// // // // // //           <div className="px-4 pt-2 pb-3 space-y-2">
// // // // // //             <Link to="/" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
// // // // // //             <Link to="/menu" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Menu</Link>
// // // // // //             <Link to="/about" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>About Us</Link>
// // // // // //             <Link to="/contact" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Contact Us</Link>

// // // // // //             {/* Mobile Search Bar */}
// // // // // //             <div className="relative w-full">
// // // // // //               <input
// // // // // //                 type="text"
// // // // // //                 placeholder="Search..."
// // // // // //                 value={searchQuery}
// // // // // //                 onChange={(e) => setSearchQuery(e.target.value)}
// // // // // //                 className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
// // // // // //               />
// // // // // //               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // // // // //                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // // // // //               </div>
// // // // // //             </div>

// // // // // //             {/* Mobile Cart Button */}
// // // // // //             <button className="flex items-center justify-center w-full py-2 text-tertiary hover:text-primary transition-colors">
// // // // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // // // //             </button>

// // // // // //             {/* Mobile Sign In Button */}
// // // // // //             <button
// // // // // //               onClick={openLogin}
// // // // // //               className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full text-sm"
// // // // // //             >
// // // // // //               Sign In
// // // // // //             </button>
// // // // // //           </div>
// // // // // //         </div>
// // // // // //       )}

// // // // // //       {/* Login Popup */}
// // // // // //       {isLoginPopupOpen && <LoginPopup onClose={() => setIsLoginPopupOpen(false)} openSignUp={openSignUp} />}
// // // // // //       {/* Sign Up Popup */}
// // // // // //       {isSignUpPopupOpen && <SignUpPopup onClose={() => setIsSignUpPopupOpen(false)} openLogin={openLogin} />}
// // // // // //     </nav>
// // // // // //   );
// // // // // // }

// // // // // // export default Navbar;


// // // import React, { useState } from 'react';
// // // import { Link } from 'react-router-dom';
// // // import { Bars3Icon, XMarkIcon, ShoppingCartIcon, MagnifyingGlassIcon } from '@heroicons/react/24/outline';
// // // import LoginPopup from '../components/LoginPopup/LoginPopup';
// // // import SignUpPopup from '../components/LoginPopup/SignUpPopup';

// // // const logo = "/images and videos/logo.jpg";

// // // function Navbar() {
// // //   const [isOpen, setIsOpen] = useState(false);
// // //   const [searchQuery, setSearchQuery] = useState("");
// // //   const [isSearchOpen, setIsSearchOpen] = useState(false);
// // //   const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
// // //   const [isSignUpPopupOpen, setIsSignUpPopupOpen] = useState(false);

// // //   const openLogin = () => {
// // //     setIsLoginPopupOpen(true);
// // //     setIsSignUpPopupOpen(false);
// // //   };

// // //   const openSignUp = () => {
// // //     setIsSignUpPopupOpen(true);
// // //     setIsLoginPopupOpen(false);
// // //   };

// // //   return (
// // //     <nav className="bg-white shadow-md">
// // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // //         <div className="flex justify-between items-center h-16">
// // //           <div className="flex items-center">
// // //             <img src={logo} alt="Atul Bakery" className="h-12" />
// // //           </div>
// // //           <div className="hidden md:flex flex-grow justify-center space-x-8">
// // //             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
// // //             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
// // //             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About Us</Link>
// // //             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact Us</Link>
// // //           </div>
// // //           <div className="hidden md:flex items-center space-x-4">
// // //             <button
// // //               onClick={() => setIsSearchOpen(!isSearchOpen)}
// // //               className="text-tertiary hover:text-primary transition-colors"
// // //             >
// // //               <MagnifyingGlassIcon className="h-6 w-6" />
// // //             </button>
// // //             {isSearchOpen && (
// // //               <div className="relative">
// // //                 <input
// // //                   type="text"
// // //                   placeholder="Search..."
// // //                   value={searchQuery}
// // //                   onChange={(e) => setSearchQuery(e.target.value)}
// // //                   className="pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all w-64"
// // //                 />
// // //                 <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
// // //                   <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
// // //                 </div>
// // //               </div>
// // //             )}
// // //             <Link to="/cart" className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // //               <ShoppingCartIcon className="h-6 w-6" />
// // //             </Link>
// // //             <button
// // //               onClick={openLogin}
// // //               className="text-tertiary hover:text-primary transition-colors border border-tertiary rounded-full px-4 py-1 text-sm"
// // //             >
// // //               Sign In
// // //             </button>
// // //           </div>
// // //           <div className="md:hidden flex items-center">
// // //             <button onClick={() => setIsOpen(!isOpen)} className="text-tertiary hover:text-primary transition-colors">
// // //               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
// // //             </button>
// // //           </div>
// // //         </div>
// // //       </div>
// // //       {isOpen && (
// // //         <div className="md:hidden">
// // //           <div className="px-4 pt-2 pb-3 space-y-2">
// // //             <Link to="/" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
// // //             <Link to="/menu" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Menu</Link>
// // //             <Link to="/about" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>About Us</Link>
// // //             <Link to="/contact" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Contact Us</Link>
// // //             <Link to="/cart" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Cart</Link>
// // //             <button
// // //               onClick={openLogin}
// // //               className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full text-sm"
// // //             >
// // //               Sign In
// // //             </button>
// // //           </div>
// // //         </div>
// // //       )}
// // //       {isLoginPopupOpen && <LoginPopup onClose={() => setIsLoginPopupOpen(false)} openSignUp={openSignUp} />}
// // //       {isSignUpPopupOpen && <SignUpPopup onClose={() => setIsSignUpPopupOpen(false)} openLogin={openLogin} />}
// // //     </nav>
// // //   );
// // // }

// // // export default Navbar;

// // // // import React, { useState } from "react";
// // // // import { Link } from "react-router-dom";
// // // // import {
// // // //   Bars3Icon,
// // // //   XMarkIcon,
// // // //   ShoppingCartIcon,
// // // //   MagnifyingGlassIcon,
// // // // } from "@heroicons/react/24/outline";

// // // // const logo = "/images and videos/logo.jpg";
// // // // const wishlistIcon = "public/images and videos/cookie.png"; // Add your wishlist icon image

// // // // function Navbar() {
// // // //   const [isOpen, setIsOpen] = useState(false);
// // // //   const [searchQuery, setSearchQuery] = useState("");
// // // //   const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
// // // //   const [isSignUpPopupOpen, setIsSignUpPopupOpen] = useState(false);
// // // //   const [showSearch, setShowSearch] = useState(false);

// // // //   const openLogin = () => {
// // // //     setIsLoginPopupOpen(true);
// // // //     setIsSignUpPopupOpen(false);
// // // //   };

// // // //   const openSignUp = () => {
// // // //     setIsSignUpPopupOpen(true);
// // // //     setIsLoginPopupOpen(false);
// // // //   };

// // // //   const toggleSearch = () => {
// // // //     setShowSearch(!showSearch);
// // // //   };

// // // //   return (
// // // //     <nav className="bg-white shadow-md">
// // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // //         <div className="flex justify-between items-center h-16">
// // // //           {/* Logo */}
// // // //           <div className="flex items-center">
// // // //             <img src={logo} alt="Atul Bakery" className="h-12" />
// // // //           </div>

// // // //           {/* Centered Navigation Links */}
// // // //           <div className="hidden md:flex flex-grow justify-center space-x-8">
// // // //             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
// // // //             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
// // // //             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About Us</Link>
// // // //             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact Us</Link>
// // // //           </div>

// // // //           {/* Right Section (Search Bar & Cart) */}
// // // //           <div className="hidden md:flex items-center space-x-4">
// // // //             {/* Search Icon and Bar */}
// // // //             <div className="flex items-center">
// // // //               {showSearch ? (
// // // //                 <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
// // // //                   <input
// // // //                     type="text"
// // // //                     placeholder="Search..."
// // // //                     value={searchQuery}
// // // //                     onChange={(e) => setSearchQuery(e.target.value)}
// // // //                     className="pl-4 py-2 w-48 focus:outline-none focus:ring-0"
// // // //                   />
// // // //                   <button 
// // // //                     onClick={toggleSearch}
// // // //                     className="text-tertiary hover:text-primary transition-colors p-2"
// // // //                   >
// // // //                     <MagnifyingGlassIcon className="h-5 w-5" />
// // // //                   </button>
// // // //                 </div>
// // // //               ) : (
// // // //                 <button 
// // // //                   onClick={toggleSearch}
// // // //                   className="text-tertiary hover:text-primary transition-colors p-2"
// // // //                 >
// // // //                   <MagnifyingGlassIcon className="h-5 w-5" />
// // // //                 </button>
// // // //               )}
// // // //             </div>

// // // //             {/* Cart Button */}
// // // //             <button className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // //             </button>

// // // //             {/* Wishlist Image */}
// // // //             <button className="flex items-center space-x-1 hover:opacity-80 transition-opacity">
// // // //               <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
// // // //             </button>

// // // //             {/* Sign In Button */}
// // // //             <button
// // // //               onClick={openLogin}
// // // //               className="text-tertiary hover:text-primary transition-colors border border-tertiary rounded-full px-4 py-1 text-sm"
// // // //             >
// // // //               Sign In
// // // //             </button>
// // // //           </div>

// // // //           {/* Mobile Menu Button */}
// // // //           <div className="md:hidden flex items-center">
// // // //             <button onClick={() => setIsOpen(!isOpen)} className="text-tertiary hover:text-primary transition-colors">
// // // //               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {/* Mobile Menu */}
// // // //       {isOpen && (
// // // //         <div className="md:hidden">
// // // //           <div className="px-4 pt-2 pb-3 space-y-2">
// // // //             <Link to="/" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
// // // //             <Link to="/menu" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Menu</Link>
// // // //             <Link to="/about" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>About Us</Link>
// // // //             <Link to="/contact" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Contact Us</Link>

// // // //             {/* Mobile Search */}
// // // //             <div className="relative w-full">
// // // //               {showSearch ? (
// // // //                 <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
// // // //                   <input
// // // //                     type="text"
// // // //                     placeholder="Search..."
// // // //                     value={searchQuery}
// // // //                     onChange={(e) => setSearchQuery(e.target.value)}
// // // //                     className="pl-4 py-2 flex-1 focus:outline-none focus:ring-0"
// // // //                   />
// // // //                   <button 
// // // //                     onClick={toggleSearch}
// // // //                     className="text-tertiary hover:text-primary transition-colors p-2"
// // // //                   >
// // // //                     <MagnifyingGlassIcon className="h-5 w-5" />
// // // //                   </button>
// // // //                 </div>
// // // //               ) : (
// // // //                 <button 
// // // //                   onClick={toggleSearch}
// // // //                   className="flex items-center text-tertiary hover:text-primary transition-colors py-2"
// // // //                 >
// // // //                   <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
// // // //                   Search
// // // //                 </button>
// // // //               )}
// // // //             </div>

// // // //             {/* Mobile Cart Button */}
// // // //             <Link to="/cart" className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // //              <ShoppingCartIcon className="h-6 w-6" />
// // // //            </Link>

// // // //             {/* Mobile Wishlist Button */}
// // // //             <button className="flex items-center justify-center w-full py-2 hover:opacity-80 transition-opacity">
// // // //               <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
// // // //             </button>

// // // //             {/* Mobile Sign In Button */}
// // // //             <button
// // // //               onClick={openLogin}
// // // //               className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full text-sm"
// // // //             >
// // // //               Sign In
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       {/* Login Popup */}
// // // //       {isLoginPopupOpen && <LoginPopup onClose={() => setIsLoginPopupOpen(false)} openSignUp={openSignUp} />}
// // // //       {/* Sign Up Popup */}
// // // //       {isSignUpPopupOpen && <SignUpPopup onClose={() => setIsSignUpPopupOpen(false)} openLogin={openLogin} />}
// // // //     </nav>
// // // //   );
// // // // }

// // // // export default Navbar;
// // // // import React, { useState } from "react";
// // // // import { Link } from "react-router-dom";
// // // // import {
// // // //   Bars3Icon,
// // // //   XMarkIcon,
// // // //   ShoppingCartIcon,
// // // //   MagnifyingGlassIcon,
// // // // } from "@heroicons/react/24/outline";
// // // // import LoginPopup from '../components/LoginPopup/LoginPopup';
// // // // import SignUpPopup from '../components/LoginPopup/SignUpPopup';

// // // // const logo = "/images and videos/logo.jpg";
// // // // const wishlistIcon = "public/images and videos/cookie.png"; // Add your wishlist icon image

// // // // function Navbar() {
// // // //   const [isOpen, setIsOpen] = useState(false);
// // // //   const [searchQuery, setSearchQuery] = useState("");
// // // //   const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
// // // //   const [isSignUpPopupOpen, setIsSignUpPopupOpen] = useState(false);
// // // //   const [showSearch, setShowSearch] = useState(false);

// // // //   const openLogin = () => {
// // // //     setIsLoginPopupOpen(true);
// // // //     setIsSignUpPopupOpen(false);
// // // //   };

// // // //   const openSignUp = () => {
// // // //     setIsSignUpPopupOpen(true);
// // // //     setIsLoginPopupOpen(false);
// // // //   };

// // // //   const toggleSearch = () => {
// // // //     setShowSearch(!showSearch);
// // // //   };

// // // //   return (
// // // //     <nav className="bg-white shadow-md">
// // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // //         <div className="flex justify-between items-center h-16">
// // // //           {/* Logo */}
// // // //           <div className="flex items-center">
// // // //             <img src={logo} alt="Atul Bakery" className="h-12" />
// // // //           </div>

// // // //           {/* Centered Navigation Links */}
// // // //           <div className="hidden md:flex flex-grow justify-center space-x-8">
// // // //             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
// // // //             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
// // // //             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About Us</Link>
// // // //             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact Us</Link>
// // // //           </div>

// // // //           {/* Right Section (Search Bar & Cart) */}
// // // //           <div className="hidden md:flex items-center space-x-4">
// // // //             {/* Search Icon and Bar */}
// // // //             <div className="flex items-center">
// // // //               {showSearch ? (
// // // //                 <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
// // // //                   <input
// // // //                     type="text"
// // // //                     placeholder="Search..."
// // // //                     value={searchQuery}
// // // //                     onChange={(e) => setSearchQuery(e.target.value)}
// // // //                     className="pl-4 py-2 w-48 focus:outline-none focus:ring-0"
// // // //                   />
// // // //                   <button 
// // // //                     onClick={toggleSearch}
// // // //                     className="text-tertiary hover:text-primary transition-colors p-2"
// // // //                   >
// // // //                     <MagnifyingGlassIcon className="h-5 w-5" />
// // // //                   </button>
// // // //                 </div>
// // // //               ) : (
// // // //                 <button 
// // // //                   onClick={toggleSearch}
// // // //                   className="text-tertiary hover:text-primary transition-colors p-2"
// // // //                 >
// // // //                   <MagnifyingGlassIcon className="h-5 w-5" />
// // // //                 </button>
// // // //               )}
// // // //             </div>

// // // //             {/* Cart Button */}
// // // //             <Link to="/cart" className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // //             </Link>

// // // //             {/* Wishlist Image */}
// // // //             <button className="flex items-center space-x-1 hover:opacity-80 transition-opacity">
// // // //               <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
// // // //             </button>

// // // //             {/* Sign In Button */}
// // // //             <button
// // // //               onClick={openLogin}
// // // //               className="text-tertiary hover:text-primary transition-colors border border-tertiary rounded-full px-4 py-1 text-sm"
// // // //             >
// // // //               Sign In
// // // //             </button>
// // // //           </div>

// // // //           {/* Mobile Menu Button */}
// // // //           <div className="md:hidden flex items-center">
// // // //             <button onClick={() => setIsOpen(!isOpen)} className="text-tertiary hover:text-primary transition-colors">
// // // //               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {/* Mobile Menu */}
// // // //       {isOpen && (
// // // //         <div className="md:hidden">
// // // //           <div className="px-4 pt-2 pb-3 space-y-2">
// // // //             <Link to="/" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
// // // //             <Link to="/menu" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Menu</Link>
// // // //             <Link to="/about" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>About Us</Link>
// // // //             <Link to="/contact" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Contact Us</Link>

// // // //             {/* Mobile Search */}
// // // //             <div className="relative w-full">
// // // //               {showSearch ? (
// // // //                 <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
// // // //                   <input
// // // //                     type="text"
// // // //                     placeholder="Search..."
// // // //                     value={searchQuery}
// // // //                     onChange={(e) => setSearchQuery(e.target.value)}
// // // //                     className="pl-4 py-2 flex-1 focus:outline-none focus:ring-0"
// // // //                   />
// // // //                   <button 
// // // //                     onClick={toggleSearch}
// // // //                     className="text-tertiary hover:text-primary transition-colors p-2"
// // // //                   >
// // // //                     <MagnifyingGlassIcon className="h-5 w-5" />
// // // //                   </button>
// // // //                 </div>
// // // //               ) : (
// // // //                 <button 
// // // //                   onClick={toggleSearch}
// // // //                   className="flex items-center text-tertiary hover:text-primary transition-colors py-2"
// // // //                 >
// // // //                   <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
// // // //                   Search
// // // //                 </button>
// // // //               )}
// // // //             </div>

// // // //             {/* Mobile Cart Button */}
// // // //             <Link to="/cart" className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // //             </Link>

// // // //             {/* Mobile Wishlist Button */}
// // // //             <button className="flex items-center justify-center w-full py-2 hover:opacity-80 transition-opacity">
// // // //               <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
// // // //             </button>

// // // //             {/* Mobile Sign In Button */}
// // // //             <button
// // // //               onClick={openLogin}
// // // //               className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full text-sm"
// // // //             >
// // // //               Sign In
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       {/* Login Popup */}
// // // //       {isLoginPopupOpen && <LoginPopup onClose={() => setIsLoginPopupOpen(false)} openSignUp={openSignUp} />}
// // // //       {/* Sign Up Popup */}
// // // //       {isSignUpPopupOpen && <SignUpPopup onClose={() => setIsSignUpPopupOpen(false)} openLogin={openLogin} />}
// // // //     </nav>
// // // //   );
// // // // }

// // // // export default Navbar;
// // // // import React, { useState } from "react";
// // // // import { Link } from "react-router-dom";
// // // // import {
// // // //   Bars3Icon,
// // // //   XMarkIcon,
// // // //   ShoppingCartIcon,
// // // //   MagnifyingGlassIcon,
// // // // } from "@heroicons/react/24/outline";
// // // // import LoginPopup from '../components/LoginPopup/LoginPopup';
// // // // import SignUpPopup from '../components/LoginPopup/SignUpPopup';

// // // // const logo = "/images and videos/logo.jpg";
// // // // const wishlistIcon = "public/images and videos/cookie.png"; // Add your wishlist icon image

// // // // function Navbar({ onSearch }) {
// // // //   const [isOpen, setIsOpen] = useState(false);
// // // //   const [searchQuery, setSearchQuery] = useState("");
// // // //   const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
// // // //   const [isSignUpPopupOpen, setIsSignUpPopupOpen] = useState(false);
// // // //   const [showSearch, setShowSearch] = useState(false);

// // // //   const openLogin = () => {
// // // //     setIsLoginPopupOpen(true);
// // // //     setIsSignUpPopupOpen(false);
// // // //   };

// // // //   const openSignUp = () => {
// // // //     setIsSignUpPopupOpen(true);
// // // //     setIsLoginPopupOpen(false);
// // // //   };

// // // //   const toggleSearch = () => {
// // // //     setShowSearch(!showSearch);
// // // //   };

// // // //   const handleSearch = (e) => {
// // // //     setSearchQuery(e.target.value);
// // // //     onSearch(e.target.value);
// // // //   };

// // // //   return (
// // // //     <nav className="bg-white shadow-md">
// // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// // // //         <div className="flex justify-between items-center h-16">
// // // //           {/* Logo */}
// // // //           <div className="flex items-center">
// // // //             <img src={logo} alt="Atul Bakery" className="h-12" />
// // // //           </div>

// // // //           {/* Centered Navigation Links */}
// // // //           <div className="hidden md:flex flex-grow justify-center space-x-8">
// // // //             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
// // // //             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
// // // //             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About Us</Link>
// // // //             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact Us</Link>
// // // //           </div>

// // // //           {/* Right Section (Search Bar & Cart) */}
// // // //           <div className="hidden md:flex items-center space-x-4">
// // // //             {/* Search Icon and Bar */}
// // // //             <div className="flex items-center">
// // // //               {showSearch ? (
// // // //                 <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
// // // //                   <input
// // // //                     type="text"
// // // //                     placeholder="Search..."
// // // //                     value={searchQuery}
// // // //                     onChange={handleSearch}
// // // //                     className="pl-4 py-2 w-48 focus:outline-none focus:ring-0"
// // // //                   />
// // // //                   <button 
// // // //                     onClick={toggleSearch}
// // // //                     className="text-tertiary hover:text-primary transition-colors p-2"
// // // //                   >
// // // //                     <MagnifyingGlassIcon className="h-5 w-5" />
// // // //                   </button>
// // // //                 </div>
// // // //               ) : (
// // // //                 <button 
// // // //                   onClick={toggleSearch}
// // // //                   className="text-tertiary hover:text-primary transition-colors p-2"
// // // //                 >
// // // //                   <MagnifyingGlassIcon className="h-5 w-5" />
// // // //                 </button>
// // // //               )}
// // // //             </div>

// // // //             {/* Cart Button */}
// // // //             <Link to="/cart" className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // //             </Link>

// // // //             {/* Wishlist Image */}
// // // //             <button className="flex items-center space-x-1 hover:opacity-80 transition-opacity">
// // // //               <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
// // // //             </button>

// // // //             {/* Sign In Button */}
// // // //             <button
// // // //               onClick={openLogin}
// // // //               className="text-tertiary hover:text-primary transition-colors border border-tertiary rounded-full px-4 py-1 text-sm"
// // // //             >
// // // //               Sign In
// // // //             </button>
// // // //           </div>

// // // //           {/* Mobile Menu Button */}
// // // //           <div className="md:hidden flex items-center">
// // // //             <button onClick={() => setIsOpen(!isOpen)} className="text-tertiary hover:text-primary transition-colors">
// // // //               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       </div>

// // // //       {/* Mobile Menu */}
// // // //       {isOpen && (
// // // //         <div className="md:hidden">
// // // //           <div className="px-4 pt-2 pb-3 space-y-2">
// // // //             <Link to="/" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
// // // //             <Link to="/menu" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Menu</Link>
// // // //             <Link to="/about" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>About Us</Link>
// // // //             <Link to="/contact" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Contact Us</Link>

// // // //             {/* Mobile Search */}
// // // //             <div className="relative w-full">
// // // //               {showSearch ? (
// // // //                 <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
// // // //                   <input
// // // //                     type="text"
// // // //                     placeholder="Search..."
// // // //                     value={searchQuery}
// // // //                     onChange={handleSearch}
// // // //                     className="pl-4 py-2 flex-1 focus:outline-none focus:ring-0"
// // // //                   />
// // // //                   <button 
// // // //                     onClick={toggleSearch}
// // // //                     className="text-tertiary hover:text-primary transition-colors p-2"
// // // //                   >
// // // //                     <MagnifyingGlassIcon className="h-5 w-5" />
// // // //                   </button>
// // // //                 </div>
// // // //               ) : (
// // // //                 <button 
// // // //                   onClick={toggleSearch}
// // // //                   className="flex items-center text-tertiary hover:text-primary transition-colors py-2"
// // // //                 >
// // // //                   <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
// // // //                   Search
// // // //                 </button>
// // // //               )}
// // // //             </div>

// // // //             {/* Mobile Cart Button */}
// // // //             <Link to="/cart" className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
// // // //               <ShoppingCartIcon className="h-6 w-6" />
// // // //             </Link>

// // // //             {/* Mobile Wishlist Button */}
// // // //             <button className="flex items-center justify-center w-full py-2 hover:opacity-80 transition-opacity">
// // // //               <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
// // // //             </button>

// // // //             {/* Mobile Sign In Button */}
// // // //             <button
// // // //               onClick={openLogin}
// // // //               className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full text-sm"
// // // //             >
// // // //               Sign In
// // // //             </button>
// // // //           </div>
// // // //         </div>
// // // //       )}

// // // //       {/* Login Popup */}
// // // //       {isLoginPopupOpen && <LoginPopup onClose={() => setIsLoginPopupOpen(false)} openSignUp={openSignUp} />}
// // // //       {/* Sign Up Popup */}
// // // //       {isSignUpPopupOpen && <SignUpPopup onClose={() => setIsSignUpPopupOpen(false)} openLogin={openLogin} />}
// // // //     </nav>
// // // //   );
// // // // }

// // // // export default Navbar;


// // import React, { useState } from "react";
// // import { Link, useLocation } from "react-router-dom";
// // import {
// //   Bars3Icon,
// //   XMarkIcon,
// //   ShoppingCartIcon,
// //   MagnifyingGlassIcon,
// // } from "@heroicons/react/24/outline";

// // const logo = "/images and videos/logo.jpg";
// // const wishlistIcon = "/images and videos/cookie.png"; // Wishlist icon path

// // function Navbar() {
// //   const [isOpen, setIsOpen] = useState(false);
// //   const [searchQuery, setSearchQuery] = useState("");
// //   const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
// //   const [isSignUpPopupOpen, setIsSignUpPopupOpen] = useState(false);
// //   const [showSearch, setShowSearch] = useState(false);
// //   const location = useLocation(); // Get current path

// //   const openLogin = () => {
// //     setIsLoginPopupOpen(true);
// //     setIsSignUpPopupOpen(false);
// //   };

// //   const openSignUp = () => {
// //     setIsSignUpPopupOpen(true);
// //     setIsLoginPopupOpen(false);
// //   };

// //   const toggleSearch = () => {
// //     setShowSearch(!showSearch);
// //   };

// //   const toggleMenu = () => {
// //     setIsOpen(!isOpen);
// //   };

// //   return (
// //     <nav className="bg-white shadow-md">
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
// //         <div className="flex justify-between items-center h-16">
          
// //           {/* 🔹 Logo redirects to Home Page */}
// //           <div className="flex items-center">
// //             <Link to="/">
// //               <img src={logo} alt="Atul Bakery" className="h-12 cursor-pointer" />
// //             </Link>
// //           </div>

// //           {/* 🔹 Centered Navigation Links */}
// //           <div className="hidden md:flex flex-grow justify-center space-x-8">
// //             {["Home", "Menu", "About Us", "Contact Us"].map((item, index) => {
// //               const path = item.toLowerCase().replace(" ", "");
// //               return (
// //                 <Link
// //                   key={index}
// //                   to={`/${path === "home" ? "" : path}`}
// //                   className={`text-tertiary hover:text-primary transition-colors ${
// //                     location.pathname === `/${path}` || (path === "home" && location.pathname === "/") 
// //                       ? "border-b-2 border-primary pb-1"
// //                       : ""
// //                   }`}
// //                 >
// //                   {item}
// //                 </Link>
// //               );
// //             })}
// //           </div>

// //           {/* 🔹 Right Section (Search Bar, Cart, Wishlist, Sign-In) */}
// //           <div className="hidden md:flex items-center space-x-4">
// //             {/* Search Bar */}
// //             <div className="flex items-center">
// //               {showSearch ? (
// //                 <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
// //                   <input
// //                     type="text"
// //                     placeholder="Search..."
// //                     value={searchQuery}
// //                     onChange={(e) => setSearchQuery(e.target.value)}
// //                     className="pl-4 py-2 w-48 focus:outline-none focus:ring-0"
// //                   />
// //                   <button onClick={toggleSearch} className="text-tertiary hover:text-primary p-2">
// //                     <MagnifyingGlassIcon className="h-5 w-5" />
// //                   </button>
// //                 </div>
// //               ) : (
// //                 <button onClick={toggleSearch} className="text-tertiary hover:text-primary p-2">
// //                   <MagnifyingGlassIcon className="h-5 w-5" />
// //                 </button>
// //               )}
// //             </div>

// //             {/* Cart Button */}
// //             <button className="text-tertiary hover:text-primary transition-colors">
// //               <ShoppingCartIcon className="h-6 w-6" />
// //             </button>

// //             {/* Wishlist Image */}
// //             <button className="hover:opacity-80 transition-opacity">
// //               <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
// //             </button>

// //             {/* Sign In Button */}
// //             <button
// //               onClick={openLogin}
// //               className="border border-tertiary rounded-full px-4 py-1 text-sm text-tertiary hover:text-primary transition-colors"
// //             >
// //               Sign In
// //             </button>
// //           </div>

// //           {/* 🔹 Mobile Menu Button */}
// //           <div className="md:hidden flex items-center">
// //             <button onClick={toggleMenu} className="text-tertiary hover:text-primary">
// //               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
// //             </button>
// //           </div>
// //         </div>
// //       </div>

// //       {/* 🔹 Mobile Menu */}
// //       {isOpen && (
// //         <div className="md:hidden">
// //           <div className="px-4 pt-2 pb-3 space-y-2">
// //             {["Home", "Menu", "About Us", "Contact Us"].map((item, index) => {
// //               const path = item.toLowerCase().replace(" ", "");
// //               return (
// //                 <Link
// //                   key={index}
// //                   to={`/${path === "home" ? "" : path}`}
// //                   className={`block text-tertiary hover:text-primary ${
// //                     location.pathname === `/${path}` || (path === "home" && location.pathname === "/") 
// //                       ? "border-b-2 border-primary pb-1"
// //                       : ""
// //                   }`}
// //                   onClick={toggleMenu}
// //                 >
// //                   {item}
// //                 </Link>
// //               );
// //             })}

// //             {/* Mobile Search */}
// //             <div className="relative w-full">
// //               {showSearch ? (
// //                 <div className="flex items-center bg-white rounded-full border border-gray-300 overflow-hidden">
// //                   <input
// //                     type="text"
// //                     placeholder="Search..."
// //                     value={searchQuery}
// //                     onChange={(e) => setSearchQuery(e.target.value)}
// //                     className="pl-4 py-2 flex-1 focus:outline-none focus:ring-0"
// //                   />
// //                   <button onClick={toggleSearch} className="text-tertiary hover:text-primary p-2">
// //                     <MagnifyingGlassIcon className="h-5 w-5" />
// //                   </button>
// //                 </div>
// //               ) : (
// //                 <button onClick={toggleSearch} className="text-tertiary hover:text-primary flex items-center py-2">
// //                   <MagnifyingGlassIcon className="h-5 w-5 mr-2" />
// //                   Search
// //                 </button>
// //               )}
// //             </div>

// //             {/* Mobile Cart Button */}
// //             <button className="flex items-center justify-center w-full py-2 text-tertiary hover:text-primary">
// //               <ShoppingCartIcon className="h-6 w-6" />
// //             </button>

// //             {/* Mobile Wishlist Button */}
// //             <button className="flex items-center justify-center w-full py-2 hover:opacity-80 transition-opacity">
// //               <img src={wishlistIcon} alt="Wishlist" className="h-6 w-6 object-contain" />
// //             </button>

// //             {/* Mobile Sign In Button */}
// //             <button onClick={openLogin} className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full text-sm">
// //               Sign In
// //             </button>
// //           </div>
// //         </div>
// //       )}

// //       {/* Login & Sign Up Popups */}
// //       {isLoginPopupOpen && <LoginPopup onClose={() => setIsLoginPopupOpen(false)} openSignUp={openSignUp} />}
// //       {isSignUpPopupOpen && <SignUpPopup onClose={() => setIsSignUpPopupOpen(false)} openLogin={openLogin} />}
// //     </nav>
// //   );
// // }

// // export default Navbar;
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
//               <img src={logo} alt="Atul Bakery" className="h-12 cursor-pointer" />
//             </Link>
//           </div>

//           {/* 🔹 Centered Navigation Links */}
//           <div className="hidden md:flex flex-grow justify-center space-x-8">
//             {["Home", "Menu", "About", "Contact"].map((item, index) => {
//               const path = item.toLowerCase().replace(" ", "");
//               return (
//                 <Link
//                   key={index}
//                   to={`/${path === "home" ? "" : path}`}
//                   className={`text-tertiary hover:text-primary transition-colors ${
//                     location.pathname === `/${path}` || (path === "home" && location.pathname === "/") 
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
//             {["Home", "Menu", "About", "Contact"].map((item, index) => {
//               const path = item.toLowerCase().replace(" ", "");
//               return (
//                 <Link
//                   key={index}
//                   to={`/${path === "home" ? "" : path}`}
//                   className={`block text-tertiary hover:text-primary ${
//                     location.pathname === `/${path}` || (path === "home" && location.pathname === "/") 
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
            {["Home", "Menu", "About Us", "Contact Us"].map((item, index) => {
              const path = item.toLowerCase().replace(" ", "");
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
            {["Home", "Menu", "About Us", "Contact Us"].map((item, index) => {
              const path = item.toLowerCase().replace(" ", "");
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

// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Bars3Icon,
//   XMarkIcon,
//   ShoppingCartIcon,
//   MagnifyingGlassIcon,
// } from "@heroicons/react/24/outline";
// import LoginPopup from './LoginPopup/LoginPopup'; // Import LoginPopup component
// import SignUpPopup from './LoginPopup/SignUpPopup'; // Import SignUpPopup component

// const logo = "/images and videos/logo.jpg";

// function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");
//   const [isLoginPopupOpen, setIsLoginPopupOpen] = useState(false);
//   const [isSignUpPopupOpen, setIsSignUpPopupOpen] = useState(false);

//   const openLogin = () => {
//     setIsLoginPopupOpen(true);
//     setIsSignUpPopupOpen(false);
//   };

//   const openSignUp = () => {
//     setIsSignUpPopupOpen(true);
//     setIsLoginPopupOpen(false);
//   };

//   const closePopup = () => {
//     setIsLoginPopupOpen(false);
//     setIsSignUpPopupOpen(false);
//   };

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <div className="flex items-center">
//             <img src={logo} alt="Bindi's Cupcakery" className="h-12" />
//           </div>

//           {/* Centered Navigation Links */}
//           <div className="hidden md:flex flex-grow justify-center space-x-8">
//             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
//             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
//             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About Us</Link>
//             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact Us</Link>
//           </div>

//           {/* Right Section (Search Bar & Cart) */}
//           <div className="hidden md:flex items-center space-x-4">
//             {/* Search Bar */}
//             <div className="relative">
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all w-64"
//               />
//               {/* Search Icon */}
//               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
//               </div>
//             </div>

//             {/* Cart Button */}
//             <button className="flex items-center space-x-1 text-tertiary hover:text-primary transition-colors">
//               <ShoppingCartIcon className="h-6 w-6" />
//               <span>Add to Cart</span>
//             </button>

//             {/* Sign In Button */}
//             <button
//               onClick={openLogin}
//               className="border border-tertiary rounded-full px-4 py-1 text-sm text-tertiary hover:text-primary transition-colors"
//             >
//               Sign In
//             </button>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden flex items-center">
//             <button onClick={() => setIsOpen(!isOpen)} className="text-tertiary hover:text-primary transition-colors">
//               {isOpen ? <XMarkIcon className="h-6 w-6" /> : <Bars3Icon className="h-6 w-6" />}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden">
//           <div className="px-4 pt-2 pb-3 space-y-2">
//             <Link to="/" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Home</Link>
//             <Link to="/menu" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Menu</Link>
//             <Link to="/about" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>About Us</Link>
//             <Link to="/contact" className="block text-tertiary hover:text-primary" onClick={() => setIsOpen(false)}>Contact Us</Link>

//             {/* Mobile Search Bar */}
//             <div className="relative w-full">
//               <input
//                 type="text"
//                 placeholder="Search..."
//                 value={searchQuery}
//                 onChange={(e) => setSearchQuery(e.target.value)}
//                 className="w-full pl-4 pr-10 py-2 border border-gray-300 rounded-full focus:outline-none focus:ring-2 focus:ring-secondary transition-all"
//               />
//               <div className="absolute right-3 top-1/2 transform -translate-y-1/2">
//                 <MagnifyingGlassIcon className="h-5 w-5 text-gray-500" />
//               </div>
//             </div>

//             {/* Mobile Cart Button */}
//             <button className="flex items-center justify-center w-full py-2 text-tertiary hover:text-primary transition-colors">
//               <ShoppingCartIcon className="h-6 w-6" />
//               <span className="ml-2">Add to Cart</span>
//             </button>

//             {/* Mobile Sign In Button */}
//             <button onClick={openLogin} className="block text-tertiary hover:text-primary text-center py-2 border border-tertiary rounded-full text-sm">
//               Sign In
//             </button>
//           </div>
//         </div>
//       )}

//       {/* Login & Sign Up Popups */}
//       {isLoginPopupOpen && <LoginPopup onClose={closePopup} openSignUp={openSignUp} />}
//       {isSignUpPopupOpen && <SignUpPopup onClose={closePopup} openLogin={openLogin} />}
//     </nav>
//   );
// }

// export default Navbar;