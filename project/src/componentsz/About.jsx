import React from 'react';
import { motion } from 'framer-motion';

function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-bold text-primary mb-6">
          Our Story
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Sweet Delights Bakery has been serving our community with fresh, handcrafted breads and pastries since 1995.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
        >
          <img
            src="https://images.unsplash.com/photo-1556711905-b3f402e1ff80"
            alt="Bakery Interior"
            className="rounded-lg shadow-lg"
          />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-primary mb-6">
            Traditional Methods, Modern Taste
          </h2>
          <p className="text-gray-600 mb-6">
            Our passion for baking goes beyond just creating delicious treats. We believe in using traditional methods and the finest ingredients to craft each item in our bakery.
          </p>
          <p className="text-gray-600">
            Every morning, our bakers arrive before dawn to begin the day's production, ensuring that everything is fresh and ready when we open our doors.
          </p>
        </motion.div>
      </div>

      <div className="mt-24">
        <h2 className="text-3xl font-bold text-primary text-center mb-12">
          Our Values
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold text-primary mb-4">Quality</h3>
            <p className="text-gray-600">
              We use only the finest ingredients and never compromise on quality.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold text-primary mb-4">Tradition</h3>
            <p className="text-gray-600">
              Our recipes have been perfected over generations of baking.
            </p>
          </motion.div>

          <motion.div
            whileHover={{ scale: 1.05 }}
            className="bg-white p-8 rounded-lg shadow-lg"
          >
            <h3 className="text-xl font-bold text-primary mb-4">Community</h3>
            <p className="text-gray-600">
              We're proud to be a part of our local community and give back whenever we can.
            </p>
          </motion.div>
        </div>
      </div>
    </div>
  );
}

export default About;