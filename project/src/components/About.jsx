// // // import React from 'react';
// // // import { motion } from 'framer-motion';
// // // import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';

// // // function FlashCard({ title, description, image }) {
// // //   return (
// // //     <motion.div
// // //       initial={{ opacity: 0, y: 20 }}
// // //       animate={{ opacity: 1, y: 0 }}
// // //       whileHover={{ scale: 1.05 }}
// // //       className="bg-white rounded-xl shadow-lg overflow-hidden w-full max-w-[400px]"
// // //     >
// // //       <div className="h-96 overflow-hidden">
// // //         <img 
// // //           src={image} 
// // //           alt={title} 
// // //           className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300" 
// // //         />
// // //       </div>
// // //       <div className="p-8">
// // //         <h3 className="text-2xl font-bold text-primary mb-3">{title}</h3>
// // //         <p className="text-lg text-gray-600">{description}</p>
// // //       </div>
// // //     </motion.div>
// // //   );
// // // }

// // // function About() {
// // //   const features = [
// // //     {
// // //       title: "Pure Vegetarian & Eggless",
// // //       description: "All our delicacies are 100% vegetarian and eggless.",
// // //       image: "/images/veg-badge.jpg"
// // //     },
// // //     {
// // //       title: "Homemade Freshness",
// // //       description: "Crafted with love, free from preservatives.",
// // //       image: "/images/freshness.jpg"
// // //     },
// // //     {
// // //       title: "Natural Ingredients",
// // //       description: "Only the finest natural ingredients used.",
// // //       image: "/images/ingredients.jpg"
// // //     },
// // //     {
// // //       title: "Custom Hampers",
// // //       description: "Personalized hampers for all occasions.",
// // //       image: "/images/hampers.jpg"
// // //     }
// // //   ];

// // //   return (
// // //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
// // //       <motion.div
// // //         initial={{ opacity: 0, y: 20 }}
// // //         animate={{ opacity: 1, y: 0 }}
// // //         transition={{ duration: 0.8 }}
// // //         className="text-center mb-16"
// // //       >
// // //         <h1 className="text-4xl font-bold text-primary mb-6">
// // //           Welcome to Bindi's Cupcakery
// // //         </h1>
// // //         <p className="text-xl text-gray-600 max-w-3xl mx-auto">
// // //           A home-based bakery in Parle Point, Surat, crafting delicious moments with love and care.
// // //         </p>
// // //       </motion.div>

// // //       <div className="flex flex-col items-center gap-16">
// // //         <motion.div
// // //           initial={{ opacity: 0, y: -50 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.8, delay: 0.2 }}
// // //           className="w-full max-w-3xl"
// // //         >
// // //           <img
// // //             src="/images/home-bakery.jpg"
// // //             alt="Bindi's Cupcakery Kitchen"
// // //             className="rounded-lg shadow-xl w-full h-auto"
// // //           />
// // //         </motion.div>

// // //         <motion.div
// // //           initial={{ opacity: 0, y: 50 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.8, delay: 0.4 }}
// // //           className="space-y-6 max-w-2xl text-center"
// // //         >
// // //           <h2 className="text-3xl font-semibold text-primary">Our Story</h2>
// // //           <p className="text-lg text-gray-600">
// // //             Started by Bindi Malji, our journey began with a passion for creating perfect desserts that bring smiles to every face. We've grown from a simple home kitchen to becoming Surat's beloved destination for pure vegetarian desserts.
// // //           </p>
// // //         </motion.div>

// // //         <motion.div
// // //           initial={{ opacity: 0, y: 50 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.8, delay: 0.6 }}
// // //           className="w-full"
// // //         >
// // //           <h2 className="text-3xl font-semibold text-primary text-center mb-12">
// // //             What Makes Us Special
// // //           </h2>
// // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 place-items-center">
// // //             {features.map((feature, index) => (
// // //               <FlashCard
// // //                 key={index}
// // //                 title={feature.title}
// // //                 description={feature.description}
// // //                 image={feature.image}
// // //               />
// // //             ))}
// // //           </div>
// // //         </motion.div>

