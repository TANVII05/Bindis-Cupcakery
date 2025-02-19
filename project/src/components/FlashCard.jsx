import React from 'react';
import { motion } from 'framer-motion';
import { FaWhatsapp, FaInstagram, FaFacebook } from 'react-icons/fa';

// Add FlashCard component here
function FlashCard({ title, description, image }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden"
    >
      <div className="h-48 overflow-hidden">
        <img src={image} alt={title} className="w-full h-full object-cover" />
      </div>
      <div className="p-6">
        <h3 className="text-xl font-bold text-primary mb-2">{title}</h3>
        <p className="text-gray-600">{description}</p>
      </div>
    </motion.div>
  );
}

function About() {
  const features = [
    {
      title: "Pure Vegetarian & Eggless",
      description: "All our delicacies are 100% vegetarian and eggless, perfect for everyone.",
      image: "/images/veg-badge.jpg"
    },
    {
      title: "Homemade Freshness",
      description: "Crafted with love in our home kitchen, free from any preservatives.",
      image: "/images/homemade.jpg"
    },
    {
      title: "Natural Ingredients",
      description: "We use only the finest natural ingredients for authentic taste.",
      image: "/images/ingredients.jpg"
    },
    {
      title: "Custom Hampers",
      description: "Personalized dessert hampers for birthdays, weddings and festivals.",
      image: "/images/hampers.jpg"
    }
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      {/* Keep existing header section */}
      ...existing code...

      {/* Replace existing grid section with new flashcards */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {features.map((feature, index) => (
          <FlashCard
            key={index}
            title={feature.title}
            description={feature.description}
            image={feature.image}
          />
        ))}
      </div>

      {/* Keep existing social media section */}
      ...existing code...
    </div>
  );
}

export default About;