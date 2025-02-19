// // import React from 'react';
// // import { motion } from 'framer-motion';
// // import { Link } from 'react-router-dom';

// // function Home() {
// //   return (
// //     <div>
// //       {/* Hero Section */}
// //       <div className="relative bg-cream">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32">
// //           <motion.div
// //             initial={{ opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8 }}
// //             className="text-center"
// //           >
// //             <h1 className="text-5xl md:text-6xl font-bold text-primary mb-6">
// //               Bindi's Bakery
// //             </h1>
// //             <p className="text-xl text-tertiary mb-8">
// //               Handcrafted pastries and breads baked fresh daily
// //             </p>
// //             <Link
// //               to="/menu"
// //               className="bg-secondary text-white px-8 py-3 rounded-full hover:bg-accent transition-colors"
// //             >
// //               View Our Menu
// //             </Link>
// //           </motion.div>
// //         </div>
// //         <div className="custom-shape">
// //           <svg data-name="Layer 1" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 120" preserveAspectRatio="none">
// //             <path d="M321.39,56.44c58-10.79,114.16-30.13,172-41.86,82.39-16.72,168.19-17.73,250.45-.39C823.78,31,906.67,72,985.66,92.83c70.05,18.48,146.53,26.09,214.34,3V0H0V27.35A600.21,600.21,0,0,0,321.39,56.44Z" className="fill-white"></path>
// //           </svg>
// //         </div>
// //       </div>

// //       {/* Featured Products */}
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
// //         <h2 className="text-4xl font-bold text-center text-primary mb-12">
// //           Our Specialties
// //         </h2>
// //         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
// //           <motion.div
// //             whileHover={{ scale: 1.05 }}
// //             className="bg-cream rounded-lg shadow-lg overflow-hidden"
// //           >
// //             <img
// //               src="public\images\croissant.jpeg"
// //               alt="Croissants"
// //               className="w-full h-64 object-cover"
// //             />
// //             <div className="p-6">
// //               <h3 className="text-xl font-bold text-primary mb-2">
// //                 Fresh Croissants
// //               </h3>
// //               <p className="text-tertiary">
// //                 Buttery, flaky, and baked to golden perfection
// //               </p>
// //             </div>
// //           </motion.div>

// //           <motion.div
// //             whileHover={{ scale: 1.05 }}
// //             className="bg-cream rounded-lg shadow-lg overflow-hidden"
// //           >
// //             <img
// //               src="public\images\doughnut.jpg"
// //               alt="Doughnuts"
// //               className="w-full h-64 object-cover"
// //             />
// //             <div className="p-6">
// //               <h3 className="text-xl font-bold text-primary mb-2">
// //                 Doughnuts
// //               </h3>
// //               <p className="text-tertiary">
// //                 little rings of happiness, sprinkled with joy and filled with sweetness.
// //               </p>
// //             </div>
// //           </motion.div>

// //           <motion.div
// //             whileHover={{ scale: 1.05 }}
// //             className="bg-cream rounded-lg shadow-lg overflow-hidden"
// //           >
// //             <img
// //               src="public\images\macaroon.jpg"
// //               alt="French Macarons"
// //               className="w-full h-64 object-cover"
// //             />
// //             <div className="p-6">
// //               <h3 className="text-xl font-bold text-primary mb-2">
// //                 French Macarons
// //               </h3>
// //               <p className="text-tertiary">
// //                 Delicate almond cookies with various fillings
// //               </p>
// //             </div>
// //           </motion.div>
// //         </div>
// //       </div>