// // //         <motion.div
// // //           initial={{ opacity: 0, y: 20 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.8, delay: 0.8 }}
// // //           className="text-center mt-8"
// // //         >
// // //           <h3 className="text-2xl font-semibold text-primary mb-8">Connect With Us</h3>
// // //           <div className="flex justify-center space-x-8">
// // //             <a href="https://instagram.com/bindis_cupcakery" className="text-4xl text-pink-500 hover:text-pink-600 transition-colors">
// // //               <FaInstagram />
// // //             </a>
// // //             <a href="https://wa.me/yourwhatsappnumber" className="text-4xl text-green-500 hover:text-green-600 transition-colors">
// // //               <FaWhatsapp />
// // //             </a>
// // //             <a href="https://facebook.com/bindiscupcakery" className="text-4xl text-blue-500 hover:text-blue-600 transition-colors">
// // //               <FaFacebook />
// // //             </a>
// // //           </div>
// // //         </motion.div>
// // //       </div>
// // //     </div>
// // //   );import React from 'react';
// // // import { motion } from 'framer-motion';
// // // import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';

// // // function FlashCard({ title, description, image }) {
// // //   return (
// // //     <motion.div
// // //       initial={{ opacity: 0, y: 20 }}
// // //       animate={{ opacity: 1, y: 0 }}
// // //       whileHover={{ scale: 1.05 }}
// // //       className="bg-white rounded-xl shadow-lg overflow-hidden w-full max-w-[350px]"
// // //     >
// // //       <div className="h-72 overflow-hidden">
// // //         <img src={image} alt={title} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300" />
// // //       </div>
// // //       <div className="p-6">
// // //         <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
// // //         <p className="text-gray-600">{description}</p>
// // //       </div>
// // //     </motion.div>
// // //   );
// // // }

// // // function About() {
// // //   const features = [
// // //     {
// // //       title: "Pure Vegetarian & Eggless",
// // //       description: "All our delicacies are 100% vegetarian and eggless.",
// // //       image: "/images/veg-badge.jpg"
// // //     },
// // //     {
// // //       title: "Homemade Freshness",
// // //       description: "Crafted with love, free from preservatives.",
// // //       image: "/images/freshness.jpg"
// // //     },
// // //     {
// // //       title: "Natural Ingredients",
// // //       description: "Only the finest natural ingredients used.",
// // //       image: "/images/ingredients.jpg"
// // //     },
// // //     {
// // //       title: "Custom Hampers",
// // //       description: "Personalized hampers for all occasions.",
// // //       image: "/images/hampers.jpg"
// // //     }
// // //   ];

// // //   return (
// // //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
// // //       <motion.div
// // //         initial={{ opacity: 0, y: 20 }}
// // //         animate={{ opacity: 1, y: 0 }}
// // //         transition={{ duration: 0.8 }}
// // //         className="text-center mb-16"
// // //       >
// // //         <h1 className="text-4xl font-bold text-primary mb-6">Welcome to Bindi's Cupcakery</h1>
// // //         <p className="text-xl text-gray-600 max-w-3xl mx-auto">A home-based bakery in Parle Point, Surat, crafting delicious moments with love and care.</p>
// // //       </motion.div>

// // //       <div className="flex flex-col items-center gap-16">
// // //         <motion.div
// // //           initial={{ opacity: 0, y: -50 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.8, delay: 0.2 }}
// // //           className="w-full max-w-3xl"
// // //         >
// // //           <img src="/images/home-bakery.jpg" alt="Bindi's Cupcakery Kitchen" className="rounded-lg shadow-xl w-full h-auto" />
// // //         </motion.div>

// // //         <motion.div
// // //           initial={{ opacity: 0, y: 50 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.8, delay: 0.4 }}
// // //           className="space-y-6 max-w-2xl text-center"
// // //         >
// // //           <h2 className="text-3xl font-semibold text-primary">Our Story</h2>
// // //           <p className="text-lg text-gray-600">Started by Bindi Malji, our journey began with a passion for creating perfect desserts that bring smiles to every face. We've grown from a simple home kitchen to becoming Surat's beloved destination for pure vegetarian desserts.</p>
// // //         </motion.div>

