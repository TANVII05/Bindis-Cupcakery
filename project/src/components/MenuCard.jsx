import React, { useState } from 'react';
import { FaFilePdf } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import ItemModal from './ItemModal';

function MenuCard({ item, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group"
      onClick={() => onClick(item)}
    >
      <div className="h-48 relative overflow-hidden">
        <img
          src={item.image || "/images/placeholder.jpg"}
          alt={item.name}
          className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
        />
      </div>
      <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
        <div className="flex justify-between items-center">
          <h3 className="text-lg font-bold text-primary">{item.name}</h3>
          <span className="text-primary font-semibold">₹{item.price}</span>
        </div>
      </div>
    </motion.div>
  );
}
export default MenuCard;