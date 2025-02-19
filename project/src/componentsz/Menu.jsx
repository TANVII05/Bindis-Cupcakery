import React from 'react';
import { motion } from 'framer-motion';

const menuItems = [
  {
    category: 'Breads',
    items: [
      { name: 'Sourdough', price: '6.50', description: 'Traditional sourdough bread' },
      { name: 'Baguette', price: '4.00', description: 'Classic French bread' },
      { name: 'Ciabatta', price: '5.00', description: 'Italian white bread' },
    ]
  },
  {
    category: 'Pastries',
    items: [
      { name: 'Croissant', price: '3.50', description: 'Buttery layered pastry' },
      { name: 'Pain au Chocolat', price: '4.00', description: 'Chocolate-filled croissant' },
      { name: 'Danish', price: '3.75', description: 'Fruit-filled pastry' },
    ]
  },
  {
    category: 'Cakes',
    items: [
      { name: 'Chocolate Cake', price: '28.00', description: 'Rich chocolate layer cake' },
      { name: 'Carrot Cake', price: '26.00', description: 'Spiced cake with cream cheese frosting' },
      { name: 'Cheesecake', price: '30.00', description: 'New York style cheesecake' },
    ]
  }
];

function Menu() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h1 className="text-4xl font-bold text-primary text-center mb-16">
          Our Menu
        </h1>

        {menuItems.map((section, index) => (
          <div key={index} className="mb-16">
            <h2 className="text-3xl font-bold text-primary mb-8">
              {section.category}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {section.items.map((item, itemIndex) => (
                <motion.div
                  key={itemIndex}
                  whileHover={{ scale: 1.05 }}
                  className="bg-white rounded-lg shadow-lg p-6"
                >
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold text-primary">
                      {item.name}
                    </h3>
                    <span className="text-lg font-semibold text-secondary">
                      ${item.price}
                    </span>
                  </div>
                  <p className="text-gray-600">{item.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        ))}
      </motion.div>
    </div>
  );
}

export default Menu;