// // //         <motion.div
// // //           initial={{ opacity: 0, y: 50 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.8, delay: 0.6 }}
// // //           className="w-full"
// // //         >
// // //           <h2 className="text-3xl font-semibold text-primary text-center mb-12">What Makes Us Special</h2>
// // //           <div className="grid grid-cols-1 md:grid-cols-2 gap-8 place-items-center">
// // //             {features.map((feature, index) => (
// // //               <FlashCard key={index} title={feature.title} description={feature.description} image={feature.image} />
// // //             ))}
// // //           </div>
// // //         </motion.div>

// // //         <motion.div
// // //           initial={{ opacity: 0, y: 20 }}
// // //           animate={{ opacity: 1, y: 0 }}
// // //           transition={{ duration: 0.8, delay: 0.8 }}
// // //           className="text-center mt-8"
// // //         >
// // //           <h3 className="text-2xl font-semibold text-primary mb-8">Connect With Us</h3>
// // //           <div className="flex justify-center space-x-8">
// // //             <a href="https://instagram.com/bindis_cupcakery" className="text-4xl text-pink-500 hover:text-pink-600 transition-colors"><FaInstagram /></a>
// // //             <a href="https://wa.me/yourwhatsappnumber" className="text-4xl text-green-500 hover:text-green-600 transition-colors"><FaWhatsapp /></a>
// // //             <a href="https://facebook.com/bindiscupcakery" className="text-4xl text-blue-500 hover:text-blue-600 transition-colors"><FaFacebook /></a>
// // //           </div>
// // //         </motion.div>
// // //       </div>
// // //     </div>
// // //   );
// // // }

// // // // export default About;


// // import React from 'react';
// // import { motion } from 'framer-motion';
// // import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';

// // function FlashCard({ title, description, image }) {
// //   return (
// //     <motion.div
// //       initial={{ opacity: 0, y: 20 }}
// //       animate={{ opacity: 1, y: 0 }}
// //       whileHover={{ scale: 1.05 }}
// //       className="bg-white rounded-xl shadow-lg overflow-hidden w-[280px]"
// //     >
// //       <div className="h-72 overflow-hidden">
// //         <img 
// //           src={image} 
// //           alt={title} 
// //           className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300" 
// //         />
// //       </div>
// //       <div className="p-6">
// //         <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
// //         <p className="text-sm text-gray-600">{description}</p>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // function About() {
// //   const features = [
    
// //     {
// //       title: "Homemade Freshness",
// //       description: "Crafted with love, free from preservatives.",
// //       image: "/images/freshness.jpg"
// //     },
// //     {
// //       title: "Natural Ingredients",
// //       description: "Only the finest natural ingredients used.",
// //       image: "/images/Naturaling.jpg"
// //     },
// //     {
// //       title: "Pure Vegetarian & Eggless",
// //       description: "All our delicacies are 100% vegetarian and eggless.",
// //       image: "/images/eggless.jpg"
// //     },
// //     {
// //       title: "Custom Hampers",
// //       description: "Personalized hampers for all occasions.",
// //       image: "/images/hampers.jpg"
// //     }
// //   ];

// //   return (
// //     <div className="w-full">
// //       <div className="relative h-screen mb-16">
// //         <video 
// //           autoPlay 
// //           loop 
// //           muted 
// //           playsInline
// //           className="absolute top-0 left-0 w-full h-full object-cover"
// //         >
// //           <source src="/videos/donut.mp4" type="video/mp4" />
// //         </video>
        
// //         <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        
// //         <motion.div
// //           initial={{ opacity: 0, y: 20 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           transition={{ duration: 0.8 }}
// //           className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4"
// //         >
// //           <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
// //             Welcome to Bindi's Cupcakery
// //           </h1>
// //           <p className="text-xl sm:text-2xl text-white max-w-3xl">
// //             A home-based bakery in Parle Point, Surat, crafting delicious moments with love and care.
// //           </p>
// //         </motion.div>
// //       </div>

// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
// //         <div className="flex flex-col items-center gap-16">
// //           <motion.div
// //             initial={{ opacity: 0, y: -50 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8, delay: 0.2 }}
// //             className="w-full max-w-3xl"
// //           >
// //             <img
// //               src="/images/home-bakery.jpg"
// //               alt="Bindi's Cupcakery Kitchen"
// //               className="rounded-lg shadow-xl w-full h-auto"
// //             />
// //           </motion.div>

