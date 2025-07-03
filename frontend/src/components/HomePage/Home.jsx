// import React from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import InfiniteMovingCards from "./InfiniteMovingCards";
// // import WorldMap from './worldmap';
// // import Cursor from "./cursor";
// const cardItems = [
//   {
//     type: "image", 
//     url: "/media/Home/cakes.jpg", 
//     title: "Cakes",
//     description:
//       "Delight in Every Bite - Fresh, Delicious, and Made with Love! ",
//     id: "Cakes",
//   },
//   {
//     type: "image", 
//     url: "/media/Home/cupcakes.jpg", 
//     title: "Cupcakes",
//     description: "Little Treats, Big Smiles - Sweeten Your Day with Cupcakes!",
//     id: "Cupcakes",
//   },
//   {
//     type: "image", 
//     url: "/media/Home/cakepops.jpg", 
//     title: "Cake Pops",
//     description: "Sweet Bites of Happiness - Cake Pops Made to Delight!",
//     id: "Cake Pops",
//   },
//   {
//     type: "image", 
//     url: "/media/Home/donuts.jpg", 
//     title: "Donuts",
//     description: "Donut Worry, Be Happy! 🍩 Fresh, Sweet, and Irresistible!",
//     id: "Donuts",
//   },
//   {
//     type: "image", 
//     url: "/media/Home/cookie.jpg",
//     title: "Cookies",
//     description: "Freshly Baked, Perfectly Sweet - One Bite of Happiness! 🍪",
//     id: "Cookies",
//   },
// ];


// function Home() {
//   return (
//     <div>
//       {/* Hero Section */}
//       <div className="relative bg-cream h-screen flex items-center justify-center">
//         {/* Background Image */}
//         <div
//           className="absolute inset-0 w-full h-full object-cover"
//           style={{
//             backgroundImage: "url('/media/Home/main.jpg')",
//             backgroundSize: "cover",
//             backgroundPosition: "center",
//             backgroundRepeat: "no-repeat",
//             zIndex: 0,
//           }}
//         />
//         {/* Content Overlay */}
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
//               Bindi's Bakery
//             </h1>
//             <p className="text-xl text-white mb-8 drop-shadow-lg">
//               Handcrafted pastries and breads baked fresh daily
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <div
//         className="py-12"
//         style={{ backgroundColor: "#E6F0FF" }} 
//       >
//         <h1 className="text-3xl font-bold text-primary text-center mb-8">
//           Our Popular Items
//         </h1>
//         <InfiniteMovingCards
//           items={cardItems}
//           direction="left"
//           speed="slow"
//           pauseOnHover={true}
//         />
//       </div>

//       <div
//         className="relative h-96 flex items-center justify-end bg-cover bg-center"
//         style={{ backgroundImage: "url('public/images and videos/2.jpg')" }}
//       >
//         <div className="absolute inset-0 bg-black bg-opacity-50"></div>

//         <div className="relative z-10 w-full max-w-md px-6 sm:px-10 lg:px-16 flex flex-col items-end text-right justify-center">
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-white drop-shadow-lg leading-relaxed"
//             style={{ fontFamily: "'Poppins', sans-serif" }}
//           >
//             <p
//               className="text-lg sm:text-xl"
//               style={{ fontFamily: "'Dancing Script', cursive" }}
//             >
//               Welcome to our bakery! Freshly baked treats delivered to your
//               doorstep. Order now and enjoy!
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="mt-6"
//           >
//             <Link
//               to="/menu"
//               className="bg-secondary text-white px-8 py-3 text-lg rounded-full hover:bg-accent transition-colors shadow-lg"
//             >
//               View Our Menu
//             </Link>
//           </motion.div>
//         </div>
//       </div>