// //       {/* Call to Action */}
// //       <div className="bg-accent py-24">
// //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
// //           <h2 className="text-4xl font-bold text-primary mb-8">
// //             Special Orders & Catering
// //           </h2>
// //           <p className="text-xl text-primary mb-8">
// //             Planning a special event? Let us create something extraordinary for you.
// //           </p>
// //           <Link
// //             to="/contact"
// //             className="bg-secondary text-white px-8 py-3 rounded-full hover:bg-tertiary transition-colors"
// //           >
// //             Contact Us
// //           </Link>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default Home;
// import React from 'react';
// import { motion } from 'framer-motion';
// import { Link } from 'react-router-dom';
// import InfiniteMovingCards from './infinitemovingcards';
// // import WorldMap from './worldmap';
// import Cursor from './Cursor';
// const cardItems = [
//   {
//     type: 'video',
//     url: '/videos/cake.mp4',
//     title: 'Cakes',
//     description: 'Delight in Every Bite - Fresh, Delicious, and Made with Love! ',
//     id: 'Cakes'
//   },
//   {
//     type: 'video',
//     url: '/videos/cupcakes.mp4',
//     title: 'Cupcakes',
//     description: 'Little Treats, Big Smiles - Sweeten Your Day with Cupcakes!',
//     id: 'Cupcakes'
//   },
//   {
//     type: 'video',
//     url: '/videos/cakepops.mp4',
//     title: 'Cake Pops',
//     description: 'weet Bites of Happiness - Cake Pops Made to Delight!',
//     id: 'Cake Pops'
//   },
//   {
//     type: 'video',
//     url: '/videos/donut.mp4',
//     title: 'Donuts',
//     description: 'Donut Worry, Be Happy! 🍩 Fresh, Sweet, and Irresistible!',
//     id: 'Donuts'
//   },
//   {
//     type: 'video',
//     url: '/videos/cookies.mp4',
//     title: 'Cookies',
//     description: 'Freshly Baked, Perfectly Sweet - One Bite of Happiness! 🍪',
//     id: 'Cookies'
//   }
// ];

// function Home() {
//   return (
//     <div>
//       {/* Hero Section */}
//       <div className="relative bg-cream h-screen flex items-center justify-center">
//         {/* Background Video */}
//         <video
//           autoPlay
//           loop
//           muted
//           playsInline
//           className="absolute inset-0 w-full h-full object-cover"
//         >
//           <source src="\videos\main.mp4" type="video/mp4" />
//           Your browser does not support the video tag.
//         </video>

//         {/* Content Overlay */}
//         <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8 }}
//           >
//             <h1 className="text-5xl md:text-6xl font-bold text-white mb-6 drop-shadow-lg">
//               Bindi's Cupcakery
//             </h1>
//             <p className="text-xl text-white mb-8 drop-shadow-lg">
//               Handcrafted pastries and breads baked fresh daily
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <div className="py-12 bg-cream">
//         <h2 className="text-3xl font-bold text-primary text-center mb-8">
//           Our Popular Items
//         </h2>
//         <InfiniteMovingCards
//           items={cardItems}
//           direction="left"
//           speed="slow"
//           pauseOnHover={true}
//         />
//       </div>

//       <div
//         className="relative h-screen flex items-center justify-center bg-cover bg-center"
//         style={{ backgroundImage: "url('public/images and videos/2.jpg')" }}
//       >
//         {/* Dark Overlay for Better Readability */}
//         <div className="absolute inset-0 bg-black bg-opacity-50"></div>

//         {/* Content Positioned to the Right and Centered Vertically */}
//         <div className="relative z-10 w-full max-w-3xl px-6 sm:px-10 lg:px-16 flex flex-col items-end text-right justify-center">
//           <motion.div
//             initial={{ opacity: 0, x: 20 }}
//             animate={{ opacity: 1, x: 0 }}
//             transition={{ duration: 0.8 }}
//             className="text-white drop-shadow-lg leading-relaxed"
//           >
//             <p className="text-xl sm:text-2xl">
//               Welcome to our cloud kitchen bakery, where every treat is baked fresh with love and delivered right to your doorstep!
//               We use the finest ingredients to create delicious, homemade delights just for you. Whether you’re craving cakes, cookies, or pastries, we have something special for every occasion.
//               Order now and let us bring sweetness and joy straight to you!
//             </p>
//           </motion.div>

//           {/* Button Positioned Below the Text */}
//           <motion.div
//             initial={{ opacity: 0, y: 20 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="mt-6"
//           >
//             <Link
//               to="/menu"
//               className="bg-secondary text-white px-12 py-4 text-xl rounded-full hover:bg-accent transition-colors shadow-lg"
//             >
//               View Our Menu
//             </Link>
//           </motion.div>
//         </div>
//       </div>