// //           <motion.div
// //             initial={{ opacity: 0, y: 50 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8, delay: 0.4 }}
// //             className="space-y-6 max-w-2xl text-center"
// //           >
// //             <h2 className="text-3xl font-semibold text-primary">Our Story</h2>
// //             <p className="text-lg text-gray-600">
// //               Started by Bindi Malji, our journey began with a passion for creating perfect desserts that bring smiles to every face. We've grown from a simple home kitchen to becoming Surat's beloved destination for pure vegetarian desserts.
// //             </p>
// //           </motion.div>

// //           <motion.div
// //             initial={{ opacity: 0, y: 50 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8, delay: 0.6 }}
// //             className="w-full"
// //           >
// //             <h2 className="text-3xl font-semibold text-primary text-center mb-12">
// //               What Makes Us Special
// //             </h2>
// //             <div className="flex flex-row justify-center gap-6">
// //               {features.map((feature, index) => (
// //                 <FlashCard
// //                   key={index}
// //                   title={feature.title}
// //                   description={feature.description}
// //                   image={feature.image}
// //                 />
// //               ))}
// //             </div>
// //           </motion.div>

// //           <motion.div
// //             initial={{ opacity: 0, y: 20 }}
// //             animate={{ opacity: 1, y: 0 }}
// //             transition={{ duration: 0.8, delay: 0.8 }}
// //             className="text-center mt-8"
// //           >
// //             <h3 className="text-2xl font-semibold text-primary mb-8">Connect With Us</h3>
// //             <div className="flex justify-center space-x-8">
// //               <a href="https://instagram.com/bindis_cupcakery" className="text-4xl text-pink-500 hover:text-pink-600 transition-colors">
// //                 <FaInstagram />
// //               </a>
// //               <a href="https://wa.me/yourwhatsappnumber" className="text-4xl text-green-500 hover:text-green-600 transition-colors">
// //                 <FaWhatsapp />
// //               </a>
// //               <a href="https://facebook.com/bindiscupcakery" className="text-4xl text-blue-500 hover:text-blue-600 transition-colors">
// //                 <FaFacebook />
// //               </a>
// //             </div>
// //           </motion.div>
// //         </div>
// //       </div>
// //     </div>
// //   );
// // }

// // export default About;

// import React from 'react';
// import { motion } from 'framer-motion';
// import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';
// import { Link } from 'react-router-dom';

// function FlashCard({ title, description, image }) {
//   return (
//     <motion.div
//       initial={{ opacity: 0, y: 20 }}
//       animate={{ opacity: 1, y: 0 }}
//       whileHover={{ scale: 1.05 }}
//       className="bg-white rounded-xl shadow-lg overflow-hidden w-[280px]"
//     >
//       <div className="h-72 overflow-hidden">
//         <img 
//           src={image} 
//           alt={title} 
//           className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300" 
//         />
//       </div>
//       <div className="p-6">
//         <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
//         <p className="text-sm text-gray-600">{description}</p>
//       </div>
//     </motion.div>
//   );
// }

// function About() {
//   const features = [
//     {
//       title: "Homemade Freshness",
//       description: "Crafted with love, free from preservatives.",
//       image: "/images/freshness.jpg"
//     },
//     {
//       title: "Natural Ingredients",
//       description: "Only the finest natural ingredients used.",
//       image: "/images/Naturaling.jpg"
//     },
//     {
//       title: "Pure Vegetarian & Eggless",
//       description: "All our delicacies are 100% vegetarian and eggless.",
//       image: "/images/eggless.jpg"
//     },
//     {
//       title: "Custom Hampers",
//       description: "Personalized hampers for all occasions.",
//       image: "/images/hampers.jpg"
//     }
//   ];

//   return (
//     // <div className="w-full">
//     //   <div className="relative h-screen mb-16">
//     //     <video 
//     //       autoPlay 
//     //       loop 
//     //       muted 
//     //       playsInline
//     //       className="absolute top-0 left-0 w-full h-full object-cover"
//     //     >
//     //       <source src="/videos/donut.mp4" type="video/mp4" />
//     //     </video>
        