//       <div className="mt-24 px-8 md:px-16 py-12">
//         <h2 className="text-3xl font-bold text-primary text-center mb-12">
//           Our Values
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FEC9CD] to-[#FFA5C5] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FFA5C5] hover:to-[#FEC9CD] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Quality</h3>
//             <p className="text-gray-700 text-lg">
//               We use only the finest ingredients and never compromise on
//               quality.
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FFA5C5] to-[#F2BF89] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#F2BF89] hover:to-[#FFA5C5] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Tradition</h3>
//             <p className="text-gray-700 text-lg">
//               Our recipes have been perfected over generations of baking.
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#F2BF89] to-[#FEC9CD] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FEC9CD] hover:to-[#F2BF89] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Community</h3>
//             <p className="text-gray-700 text-lg">
//               We're proud to be a part of our local community and give back
//               whenever we can.
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <div className="mt-24 px-8 md:px-16 py-12">
//         <h2 className="text-3xl font-bold text-primary text-center mb-12">
//           Reviews Of Our Customers
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FFC6C2] to-[#FAE9DA] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FAE9DA] hover:to-[#FFC6C2] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">John Doe</h3>
//             <p className="text-gray-700 text-lg">
//               "Absolutely amazing experience! The service was top-notch, and the
//               food exceeded expectations. Will definitely be coming back!"
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FAE9DA] to-[#C3E0DD] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#C3E0DD] hover:to-[#FAE9DA] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Jane Smith</h3>
//             <p className="text-gray-700 text-lg">
//               "A delightful place to visit! The ambiance is perfect, and the
//               staff is so friendly. I highly recommend trying the desserts!"
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#C3E0DD] to-[#FFC6C2] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FFC6C2] hover:to-[#C3E0DD] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">
//               Alice Johnson
//             </h3>
//             <p className="text-gray-700 text-lg">
//               "I’ve been coming here for years, and the quality never falters.
//               Always a wonderful experience with great food and service."
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <cursor />
//     </div>
//   );
// }

// export default Home;

// import React from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import InfiniteMovingCards from "./InfiniteMovingCards";
// // import WorldMap from './worldmap';
// // import Cursor from "./cursor";

// // Add this for star icons
// const Star = ({ filled }) => (
//   <span className={filled ? "text-yellow-400" : "text-gray-300"}>★</span>
// );

// const cardItems = [
//   {
//     type: "image", 
//     url: "/media/Home/cakes.jpg", 
//     title: "Cakes",
//     description:
//       "Delight in Every Bite - Fresh, Delicious, and Made with Love! ",
//     id: "Cakes",
//   },
//   {
//     type: "image", 
//     url: "/media/Home/cupcakes.jpg", 
//     title: "Cupcakes",
//     description: "Little Treats, Big Smiles - Sweeten Your Day with Cupcakes!",
//     id: "Cupcakes",
//   },
//   {
//     type: "image", 
//     url: "/media/Home/cakepops.jpg", 
//     title: "Cake Pops",
//     description: "Sweet Bites of Happiness - Cake Pops Made to Delight!",
//     id: "Cake Pops",
//   },
//   {
//     type: "image", 
//     url: "/media/Home/donuts.jpg", 
//     title: "Donuts",
//     description: "Donut Worry, Be Happy! 🍩 Fresh, Sweet, and Irresistible!",
//     id: "Donuts",
//   },
//   {
//     type: "image", 
//     url: "/media/Home/cookie.jpg",
//     title: "Cookies",
//     description: "Freshly Baked, Perfectly Sweet - One Bite of Happiness! 🍪",
//     id: "Cookies",
//   },
// ];

// function Home() {
//   return (
//     <div>
//       {/* Hero Section */}
//       <div className="relative bg-cream h-screen flex items-center justify-center">
//         {/* Background Image */}
//         <div
//           className="absolute inset-0 w-full h-full object-cover"
//           style={{
//             backgroundImage: "url('/media/Home/main.jpg')",
//             backgroundSize: "cover",
//             backgroundPosition: "center",
//             backgroundRepeat: "no-repeat",
//             zIndex: 0,
//           }}
//         />
//         {/* Content Overlay */}
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
//               Bindi's Bakery
//             </h1>
//             <p className="text-xl text-white mb-8 drop-shadow-lg">
//               Handcrafted pastries and breads baked fresh daily
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <div
//         className="py-12"
//         style={{ backgroundColor: "#E6F0FF" }} 
//       >
//         <h1 className="text-3xl font-bold text-primary text-center mb-8">
//           Our Popular Items
//         </h1>
//         <InfiniteMovingCards
//           items={cardItems}
//           direction="left"
//           speed="slow"
//           pauseOnHover={true}
//         />
//       </div>

//       <div
//         className="relative h-96 flex items-center justify-end bg-cover bg-center"
//         style={{ backgroundImage: "url('public/images and videos/2.jpg')" }}
//       >
//         <div className="absolute inset-0 bg-black bg-opacity-50"></div>

//         <div className="relative z-10 w-full max-w-md px-6 sm:px-10 lg:px-16 flex flex-col items-end text-right justify-center">
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-white drop-shadow-lg leading-relaxed"
//             style={{ fontFamily: "'Poppins', sans-serif" }}
//           >
//             <p
//               className="text-lg sm:text-xl"
//               style={{ fontFamily: "'Dancing Script', cursive" }}
//             >
//               Welcome to our bakery! Freshly baked treats delivered to your
//               doorstep. Order now and enjoy!
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="mt-6"
//           >
//             <Link
//               to="/menu"
//               className="bg-secondary text-white px-8 py-3 text-lg rounded-full hover:bg-accent transition-colors shadow-lg"
//             >
//               View Our Menu
//             </Link>
//           </motion.div>
//         </div>
//       </div>

//       <div className="mt-24 px-8 md:px-16 py-12">
//         <h2 className="text-3xl font-bold text-primary text-center mb-12">
//           Our Values
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FEC9CD] to-[#FFA5C5] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FFA5C5] hover:to-[#FEC9CD] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Quality</h3>
//             <p className="text-gray-700 text-lg">
//               We use only the finest ingredients and never compromise on
//               quality.
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FFA5C5] to-[#F2BF89] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#F2BF89] hover:to-[#FFA5C5] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Tradition</h3>
//             <p className="text-gray-700 text-lg">
//               Our recipes have been perfected over generations of baking.
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#F2BF89] to-[#FEC9CD] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FEC9CD] hover:to-[#F2BF89] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Community</h3>
//             <p className="text-gray-700 text-lg">
//               We're proud to be a part of our local community and give back
//               whenever we can.
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <div className="mt-24 px-8 md:px-16 py-12">
//         <h2 className="text-3xl font-bold text-primary text-center mb-12">
//           Reviews Of Our Customers
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FFC6C2] to-[#FAE9DA] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FAE9DA] hover:to-[#FFC6C2] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">John Doe</h3>
//             <div className="mb-2">
//               {[1, 2, 3, 4, 5].map((n) => (
//                 <Star key={n} filled={n <= 5} />
//               ))}
//             </div>
//             <p className="text-gray-700 text-lg">
//               "Absolutely amazing experience! The service was top-notch, and the
//               food exceeded expectations. Will definitely be coming back!"
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FAE9DA] to-[#C3E0DD] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#C3E0DD] hover:to-[#FAE9DA] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Jane Smith</h3>
//             <div className="mb-2">
//               {[1, 2, 3, 4, 5].map((n) => (
//                 <Star key={n} filled={n <= 4} />
//               ))}
//             </div>
//             <p className="text-gray-700 text-lg">
//               "A delightful place to visit! The ambiance is perfect, and the
//               staff is so friendly. I highly recommend trying the desserts!"
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#C3E0DD] to-[#FFC6C2] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FFC6C2] hover:to-[#C3E0DD] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">
//               Alice Johnson
//             </h3>
//             <div className="mb-2">
//               {[1, 2, 3, 4, 5].map((n) => (
//                 <Star key={n} filled={n <= 5} />
//               ))}
//             </div>
//             <p className="text-gray-700 text-lg">
//               "I’ve been coming here for years, and the quality never falters.
//               Always a wonderful experience with great food and service."
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <cursor />
//     </div>
//   );
// }

// export default Home;


// import React from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import InfiniteMovingCards from "./InfiniteMovingCards";
// // import WorldMap from './worldmap';
// // import Cursor from "./cursor";

// // Star component with standout color and shadow
// const Star = ({ filled }) => (
//   <span
//     className={
//       filled
//         ? "text-yellow-500 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] text-2xl"
//         : "text-gray-300 text-2xl"
//     }
//     style={{
//       filter: filled ? "drop-shadow(0 0 4px #b8860b)" : undefined,
//       marginRight: 2,
//     }}
//   >
//     ★
//   </span>
// );

// const cardItems = [
//   {
//     type: "image",
//     url: "/media/Home/cakes.jpg",
//     title: "Cakes",
//     description:
//       "Delight in Every Bite - Fresh, Delicious, and Made with Love! ",
//     id: "Cakes",
//   },
//   {
//     type: "image",
//     url: "/media/Home/cupcakes.jpg",
//     title: "Cupcakes",
//     description: "Little Treats, Big Smiles - Sweeten Your Day with Cupcakes!",
//     id: "Cupcakes",
//   },
//   {
//     type: "image",
//     url: "/media/Home/cakepops.jpg",
//     title: "Cake Pops",
//     description: "Sweet Bites of Happiness - Cake Pops Made to Delight!",
//     id: "Cake Pops",
//   },
//   {
//     type: "image",
//     url: "/media/Home/donuts.jpg",
//     title: "Donuts",
//     description: "Donut Worry, Be Happy! 🍩 Fresh, Sweet, and Irresistible!",
//     id: "Donuts",
//   },
//   {
//     type: "image",
//     url: "/media/Home/cookie.jpg",
//     title: "Cookies",
//     description: "Freshly Baked, Perfectly Sweet - One Bite of Happiness! 🍪",
//     id: "Cookies",
//   },
// ];

// function Home() {
//   return (
//     <div>
//       {/* Hero Section */}
//       <div className="relative bg-cream h-screen flex items-center justify-center">
//         {/* Background Image */}
//         <div
//           className="absolute inset-0 w-full h-full object-cover"
//           style={{
//             backgroundImage: "url('/media/Home/main.jpg')",
//             backgroundSize: "cover",
//             backgroundPosition: "center",
//             backgroundRepeat: "no-repeat",
//             zIndex: 0,
//           }}
//         />
//         {/* Content Overlay */}
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
//               Bindi's Bakery
//             </h1>
//             <p className="text-xl text-white mb-8 drop-shadow-lg">
//               Handcrafted pastries and breads baked fresh daily
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <div
//         className="py-12"
//         style={{ backgroundColor: "#E6F0FF" }}
//       >
//         <h1 className="text-3xl font-bold text-primary text-center mb-8">
//           Our Popular Items
//         </h1>
//         <InfiniteMovingCards
//           items={cardItems}
//           direction="left"
//           speed="slow"
//           pauseOnHover={true}
//         />
//       </div>

//       <div
//         className="relative h-96 flex items-center justify-end bg-cover bg-center"
//         style={{ backgroundImage: "url('public/images and videos/2.jpg')" }}
//       >
//         <div className="absolute inset-0 bg-black bg-opacity-50"></div>

//         <div className="relative z-10 w-full max-w-md px-6 sm:px-10 lg:px-16 flex flex-col items-end text-right justify-center">
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-white drop-shadow-lg leading-relaxed"
//             style={{ fontFamily: "'Poppins', sans-serif" }}
//           >
//             <p
//               className="text-lg sm:text-xl"
//               style={{ fontFamily: "'Dancing Script', cursive" }}
//             >
//               Welcome to our bakery! Freshly baked treats delivered to your
//               doorstep. Order now and enjoy!
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="mt-6"
//           >
//             <Link
//               to="/menu"
//               className="bg-secondary text-white px-8 py-3 text-lg rounded-full hover:bg-accent transition-colors shadow-lg"
//             >
//               View Our Menu
//             </Link>
//           </motion.div>
//         </div>
//       </div>

//       <div className="mt-24 px-8 md:px-16 py-12">
//         <h2 className="text-3xl font-bold text-primary text-center mb-12">
//           Our Values
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FEC9CD] to-[#FFA5C5] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FFA5C5] hover:to-[#FEC9CD] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Quality</h3>
//             <p className="text-gray-700 text-lg">
//               We use only the finest ingredients and never compromise on
//               quality.
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FFA5C5] to-[#F2BF89] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#F2BF89] hover:to-[#FFA5C5] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Tradition</h3>
//             <p className="text-gray-700 text-lg">
//               Our recipes have been perfected over generations of baking.
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#F2BF89] to-[#FEC9CD] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FEC9CD] hover:to-[#F2BF89] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Community</h3>
//             <p className="text-gray-700 text-lg">
//               We're proud to be a part of our local community and give back
//               whenever we can.
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <div className="mt-24 px-8 md:px-16 py-12">
//         <h2 className="text-3xl font-bold text-primary text-center mb-12">
//           Reviews Of Our Customers
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FFC6C2] to-[#FAE9DA] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FAE9DA] hover:to-[#FFC6C2] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">John Doe</h3>
//             <div className="mb-2 flex">
//               {[1, 2, 3, 4, 5].map((n) => (
//                 <Star key={n} filled={n <= 5} />
//               ))}
//             </div>
//             <p className="text-gray-700 text-lg">
//               "Absolutely amazing experience! The service was top-notch, and the
//               food exceeded expectations. Will definitely be coming back!"
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FAE9DA] to-[#C3E0DD] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#C3E0DD] hover:to-[#FAE9DA] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">Jane Smith</h3>
//             <div className="mb-2 flex">
//               {[1, 2, 3, 4, 5].map((n) => (
//                 <Star key={n} filled={n <= 4} />
//               ))}
//             </div>
//             <p className="text-gray-700 text-lg">
//               "A delightful place to visit! The ambiance is perfect, and the
//               staff is so friendly. I highly recommend trying the desserts!"
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#C3E0DD] to-[#FFC6C2] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FFC6C2] hover:to-[#C3E0DD] transition duration-300"
//           >
//             <h3 className="text-xl font-bold text-gray-800 mb-6">
//               Alice Johnson
//             </h3>
//             <div className="mb-2 flex">
//               {[1, 2, 3, 4, 5].map((n) => (
//                 <Star key={n} filled={n <= 5} />
//               ))}
//             </div>
//             <p className="text-gray-700 text-lg">
//               "I’ve been coming here for years, and the quality never falters.
//               Always a wonderful experience with great food and service."
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <cursor />
//     </div>
//   );
// }
// export default Home;

// import React from "react";
// import { motion } from "framer-motion";
// import { Link } from "react-router-dom";
// import InfiniteMovingCards from "./InfiniteMovingCards";
// // import WorldMap from './worldmap';
// // import Cursor from "./cursor";

// // Star component with standout color and shadow
// const Star = ({ filled }) => (
//   <span
//     className={
//       filled
//         ? "text-yellow-500 drop-shadow-[0_1px_2px_rgba(0,0,0,0.45)] text-2xl"
//         : "text-gray-300 text-2xl"
//     }
//     style={{
//       filter: filled ? "drop-shadow(0 0 4px #b8860b)" : undefined,
//       marginRight: 2,
//     }}
//   >
//     ★
//   </span>
// );

// const cardItems = [
//   {
//     type: "image",
//     url: "/media/Home/cakes.jpg",
//     title: "Cakes",
//     description:
//       "Delight in Every Bite - Fresh, Delicious, and Made with Love! ",
//     id: "Cakes",
//   },
//   {
//     type: "image",
//     url: "/media/Home/cupcakes.jpg",
//     title: "Cupcakes",
//     description: "Little Treats, Big Smiles - Sweeten Your Day with Cupcakes!",
//     id: "Cupcakes",
//   },
//   {
//     type: "image",
//     url: "/media/Home/cakepops.jpg",
//     title: "Cake Pops",
//     description: "Sweet Bites of Happiness - Cake Pops Made to Delight!",
//     id: "Cake Pops",
//   },
//   {
//     type: "image",
//     url: "/media/Home/donuts.jpg",
//     title: "Donuts",
//     description: "Donut Worry, Be Happy! 🍩 Fresh, Sweet, and Irresistible!",
//     id: "Donuts",
//   },
//   {
//     type: "image",
//     url: "/media/Home/cookie.jpg",
//     title: "Cookies",
//     description: "Freshly Baked, Perfectly Sweet - One Bite of Happiness! 🍪",
//     id: "Cookies",
//   },
// ];

// function Home() {
//   return (
//     <div>
//       {/* Hero Section */}
//       <div className="relative bg-cream h-screen flex items-center justify-center">
//         {/* Background Image */}
//         <div
//           className="absolute inset-0 w-full h-full object-cover"
//           style={{
//             backgroundImage: "url('/media/Home/main.jpg')",
//             backgroundSize: "cover",
//             backgroundPosition: "center",
//             backgroundRepeat: "no-repeat",
//             zIndex: 0,
//           }}
//         />
//         {/* Content Overlay */}
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
//               Bindi's Bakery
//             </h1>
//             <p className="text-xl text-white mb-8 drop-shadow-lg">
//               Handcrafted pastries and breads baked fresh daily
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <div
//         className="py-12"
//         style={{ backgroundColor: "#E6F0FF" }}
//       >
//         <h1 className="text-3xl font-bold text-primary text-center mb-8">
//           -Our Popular Items-
//         </h1>
//         <InfiniteMovingCards
//           items={cardItems}
//           direction="left"
//           speed="slow"
//           pauseOnHover={true}
//         />
//       </div>

//       <div
//         className="relative h-[28rem] flex items-center justify-end bg-cover bg-center"
//         style={{ backgroundImage: "url('public/images and videos/2.jpg')" }}
//       >
//         <div className="absolute inset-0 bg-black bg-opacity-50"></div>

//         <div className="relative z-10 w-full max-w-md px-6 sm:px-10 lg:px-16 flex flex-col items-end text-right justify-center">
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-white drop-shadow-lg leading-relaxed"
//             style={{ fontFamily: "'Poppins', sans-serif" }}
//           >
//             <p
//               className="text-2xl sm:text-2xl font-semibold"
//               style={{ fontFamily: "'Dancing Script', cursive" }}
//             >
//               Welcome to our bakery! Freshly baked treats delivered to your
//               doorstep. Order now and enjoy!
//             </p>
//           </motion.div>

//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="mt-6"
//           >
//             <Link
//               to="/menu"
//               className="bg-secondary text-white px-8 py-3 text-lg rounded-full hover:bg-accent transition-colors shadow-lg"
//             >
//               View Our Menu
//             </Link>
//           </motion.div>
//         </div>
//       </div>

//        <div className="mt-10 px-8 md:px-16 py-12">
//         <h2 className="text-3xl font-bold text-primary text-center mb-12">
//           -Our Values-
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           <motion.div
//             whileHover={{ scale: 1.07, rotate: 1 }}
//             className="relative bg-gradient-to-tr from-[#FEC9CD] to-[#FFA5C5] p-10 md:p-14 rounded-3xl shadow-2xl border-2 border-[#FEC9CD] flex flex-col items-center transition-all duration-300 hover:shadow-pink-200"
//           >
//             <span className="text-5xl mb-4" role="img" aria-label="Quality">🏆</span>
//             <h3 className="text-2xl font-extrabold text-primary mb-4 tracking-wide text-center">
//               Quality
//             </h3>
//             <p className="text-gray-700 text-lg text-center">
//                We use only the <span className="text-yellow-800 font-bold decoration-yellow-400 decoration-4">finest ingredients</span> and never compromise on quality.
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.07, rotate: -1 }}
//             className="relative bg-gradient-to-tr from-[#FFA5C5] to-[#F2BF89] p-10 md:p-14 rounded-3xl shadow-2xl border-2 border-[#FFA5C5] flex flex-col items-center transition-all duration-300 hover:shadow-yellow-200"
//           >
//             <span className="text-5xl mb-4" role="img" aria-label="Tradition">🎂</span>
//             <h3 className="text-2xl font-extrabold text-primary mb-4 tracking-wide text-center">
//               Tradition
//             </h3>
//             <p className="text-gray-700 text-lg text-center">
//               Our recipes have been <span className="text-pink-800 font-bold decoration-pink-400 decoration-4">perfected over generations</span> of baking.
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.07, rotate: 1 }}
//             className="relative bg-gradient-to-tr from-[#F2BF89] to-[#FEC9CD] p-10 md:p-14 rounded-3xl shadow-2xl border-2 border-[#F2BF89] flex flex-col items-center transition-all duration-300 hover:shadow-yellow-100"
//           >
//             <span className="text-5xl mb-4" role="img" aria-label="Community">🤝</span>
//             <h3 className="text-2xl font-extrabold text-primary mb-4 tracking-wide text-center">
//               Community
//             </h3>
//             <p className="text-gray-700 text-lg text-center">
//               We're proud to be a part of our <span className="text-green-800 font-bold decoration-green-400 decoration-4">local community</span> and give back whenever we can.
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <div className="mt-8 px-8 md:px-16 py-12">
//         <h2 className="text-3xl font-bold text-primary text-center mb-12">
//           -Reviews Of Our Customers-
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
//           {/* Review 1 */}
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FFC6C2] to-[#FAE9DA] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FAE9DA] hover:to-[#FFC6C2] transition duration-300"
//           >
//             <div className="flex items-center mb-4">
//               <img
//                 src="/media/Home/review1.jpg"
//                 alt="John Doe"
//                 className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-primary"
//               />
//               <div>
//                 <h3 className="text-xl font-bold text-gray-800">Tanvi Patange</h3>
//                 <div className="flex">
//                   {[1, 2, 3, 4, 5].map((n) => (
//                     <Star key={n} filled={n <= 5} />
//                   ))}
//                 </div>
//               </div>
//             </div>
//             <p className="text-gray-700 text-lg">
//               "Absolutely amazing experience! The service was top-notch, and the
//               food exceeded expectations. Will definitely be coming back!"
//             </p>
//           </motion.div>

//           {/* Review 2 */}
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#FAE9DA] to-[#C3E0DD] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#C3E0DD] hover:to-[#FAE9DA] transition duration-300"
//           >
//             <div className="flex items-center mb-4">
//               <img
//                 src="/media/Home/review2.jpg"
//                 alt="Jane Smith"
//                 className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-primary"
//               />
//               <div>
//                 <h3 className="text-xl font-bold text-gray-800">Astha Mishra</h3>
//                 <div className="flex">
//                   {[1, 2, 3, 4, 5].map((n) => (
//                     <Star key={n} filled={n <= 4} />
//                   ))}
//                 </div>
//               </div>
//             </div>
//             <p className="text-gray-700 text-lg">
//               "A delightful place to visit! The ambiance is perfect, and the
//               staff is so friendly. I highly recommend trying the desserts!"
//             </p>
//           </motion.div>

//           {/* Review 3 */}
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-gradient-to-r from-[#C3E0DD] to-[#FFC6C2] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FFC6C2] hover:to-[#C3E0DD] transition duration-300"
//           >
//             <div className="flex items-center mb-4">
//               <img
//                 src="/media/Home/review3.jpg"
//                 alt="Alice Johnson"
//                 className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-primary"
//               />
//               <div>
//                 <h3 className="text-xl font-bold text-gray-800">Om Amin</h3>
//                 <div className="flex">
//                   {[1, 2, 3, 4, 5].map((n) => (
//                     <Star key={n} filled={n <= 5} />
//                   ))}
//                 </div>
//               </div>
//             </div>
//             <p className="text-gray-700 text-lg">
//               "I’ve been coming here for years, and the quality never falters.
//               Always a wonderful experience with great food and service."
//             </p>
//           </motion.div>
//         </div>
//       </div>
//       <div className="mt-8 px-8 md:px-16 py-12 bg-[#F9F6FF] rounded-3xl shadow-lg max-w-3xl mx-auto">
//         <h2 className="text-2xl font-bold text-primary text-center mb-8">
//           Add Your Own Review
//         </h2>
//         <form className="flex flex-col gap-6 items-center">
//           <input
//             type="text"
//             placeholder="Your Name"
//             className="w-full max-w-md px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:outline-none text-lg"
//           />
//           <textarea
//             placeholder="Your Review"
//             rows={4}
//             className="w-full max-w-md px-4 py-3 rounded-lg border border-gray-300 focus:border-primary focus:outline-none text-lg resize-none"
//           />
//           <div className="flex items-center gap-2">
//             <span className="text-lg font-semibold text-gray-700">Rating:</span>
//             {[1, 2, 3, 4, 5].map((n) => (
//               <span key={n} className="text-2xl text-yellow-400">★</span>
//             ))}
//           </div>
//           <button
//             type="submit"
//             className="bg-primary text-white px-8 py-3 rounded-full font-semibold text-lg shadow-md hover:bg-secondary transition"
//           >
//             Submit Review
//           </button>
//         </form>
//       </div>

//       <cursor />


//       <cursor />
//     </div>
//   );
// }
// export default Home;

import React, { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import InfiniteMovingCards from "./InfiniteMovingCards";
// import WorldMap from './worldmap';
// import Cursor from "./cursor";

// Customizable Star component for review input
const Star = ({ filled, onClick, size = "text-lg", className = "" }) => (
  <span
    className={`${filled ? "text-yellow-400" : "text-gray-300"} ${size} cursor-pointer transition ${className}`}
    onClick={onClick}
    role={onClick ? "button" : undefined}
    tabIndex={onClick ? 0 : undefined}
    aria-label={onClick ? (filled ? "Unselect star" : "Select star") : undefined}
    style={{ filter: filled ? "drop-shadow(0 0 2px #fbbf24)" : undefined, marginRight: 2 }}
  >
    ★
  </span>
);

const cardItems = [
  {
    type: "image",
    url: "/media/Home/cakes.jpg",
    title: "Cakes",
    description:
      "Delight in Every Bite - Fresh, Delicious, and Made with Love! ",
    id: "Cakes",
  },
  {
    type: "image",
    url: "/media/Home/cupcakes.jpg",
    title: "Cupcakes",
    description: "Little Treats, Big Smiles - Sweeten Your Day with Cupcakes!",
    id: "Cupcakes",
  },
  {
    type: "image",
    url: "/media/Home/donuts.jpg",
    title: "Donuts",
    description: "Donut Worry, Be Happy! 🍩 Fresh, Sweet, and Irresistible!",
    id: "Donuts",
  },
  {
    type: "image",
    url: "/media/Home/cookie.jpg",
    title: "Cookies",
    description: "Freshly Baked, Perfectly Sweet - One Bite of Happiness! 🍪",
    id: "Cookies",
  },
  {
    type: "image",
    url: "/media/Home/cakepops.jpg",
    title: "Cake Pops",
    description: "Sweet Bites of Happiness - Cake Pops Made to Delight!",
    id: "Cake Pops",
  },
];

function Home() {
  // State for Add Review stars
  const [reviewStars, setReviewStars] = useState(0);

  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-cream h-screen flex items-center justify-center">
        {/* Background Image */}
        <div
          className="absolute inset-0 w-full h-full object-cover"
          style={{
            backgroundImage: "url('/media/Home/main.jpg')",
            backgroundSize: "cover",
            backgroundPosition: "center",
            backgroundRepeat: "no-repeat",
            zIndex: 0,
          }}
        />
        {/* Content Overlay */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
              Bindi's Bakery
            </h1>
            <p className="text-xl text-white mb-8 drop-shadow-lg">
              Handcrafted pastries and breads baked fresh daily
            </p>
          </motion.div>
        </div>
      </div>

      <div
        className="py-12"
        style={{ backgroundColor: "#E6F0FF" }}
      >
        <h1 className="text-3xl font-bold text-primary text-center mb-8">
          -Our Popular Items-
        </h1>
        <InfiniteMovingCards
          items={cardItems}
          direction="left"
          speed="slow"
          pauseOnHover={true}
        />
      </div>

      <div
        className="relative h-[28rem] flex items-center justify-end bg-cover bg-center"
        style={{ backgroundImage: "url('public/images and videos/2.jpg')" }}
      >
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        <div className="relative z-10 w-full max-w-md px-6 sm:px-10 lg:px-16 flex flex-col items-end text-right justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white drop-shadow-lg leading-relaxed"
            style={{ fontFamily: "'Poppins', sans-serif" }}
          >
            <p
              className="text-2xl sm:text-2xl font-semibold"
              style={{ fontFamily: "'Dancing Script', cursive" }}
            >
              Welcome to our bakery! Freshly baked treats delivered to your
              doorstep. Order now and enjoy!
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6"
          >
            <Link
              to="/menu"
              className="bg-secondary text-white px-8 py-3 text-lg rounded-full hover:bg-accent transition-colors shadow-lg"
            >
              View Our Menu
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="mt-10 px-8 md:px-16 py-12">
        <h2 className="text-3xl font-bold text-primary text-center mb-12">
          -Our Values-
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <motion.div
            whileHover={{ scale: 1.07, rotate: 1 }}
            className="relative bg-gradient-to-tr from-[#FEC9CD] to-[#FFA5C5] p-10 md:p-14 rounded-3xl shadow-2xl border-2 border-[#FEC9CD] flex flex-col items-center transition-all duration-300 hover:shadow-pink-200"
          >
            <span className="text-5xl mb-4" role="img" aria-label="Quality">🏆</span>
            <h3 className="text-2xl font-extrabold text-primary mb-4 tracking-wide text-center">
              Quality
            </h3>
            <p className="text-gray-700 text-lg text-center">
              We use only the <span className="text-yellow-800 font-bold decoration-yellow-400 decoration-4">finest ingredients</span> and never compromise on quality.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.07, rotate: -1 }}
            className="relative bg-gradient-to-tr from-[#FFA5C5] to-[#F2BF89] p-10 md:p-14 rounded-3xl shadow-2xl border-2 border-[#FFA5C5] flex flex-col items-center transition-all duration-300 hover:shadow-yellow-200"
          >
            <span className="text-5xl mb-4" role="img" aria-label="Tradition">🎂</span>
            <h3 className="text-2xl font-extrabold text-primary mb-4 tracking-wide text-center">
              Tradition
            </h3>
            <p className="text-gray-700 text-lg text-center">
              Our recipes have been <span className="text-pink-800 font-bold decoration-pink-400 decoration-4">perfected over generations</span> of baking.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.07, rotate: 1 }}
            className="relative bg-gradient-to-tr from-[#F2BF89] to-[#FEC9CD] p-10 md:p-14 rounded-3xl shadow-2xl border-2 border-[#F2BF89] flex flex-col items-center transition-all duration-300 hover:shadow-yellow-100"
          >
            <span className="text-5xl mb-4" role="img" aria-label="Community">🤝</span>
            <h3 className="text-2xl font-extrabold text-primary mb-4 tracking-wide text-center">
              Community
            </h3>
            <p className="text-gray-700 text-lg text-center">
              We're proud to be a part of our <span className="text-green-800 font-bold decoration-green-400 decoration-4">local community</span> and give back whenever we can.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mt-8 px-8 md:px-16 py-12">
        <h2 className="text-3xl font-bold text-primary text-center mb-12">
          -Reviews Of Our Customers-
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Review 1 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-[#FFC6C2] to-[#FAE9DA] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FAE9DA] hover:to-[#FFC6C2] transition duration-300"
          >
            <div className="flex items-center mb-4">
              <img
                src="/media/Home/review1.jpg"
                alt="John Doe"
                className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-primary"
              />
              <div>
                <h3 className="text-xl font-bold text-gray-800">Tanvi Patange</h3>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} filled={n <= 5} />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-700 text-lg">
              "Absolutely amazing experience! The service was top-notch, and the
              food exceeded expectations. Will definitely be coming back!"
            </p>
          </motion.div>

          {/* Review 2 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-[#FAE9DA] to-[#C3E0DD] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#C3E0DD] hover:to-[#FAE9DA] transition duration-300"
          >
            <div className="flex items-center mb-4">
              <img
                src="/media/Home/review2.jpg"
                alt="Jane Smith"
                className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-primary"
              />
              <div>
                <h3 className="text-xl font-bold text-gray-800">Astha Mishra</h3>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} filled={n <= 4} />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-700 text-lg">
              "A delightful place to visit! The ambiance is perfect, and the
              staff is so friendly. I highly recommend trying the desserts!"
            </p>
          </motion.div>

          {/* Review 3 */}
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-[#C3E0DD] to-[#FFC6C2] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FFC6C2] hover:to-[#C3E0DD] transition duration-300"
          >
            <div className="flex items-center mb-4">
              <img
                src="/media/Home/review3.jpg"
                alt="Alice Johnson"
                className="w-12 h-12 rounded-full object-cover mr-4 border-2 border-primary"
              />
              <div>
                <h3 className="text-xl font-bold text-gray-800">Om Amin</h3>
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((n) => (
                    <Star key={n} filled={n <= 5} />
                  ))}
                </div>
              </div>
            </div>
            <p className="text-gray-700 text-lg">
              "I’ve been coming here for years, and the quality never falters.
              Always a wonderful experience with great food and service."
            </p>
          </motion.div>
        </div>
      </div>

      {/* Add Your Own Review Section */}
      <div className="mt-10 mb-20 px-2 md:px-4 py-6 bg-gradient-to-br from-[#e0e7ff] to-[#f0fdfa] rounded-xl shadow-lg max-w-xs mx-auto">
        <h2 className="text-base font-bold text-primary text-center mb-3">
          Add Your Own Review
        </h2>
        <form className="flex flex-col gap-2 items-center">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full max-w-xs px-2 py-1 rounded-md border border-gray-300 focus:border-primary focus:outline-none text-sm"
          />
          <textarea
            placeholder="Your Review"
            rows={2}
            className="w-full max-w-xs px-2 py-1 rounded-md border border-gray-300 focus:border-primary focus:outline-none text-sm resize-none"
          />
          <div className="flex items-center gap-1">
            <span className="text-sm font-semibold text-gray-700">Rating:</span>
            {[1, 2, 3, 4, 5].map((n) => (
              <Star
                key={n}
                filled={n <= reviewStars}
                onClick={() => setReviewStars(n)}
                size="text-lg"
                className="hover:scale-125"
              />
            ))}
          </div>
          <button
            type="submit"
            className="bg-[#1da1f2] text-white px-4 py-1.5 rounded-full font-semibold text-sm shadow-md hover:bg-[#0d8ddb] transition"
          >
            Submit
          </button>
        </form>
      </div>
    </div>
  );
}

export default Home;