//       <div className="mt-24">
//         <h2 className="text-3xl font-bold text-primary text-center mb-12">
//           Our Values
//         </h2>
//         <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-white p-8 rounded-lg shadow-lg"
//           >
//             <h3 className="text-xl font-bold text-primary mb-4">Quality</h3>
//             <p className="text-gray-600">
//               We use only the finest ingredients and never compromise on quality.
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-white p-8 rounded-lg shadow-lg"
//           >
//             <h3 className="text-xl font-bold text-primary mb-4">Tradition</h3>
//             <p className="text-gray-600">
//               Our recipes have been perfected over generations of baking.
//             </p>
//           </motion.div>

//           <motion.div
//             whileHover={{ scale: 1.05 }}
//             className="bg-white p-8 rounded-lg shadow-lg"
//           >
//             <h3 className="text-xl font-bold text-primary mb-4">Community</h3>
//             <p className="text-gray-600">
//               We're proud to be a part of our local community and give back whenever we can.
//             </p>
//           </motion.div>
//         </div>
//       </div>

//       <cursor />


//     </div>
//   );
// }

// export default Home;

import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import InfiniteMovingCards from './infinitemovingcards';
// import WorldMap from './worldmap';
import Cursor from './cursor';
const cardItems = [
  {
    type: 'video',
    url: '/images and videos/3992584-uhd_4096_2160_25fps.mp4',
    title: 'Cakes',
    description: 'Delight in Every Bite - Fresh, Delicious, and Made with Love! ',
    id: 'Cakes'
  },
  {
    type: 'video',
    url: '/images and videos/5515577-hd_1080_1920_25fps.mp4',
    title: 'Cupcakes',
    description: 'Little Treats, Big Smiles - Sweeten Your Day with Cupcakes!',
    id: 'Cupcakes'
  },
  {
    type: 'video',
    url: '/images and videos/8901122-hd_1080_1920_25fps.mp4',
    title: 'Cake Pops',
    description: 'weet Bites of Happiness - Cake Pops Made to Delight!',
    id: 'Cake Pops'
  },
  {
    type: 'video',
    url: '/images and videos/4109580-hd_1920_1080_25fps.mp4',
    title: 'Donuts',
    description: 'Donut Worry, Be Happy! 🍩 Fresh, Sweet, and Irresistible!',
    id: 'Donuts'
  },
  {
    type: 'video',
    url: '/images and videos/13156215-uhd_2160_3840_24fps.mp4',
    title: 'Cookies',
    description: 'Freshly Baked, Perfectly Sweet - One Bite of Happiness! 🍪',
    id: 'Cookies'
  }
];