//     //     <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        
//     //     <motion.div
//     //       initial={{ opacity: 0, y: 20 }}
//     //       animate={{ opacity: 1, y: 0 }}
//     //       transition={{ duration: 0.8 }}
//     //       className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4"
//     //     >
//     //       <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
//     //         Welcome to Bindi's Cupcakery
//     //       </h1>
//     //       <p className="text-xl sm:text-2xl text-white max-w-3xl">
//     //         A home-based bakery in Parle Point, Surat, crafting delicious moments with love and care.
//     //       </p>
//     //     </motion.div>
//     //   </div>

//     //   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//     //     <div className="flex flex-col items-center gap-16">
//     //       <motion.div
//     //         initial={{ opacity: 0, y: -50 }}
//     //         animate={{ opacity: 1, y: 0 }}
//     //         transition={{ duration: 0.8, delay: 0.2 }}
//     //         className="w-full max-w-3xl"
//     //       >
//     //         <img
//     //           src="/images/home-bakery.jpg"
//     //           alt="Bindi's Cupcakery Kitchen"
//     //           className="rounded-lg shadow-xl w-full h-auto"
//     //         />
//     //       </motion.div>

//     //       <motion.div
//     //         initial={{ opacity: 0, y: 50 }}
//     //         animate={{ opacity: 1, y: 0 }}
//     //         transition={{ duration: 0.8, delay: 0.4 }}
//     //         className="space-y-6 max-w-2xl text-center"
//     //       >
//     //         <h2 className="text-3xl font-semibold text-primary">Our Story</h2>
//     //         <p className="text-lg text-gray-600">
//     //           Started by Bindi Malji, our journey began with a passion for creating perfect desserts that bring smiles to every face. We've grown from a simple home kitchen to becoming Surat's beloved destination for pure vegetarian desserts.
//     //         </p>
//     //       </motion.div>

//     //       <motion.div
//     //         initial={{ opacity: 0, y: 50 }}
//     //         animate={{ opacity: 1, y: 0 }}
//     //         transition={{ duration: 0.8, delay: 0.6 }}
//     //         className="w-full"
//     //       >
//     //         <h2 className="text-3xl font-semibold text-primary text-center mb-12">
//     //           What Makes Us Special
//     //         </h2>
//     //         <div className="flex flex-row justify-center gap-6">
//     //           {features.map((feature, index) => (
//     //             <FlashCard
//     //               key={index}
//     //               title={feature.title}
//     //               description={feature.description}
//     //               image={feature.image}
//     //             />
//     //           ))}
//     //         </div>
//     //       </motion.div>

//     //       <div className="bg-accent py-24">
//     //     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//     //       <h2 className="text-4xl font-bold text-primary mb-8">
//     //         Special Orders & Catering
//     //       </h2>
//     //       <p className="text-xl text-primary mb-8">
//     //         Planning a special event? Let us create something extraordinary for you.
//     //       </p>
//     //       <Link
//     //         to="/contact"
//     //         className="bg-secondary text-white px-8 py-3 rounded-full hover:bg-tertiary transition-colors"
//     //       >
//     //         Contact Us
//     //       </Link>
//     //     </div>
//     //   </div>
//     //       <motion.div
//     //         initial={{ opacity: 0, y: 20 }}
//     //         animate={{ opacity: 1, y: 0 }}
//     //         transition={{ duration: 0.8, delay: 0.8 }}
//     //         className="text-center mt-8"
//     //       >
//     //         <h3 className="text-2xl font-semibold text-primary mb-8">Connect With Us</h3>
//     //         <div className="flex justify-center space-x-8">
//     //           <a href="https://instagram.com/bindis_cupcakery" className="text-4xl text-pink-500 hover:text-pink-600 transition-colors">
//     //             <FaInstagram />
//     //           </a>
//     //           <a href="https://wa.me/yourwhatsappnumber" className="text-4xl text-green-500 hover:text-green-600 transition-colors">
//     //             <FaWhatsapp />
//     //           </a>
//     //           <a href="https://facebook.com/bindiscupcakery" className="text-4xl text-blue-500 hover:text-blue-600 transition-colors">
//     //             <FaFacebook />
//     //           </a>
//     //         </div>
//     //       </motion.div>
//     //     </div>
//     //   </div>
//     // </div>
//     <div className="w-full">
//       <div className="relative h-screen mb-16">
//         <video 
//           autoPlay 
//           loop 
//           muted 
//           playsInline
//           className="absolute top-0 left-0 w-full h-full object-cover"
//         >
//           <source src="/videos/donut.mp4" type="video/mp4" />
//         </video>
        
