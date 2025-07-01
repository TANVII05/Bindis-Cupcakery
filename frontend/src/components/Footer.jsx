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