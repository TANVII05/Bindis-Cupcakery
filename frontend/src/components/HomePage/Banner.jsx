// import React, { useEffect, useState } from 'react';

// const Banner = ({ onClose }) => {
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     document.body.style.overflow = 'hidden';
//     setTimeout(() => setIsVisible(true), 500);
//     return () => {
//       document.body.style.overflow = 'auto';
//     };
//   }, []);

//   return (
//     <div className={`fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50 transition-transform duration-700 ${isVisible ? 'translate-y-0' : '-translate-y-full'}`}>
//       <div 
//         className="bg-white text-black p-20 text-center rounded-2xl shadow-3xl w-full max-w-5xl border-6 border-gray-300 relative bg-cover bg-center"
//         style={{ backgroundImage: "url('public/images and videos/pexels-karolina-grabowska-5650037.jpg')" }}
//       >
//         <p className="text-4xl font-bold drop-shadow-md">MEGA SWEET DEAL!</p>
//         <p className="text-xl font-medium mt-6 drop-shadow-sm">Indulge in a delightful treat with an exclusive <span className="font-bold">30% OFF</span> on all bakery items! From fresh croissants to mouth-watering cupcakes, we've got something for every sweet tooth. Hurry, this offer won't last forever!</p>
//         <p className="text-base italic mt-4">Available at all participating locations. Terms and conditions apply.</p>
//         <button
//           onClick={() => {
//             setIsVisible(false);
//             setTimeout(onClose, 700); // Wait for the transition to complete before calling onClose
//           }}
//           className="absolute right-6 top-6 bg-white text-black px-8 py-3 rounded-full font-bold hover:bg-gray-200 transition text-xl shadow-md"
//         >
//           ❌
//         </button>
//       </div>
//     </div>
//   );
// };

// export default Banner;

// Banner component removed as requested

const Banner = () => {
  return null;
};

export default Banner; 