//         <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        
//         <motion.div
//           initial={{ opacity: 0, y: 20 }}
//           animate={{ opacity: 1, y: 0 }}
//           transition={{ duration: 0.8 }}
//           className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4"
//         >
//           <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
//             Welcome to Bindi's Cupcakery
//           </h1>
//           <p className="text-xl sm:text-2xl text-white max-w-3xl">
//             A home-based bakery in Parle Point, Surat, crafting delicious moments with love and care.
//           </p>
//         </motion.div>
//       </div>
    
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
//         <div className="flex flex-col items-center gap-16">
//           <motion.div
//             initial={{ opacity: 0, y: -50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.2 }}
//             className="w-full max-w-3xl"
//           >
//             <img
//               src="/images/home-bakery.jpg"
//               alt="Bindi's Cupcakery Kitchen"
//               className="rounded-lg shadow-xl w-full h-auto"
//             />
//           </motion.div>
    
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.4 }}
//             className="space-y-6 max-w-2xl text-center"
//           >
//             <h2 className="text-3xl font-semibold text-primary">Our Story</h2>
//             <p className="text-lg text-gray-600">
//               Started by Bindi Malji, our journey began with a passion for creating perfect desserts that bring smiles to every face. We've grown from a simple home kitchen to becoming Surat's beloved destination for pure vegetarian desserts.
//             </p>
//           </motion.div>
    
//           <motion.div
//             initial={{ opacity: 0, y: 50 }}
//             animate={{ opacity: 1, y: 0 }}
//             transition={{ duration: 0.8, delay: 0.6 }}
//             className="w-full"
//           >
//             <h2 className="text-3xl font-semibold text-primary text-center mb-12">
//               What Makes Us Special
//             </h2>
//             <div className="flex flex-row justify-center gap-6">
//               {features.map((feature, index) => (
//                 <FlashCard
//                   key={index}
//                   title={feature.title}
//                   description={feature.description}
//                   image={feature.image}
//                 />
//               ))}
//             </div>
//           </motion.div>
    
//           <div className="bg-accent py-24 w-full">
//             <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
//               <h2 className="text-4xl font-bold text-primary mb-8">
//                 Special Orders & Catering
//               </h2>
//               <p className="text-xl text-primary mb-8">
//                 Planning a special event? Let us create something extraordinary for you.
//               </p>
//               <Link
//                 to="/contact"
//                 className="bg-secondary text-white px-8 py-3 rounded-full hover:bg-tertiary transition-colors"
//               >
//                 Contact Us
//               </Link>
//             </div>
//             <motion.div
//               initial={{ opacity: 0, y: 20 }}
//               animate={{ opacity: 1, y: 0 }}
//               transition={{ duration: 0.8, delay: 0.8 }}
//               className="text-center mt-8"
//             >
//               <div className="flex justify-center space-x-8">
//                 <a href="https://instagram.com/bindis_cupcakery" className="text-4xl text-pink-500 hover:text-pink-600 transition-colors">
//                   <FaInstagram />
//                 </a>
//                 <a href="https://wa.me/yourwhatsappnumber" className="text-4xl text-green-500 hover:text-green-600 transition-colors">
//                   <FaWhatsapp />
//                 </a>
//                 <a href="https://facebook.com/bindiscupcakery" className="text-4xl text-blue-500 hover:text-blue-600 transition-colors">
//                   <FaFacebook />
//                 </a>
//               </div>
//             </motion.div>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// export default About;
import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';
import { Link } from 'react-router-dom';

