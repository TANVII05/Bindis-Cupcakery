// import React from 'react';
// import { Link } from 'react-router-dom';

// function Footer() {
//   return (
//     <footer className="bg-primary text-white">
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
//         <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
//           <div>
//             <h3 className="text-xl font-bold mb-4">Sweet Delights</h3>
//             <p className="text-gray-300">
//               Handcrafted pastries and breads baked fresh daily.
//             </p>
//           </div>

//           <div>
//             <h3 className="text-xl font-bold mb-4">Quick Links</h3>
//             <ul className="space-y-2">
//               <li>
//                 <Link to="/" className="text-gray-300 hover:text-white">
//                   Home
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/menu" className="text-gray-300 hover:text-white">
//                   Menu
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/about" className="text-gray-300 hover:text-white">
//                   About
//                 </Link>
//               </li>
//               <li>
//                 <Link to="/contact" className="text-gray-300 hover:text-white">
//                   Contact
//                 </Link>
//               </li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-xl font-bold mb-4">Hours</h3>
//             <ul className="space-y-2 text-gray-300">
//               <li>Mon-Fri: 7:00 AM - 7:00 PM</li>
//               <li>Sat: 8:00 AM - 6:00 PM</li>
//               <li>Sun: 8:00 AM - 3:00 PM</li>
//             </ul>
//           </div>

//           <div>
//             <h3 className="text-xl font-bold mb-4">Contact</h3>
//             <ul className="space-y-2 text-gray-300">
//               <li>123 Bakery Street</li>
//               <li>Sweetville, CA 90210</li>
//               <li>(555) 123-4567</li>
//               <li>hello@sweetdelights.com</li>
//             </ul>
//           </div>
//         </div>

//         <div className="mt-12 pt-8 border-t border-gray-700 text-center text-gray-300">
//           <p>&copy; {new Date().getFullYear()} Sweet Delights Bakery. All rights reserved.</p>
//         </div>
//       </div>
//     </footer>
//   );
// }

// export default Footer;
import React from "react";
import { Link } from "react-router-dom";
import { FaFacebook, FaInstagram, FaWhatsapp } from "react-icons/fa";

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-gray-900 to-gray-800 text-white py-12">
      <div className="max-w-7xl mx-auto px-6 sm:px-10 lg:px-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 text-center md:text-left">
          {/* Brand Section */}
          <div>
            <h3 className="text-2xl font-bold text-secondary">Bindi's Cupcakery</h3>
            <p className="text-gray-400 mt-3">
              Crafted with love, baked to perfection.  
              Experience joy in every bite! 🍰✨
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-xl font-semibold text-accent">Quick Links</h3>
            <ul className="mt-3 space-y-2 text-gray-300">
              <li><Link to="/" className="hover:text-white">Home</Link></li>
              <li><Link to="/menu" className="hover:text-white">Menu</Link></li>
              <li><Link to="/about" className="hover:text-white">About</Link></li>
              <li><Link to="/contact" className="hover:text-white">Contact</Link></li>
            </ul>
          </div>

          {/* Service Hours */}
          <div>
            <h3 className="text-xl font-semibold text-accent">Service Hours</h3>
            <ul className="mt-3 space-y-2 text-gray-300">
              <li>Mon-Fri: 7:00 AM - 7:00 PM</li>
              <li>Sat: 8:00 AM - 6:00 PM</li>
              <li>Sun: 8:00 AM - 3:00 PM</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h3 className="text-xl font-semibold text-accent">Get in Touch</h3>
            <ul className="mt-3 space-y-2 text-gray-300">
              <li>📍 Serving: Surat & Nearby Areas</li>
              <li>📞 (+91) 88491 30189 , (+91) 99786 77790</li>
              <li>📧 hello@sweetdelights.com</li>
            </ul>
          </div>
        </div>

        {/* Social Media Links */}
        <div className="mt-12 flex justify-center space-x-6">
          <a href="#" className="text-gray-400 hover:text-white text-2xl transition">
            <FaFacebook />
          </a>
          <a href="https://www.instagram.com/bindis_cupcakery/?hl=en" className="text-gray-400 hover:text-white text-2xl transition">
            <FaInstagram />
          </a>
          <a href="#" className="text-gray-400 hover:text-white text-2xl transition">
            <FaWhatsapp />
          </a>
        </div>

        {/* Copyright */}
        <div className="mt-10 text-center text-gray-400">
          <p>&copy; {new Date().getFullYear()} Bindi's Cupcakery. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;