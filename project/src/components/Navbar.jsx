// import React, { useState } from 'react';
// import { Link } from 'react-router-dom';
// import { Bars3Icon, XMarkIcon } from '@heroicons/react/24/outline';

// function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between h-16">
//           <div className="flex items-center">
//             <img src="public\images\WhatsApp Image 2025-01-06 at 23.12.05_d80de070.jpg" alt="Atul Bakery" className="h-12" />
//           </div>
          
//           {/* Desktop Menu */}
//           <div className="hidden md:flex items-center space-x-8">
//             <Link to="/" className="text-tertiary hover:text-primary transition-colors">Home</Link>
//             <Link to="/menu" className="text-tertiary hover:text-primary transition-colors">Menu</Link>
//             <Link to="/about" className="text-tertiary hover:text-primary transition-colors">About</Link>
//             <Link to="/contact" className="text-tertiary hover:text-primary transition-colors">Contact</Link>
//           </div>

//           {/* Mobile Menu Button */}
//           <div className="md:hidden flex items-center">
//             <button
//               onClick={() => setIsOpen(!isOpen)}
//               className="text-tertiary hover:text-primary transition-colors"
//             >
//               {isOpen ? (
//                 <XMarkIcon className="h-6 w-6" />
//               ) : (
//                 <Bars3Icon className="h-6 w-6" />
//               )}
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Mobile Menu */}
//       {isOpen && (
//         <div className="md:hidden">
//           <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
//             <Link
//               to="/"
//               className="block px-3 py-2 text-tertiary hover:text-primary transition-colors"
//               onClick={() => setIsOpen(false)}
//             >
//               Home
//             </Link>
//             <Link
//               to="/menu"
//               className="block px-3 py-2 text-tertiary hover:text-primary transition-colors"
//               onClick={() => setIsOpen(false)}
//             >
//               Menu
//             </Link>
//             <Link
//               to="/about"
//               className="block px-3 py-2 text-tertiary hover:text-primary transition-colors"
//               onClick={() => setIsOpen(false)}
//             >
//               About
//             </Link>
//             <Link
//               to="/contact"
//               className="block px-3 py-2 text-tertiary hover:text-primary transition-colors"
//               onClick={() => setIsOpen(false)}
//             >
//               Contact
//             </Link>
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }

// export default Navbar;
// import React, { useState } from "react";
// import { Link } from "react-router-dom";
// import {
//   Bars3Icon,
//   XMarkIcon,
//   ShoppingCartIcon,
//   MagnifyingGlassIcon,
// } from "@heroicons/react/24/outline";

// // Correct image paths from the public folder
// const logo = "/images and videos/logo.jpg";

// function Navbar() {
//   const [isOpen, setIsOpen] = useState(false);
//   const [searchQuery, setSearchQuery] = useState("");

//   return (
//     <nav className="bg-white shadow-md">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
//         <div className="flex justify-between items-center h-16">
//           {/* Logo */}
//           <div className="flex items-center">
//             <img src={logo} alt="Atul Bakery" className="h-12" />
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
//           </div>
//         </div>
//       )}
//     </nav>
//   );
// }

// export default Navbar;