function FlashCard({ title, description, image }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden w-[280px]"
    >
      <div className="h-72 overflow-hidden">
        <img 
          src={image} 
          alt={title} 
          className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-300" 
        />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
        <p className="text-sm text-gray-600">{description}</p>
      </div>
    </motion.div>
  );
}

function About() {
  const features = [
    {
      title: "Homemade Freshness",
      description: "Crafted with love, free from preservatives.",
      image: "/images/freshness.jpg"
    },
    {
      title: "Natural Ingredients",
      description: "Only the finest natural ingredients used.",
      image: "/images/Naturaling.jpg"
    },
    {
      title: "Pure Vegetarian & Eggless",
      description: "All our delicacies are 100% vegetarian and eggless.",
      image: "/images/eggless.jpg"
    },
    {
      title: "Custom Hampers",
      description: "Personalized hampers for all occasions.",
      image: "/images/hampers.jpg"
    }
  ];

  return (
    <div className="w-full">
      <div className="relative h-screen mb-16">
        <video 
          autoPlay 
          loop 
          muted 
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover"
        >
          <source src="/videos/donut.mp4" type="video/mp4" />
        </video>
        
        <div className="absolute inset-0 bg-black bg-opacity-50"></div>
        
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4"
        >
          <h1 className="text-4xl sm:text-5xl font-bold text-white mb-6">
            Welcome to Bindi's Cupcakery
          </h1>
          <p className="text-xl sm:text-2xl text-white max-w-3xl">
            A home-based bakery in Parle Point, Surat, crafting delicious moments with love and care.
          </p>
        </motion.div>
      </div>
    
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="flex flex-col items-center gap-16">
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="w-full max-w-3xl"
          >
            <img
              src="/images/home-bakery.jpg"
              alt="Bindi's Cupcakery Kitchen"
              className="rounded-lg shadow-xl w-full h-auto"
            />
          </motion.div>
    
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="space-y-6 max-w-2xl text-center"
          >
            <h2 className="text-3xl font-semibold text-primary">Our Story</h2>
            <p className="text-lg text-gray-600">
              Started by Bindi Malji, our journey began with a passion for creating perfect desserts that bring smiles to every face. We've grown from a simple home kitchen to becoming Surat's beloved destination for pure vegetarian desserts.
            </p>
          </motion.div>
    
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="w-full"
          >
            <h2 className="text-3xl font-semibold text-primary text-center mb-12">
              What Makes Us Special
            </h2>
            <div className="flex flex-row justify-center gap-6">
              {features.map((feature, index) => (
                <FlashCard
                  key={index}
                  title={feature.title}
                  description={feature.description}
                  image={feature.image}
                />
              ))}
            </div>
          </motion.div>
    
          {/* <div className="bg-accent py-24 w-full">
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-center mt-8"
            >
              <h3 className="text-2xl font-semibold text-primary mb-8">Connect With Us</h3>
              <div className="flex justify-center space-x-8">
                <a href="https://instagram.com/bindis_cupcakery" className="text-4xl text-pink-500 hover:text-pink-600 transition-colors">
                  <FaInstagram />
                </a>
                <a href="https://wa.me/yourwhatsappnumber" className="text-4xl text-green-500 hover:text-green-600 transition-colors">
                  <FaWhatsapp />
                </a>
                <a href="https://facebook.com/bindiscupcakery" className="text-4xl text-blue-500 hover:text-blue-600 transition-colors">
                  <FaFacebook />
                </a>
              </div>
            </motion.div>
          </div> */}
                    <div className="bg-accent py-5 w-full">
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
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="text-center mt-8"
            >
              <h3 className="text-2xl font-semibold text-primary mb-8">Connect With Us</h3>
              <div className="flex justify-center space-x-8">
                <a href="https://instagram.com/bindis_cupcakery" className="text-4xl text-pink-500 hover:text-pink-600 transition-colors">
                  <FaInstagram />
                </a>
                <a href="https://wa.me/yourwhatsappnumber" className="text-4xl text-green-500 hover:text-green-600 transition-colors">
                  <FaWhatsapp />
                </a>
                <a href="https://facebook.com/bindiscupcakery" className="text-4xl text-blue-500 hover:text-blue-600 transition-colors">
                  <FaFacebook />
                </a>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default About;