function Home() {
  return (
    <div>
      {/* Hero Section */}
      <div className="relative bg-cream h-screen flex items-center justify-center">
        {/* Background Video */}
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute inset-0 w-full h-full object-cover"
        >
          <source src="\images and videos\4686878-uhd_4096_2160_25fps.mp4" type="video/mp4" />
          Your browser does not support the video tag.
        </video>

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
      {/* <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <h2 className="text-4xl font-bold text-center text-primary mb-12">
          Our Specialties
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-cream rounded-lg shadow-lg overflow-hidden"
          >
            <img
              src="\images\croissant.jpeg"
              alt="Croissants"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary mb-2">
                Fresh Croissants
              </h3>
              <p className="text-tertiary">
                Buttery, flaky, and baked to golden perfection
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-cream rounded-lg shadow-lg overflow-hidden"
          >
            <img
              src="\images\doughnut.jpg"
              alt="Doughnuts"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary mb-2">
                Doughnuts
              </h3>
              <p className="text-tertiary">
                little rings of happiness, sprinkled with joy and filled with sweetness.
              </p>
            </div>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-cream rounded-lg shadow-lg overflow-hidden"
          >
            <img
              src="\images\macaroon.jpg"
              alt="French Macarons"
              className="w-full h-64 object-cover"
            />
            <div className="p-6">
              <h3 className="text-xl font-bold text-primary mb-2">
                French Macarons
              </h3>
              <p className="text-tertiary">
                Delicate almond cookies with various fillings
              </p>
            </div>
          </motion.div>
        </div>
      </div> */}

      {/* Call to Action
      <div className="bg-accent py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-primary mb-8">
            Special Orders & Catering
          </h2>
          <p className="text-xl text-primary mb-8">
            Planning a special event? Let us create something extraordinary for you.
          </p>
          <Link
            to="/contact"
            className="bg-secondary text-white px-8 py-3 rounded-full hover:bg-tertiary transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div> */}

      <div className="py-12 bg-cream">
        <h1 className="text-3xl font-bold text-primary text-center mb-8">
          Our Popular Items
        </h1>
        <InfiniteMovingCards
          items={cardItems}
          direction="left"
          speed="slow"
          pauseOnHover={true}
        />
      </div>
      <div
        className="relative h-screen flex items-center justify-center bg-cover bg-center"
        style={{ backgroundImage: "url('public/images and videos/2.jpg')" }}
      >
        {/* Dark Overlay for Better Readability */}
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>

        {/* Content Positioned to the Right and Centered Vertically */}
        <div className="relative z-10 w-full max-w-3xl px-6 sm:px-10 lg:px-16 flex flex-col items-end text-right justify-center">
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="text-white drop-shadow-lg leading-relaxed"
          >
            <p className="text-xl sm:text-2xl">
              Welcome to our cloud kitchen bakery, where every treat is baked fresh with love and delivered right to your doorstep!
              We use the finest ingredients to create delicious, homemade delights just for you. Whether you’re craving cakes, cookies, or pastries, we have something special for every occasion.
              Order now and let us bring sweetness and joy straight to you!
            </p>
          </motion.div>

          {/* Button Positioned Below the Text */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="mt-6"
          >
            <Link
              to="/menu"
              className="bg-secondary text-white px-12 py-4 text-xl rounded-full hover:bg-accent transition-colors shadow-lg"
            >
              View Our Menu
            </Link>
          </motion.div>
        </div>
      </div>

      <div className="mt-24 px-8 md:px-16 py-12">
        <h2 className="text-3xl font-bold text-primary text-center mb-12">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-[#FEC9CD] to-[#FFA5C5] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FFA5C5] hover:to-[#FEC9CD] transition duration-300"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Quality</h3>
            <p className="text-gray-700 text-lg">
              We use only the finest ingredients and never compromise on quality.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-[#FFA5C5] to-[#F2BF89] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#F2BF89] hover:to-[#FFA5C5] transition duration-300"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Tradition</h3>
            <p className="text-gray-700 text-lg">
              Our recipes have been perfected over generations of baking.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-[#F2BF89] to-[#FEC9CD] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FEC9CD] hover:to-[#F2BF89] transition duration-300"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Community</h3>
            <p className="text-gray-700 text-lg">
              We're proud to be a part of our local community and give back whenever we can.
            </p>
          </motion.div>
        </div>
      </div>

      <div className="mt-24 px-8 md:px-16 py-12">
        <h2 className="text-3xl font-bold text-primary text-center mb-12">
          Reviews Of Our Customers
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-[#FFC6C2] to-[#FAE9DA] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FAE9DA] hover:to-[#FFC6C2] transition duration-300"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">John Doe</h3>
            <p className="text-gray-700 text-lg">
              "Absolutely amazing experience! The service was top-notch, and the food exceeded expectations. Will definitely be coming back!"
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-[#FAE9DA] to-[#C3E0DD] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#C3E0DD] hover:to-[#FAE9DA] transition duration-300"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Jane Smith</h3>
            <p className="text-gray-700 text-lg">
              "A delightful place to visit! The ambiance is perfect, and the staff is so friendly. I highly recommend trying the desserts!"
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-gradient-to-r from-[#C3E0DD] to-[#FFC6C2] p-12 md:p-16 rounded-xl shadow-lg hover:from-[#FFC6C2] hover:to-[#C3E0DD] transition duration-300"
          >
            <h3 className="text-xl font-bold text-gray-800 mb-6">Alice Johnson</h3>
            <p className="text-gray-700 text-lg">
              "I’ve been coming here for years, and the quality never falters. Always a wonderful experience with great food and service."
            </p>
          </motion.div>
        </div>
      </div>

      <cursor />

    </div>
  );
}

export default Home;