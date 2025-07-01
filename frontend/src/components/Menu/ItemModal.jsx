import React, { useState } from 'react';
import { motion } from 'framer-motion';

function ItemModal({ item, onClose, onAddToCart }) {
  const [quantity, setQuantity] = useState(1);

  const handleQuantityChange = (e) => {
    setQuantity(e.target.value);
  };

  const handleAddToCart = () => {
    onAddToCart(item, quantity);
    onClose(); // Close the modal after adding to cart
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative"
      >
        <button
          onClick={onClose}
          className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center"
        >
          &times;
        </button>
        <img src={item.image || "/images/placeholder.jpg"} alt={item.name} className="w-full h-48 object-cover rounded-lg mb-4" />
        <h2 className="text-2xl font-bold text-primary mb-2">{item.name}</h2>
        <p className="text-gray-600 mb-2">{item.description}</p>
        <p className="text-gray-600 mb-2">Old Price: <span className="line-through">₹{item.oldPrice}</span></p>
        <p className="text-primary font-semibold mb-2">New Price: ₹{item.price}</p>
        <div className="flex items-center mb-4">
          <span className="text-yellow-500 mr-2">★★★★★</span>
          <span className="text-gray-600">(5 reviews)</span>
        </div>
        <div className="flex items-center mb-4">
          <label htmlFor="quantity" className="mr-2">Quantity:</label>
          <input
            type="number"
            id="quantity"
            value={quantity}
            onChange={handleQuantityChange}
            className="border rounded-lg p-1 w-16"
            min="1"
          />
        </div>
        <button onClick={handleAddToCart} className="w-full bg-primary text-white py-2 rounded-lg">Add to Cart</button>
      </motion.div>
    </div>
  );
}

export default ItemModal;