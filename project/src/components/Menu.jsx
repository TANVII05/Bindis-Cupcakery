import React, { useState } from 'react';
import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
import { motion } from 'framer-motion';
import Slider from 'react-slick';
import "slick-carousel/slick/slick.css";
import "slick-carousel/slick/slick-theme.css";
import { Link, Element } from 'react-scroll';
import ItemModal from './ItemModal';
import { useStore } from '../context/StoreContext';

// function MenuCard({ item, onClick }) {
//   return (
//     <motion.div
//       whileHover={{ scale: 1.05 }}
//       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group"
//       onClick={() => onClick(item)}
//     >
//       {item.name === 'Brazilian Fudge' && (
//         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
//           Showstopper
//         </div>
//       )}
//       <div className="h-48 relative overflow-hidden">
//         <img
//           src={item.image || "/images/placeholder.jpg"}
//           alt={item.name}
//           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
//         />
//       </div>
//       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
//         <div className="flex justify-between items-center">
//           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
//           <span className="text-primary font-semibold">₹{item.price}</span>
//         </div>
//       </div>
//     </motion.div>
//   );
// }
function MenuCard({ item, onClick }) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
      onClick={() => onClick(item)}
    >
      {item.name === 'Brazilian Fudge' && (
        <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
          Showstopper
        </div>
      )}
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

function CategoryCarousel({ items, onClick }) {
  const settings = {
    dots: true,
    infinite: true,
    speed: 500,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3000,
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 2,
          slidesToScroll: 1
        }
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
          slidesToScroll: 1
        }
      }
    ]
  };

  return (
    <Slider {...settings}>
      {items.map((item, index) => (
        <div key={index}>
          <MenuCard item={item} onClick={onClick} />
        </div>
      ))}
    </Slider>
  );
}

function TopLinks() {
  const links = [
    { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
    { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
    { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
  ];

  return (
    <div className="flex justify-center space-x-4 py-8">
      {links.map((link, index) => (
        <a
          key={index}
          href={link.url}
          target="_blank"
          rel="noopener noreferrer"
          className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
        >
          {link.text}
        </a>
      ))}
    </div>
  );
}

const menuItems = [
  {
    category: 'Cakes',
    items: [
      { id: 1, name: 'Belgium Chocolate Cake', price: 500, oldPrice: 600, description: 'Delicious Belgium chocolate cake', image: '/images/cakes/belgium.jpg' },
      { id: 2, name: 'Strawberry Cake', price: 500, oldPrice: 600, description: 'Fresh strawberry cake', image: '/images/cakes/strawb.jpg' },
      { id: 3, name: 'Butterscotch Cake', price: 500, oldPrice: 600, description: 'Rich butterscotch cake', image: '/images/cakes/butterscotch.jpg' },
      { id: 4, name: 'Black Forest Cake', price: 500, oldPrice: 600, description: 'Classic black forest cake', image: '/images/cakes/black.jpg' },
      { id: 5, name: 'Royal Chocolate Cake', price: 500, oldPrice: 600, description: 'Royal chocolate cake', image: '/images/cakes/royalcake (2).jpg' }
    ]
  },
  {
    category: 'Jar and Glass Desserts',
    items: [
      { id: 6, name: 'Chocolate Mousse', price: 180, oldPrice: 200, description: 'Rich chocolate mousse', image: '/images/jars/choco.jpg' },
      { id: 7, name: 'Strawberry Mousse', price: 180, oldPrice: 200, description: 'Fresh strawberry mousse', image: '/images/jars/straw.jpg' },
      { id: 8, name: 'Chocomocha Mousse', price: 180, oldPrice: 200, description: 'Chocolate and mocha mousse', image: '/images/jars/mocha.jpg' },
      { id: 9, name: 'Royal Chocolate Mousse', price: 180, oldPrice: 200, description: 'Royal chocolate mousse', image: '/images/jars/royalchoco.jpg' },
      { id: 10, name: 'Tiramisu Jar', price: 200, oldPrice: 220, description: 'Classic tiramisu in a jar', image: '/images/jars/tiramisu.jpg' }
    ]
  },
  {
    category: 'Cake Pops',
    items: [
      { id: 11, name: 'Chocolate Cake Pops', price: 40, oldPrice: 50, description: 'Chocolate cake pops', image: '/images/pops/chocolate.jpg' },
      { id: 12, name: 'Red Velvet Cake Pops', price: 50, oldPrice: 60, description: 'Red velvet cake pops', image: '/images/pops/Red.jpg' },
      { id: 13, name: 'Brownie Cake Pops', price: 50, oldPrice: 60, description: 'Brownie cake pops', image: '/images/pops/Brownie.jpg' },
      { id: 14, name: 'Vanilla Cake Pops', price: 40, oldPrice: 50, description: 'Vanilla cake pops', image: '/images/pops/vanilla.jpg' }
    ]
  },
  {
    category: 'Cheesecakes and Pastries',
    items: [
      { id: 15, name: 'Royal Chocolate Cheesecake', price: 400, oldPrice: 600, description: 'Royal chocolate cheesecake', image: '/images/cheesecakes/Royal.jpg' },
      { id: 16, name: 'Cookie and Cream', price: 450, oldPrice: 550, description: 'Cookie and cream cheesecake', image: '/images/cheesecakes/Cookies.jpg' },
      { id: 17, name: 'Chocomint Pastry', price: 80, oldPrice: 100, description: 'Chocomint Pastry', image: '/images/cheesecakes/mint.jpg' },
      { id: 18, name: 'Strawberry Cheesecake', price: 650, oldPrice: 750, description: 'Strawberry cheesecake', image: '/images/cheesecakes/strawberry.jpg' },
      { id: 19, name: 'Blueberry', price: 480, oldPrice: 600, description: 'Blueberry cheesecake', image: '/images/cheesecakes/blueberry.jpg' }
    ]
  },
  {
    category: 'Icecreams',
    items: [
      { id: 20, name: 'Strawberry Icecream', price: 120, oldPrice: 150, description: 'Strawberry ice cream', image: '/images/icecream/strawbe.jpg' },
      { id: 21, name: 'Chocolate Icecream', price: 120, oldPrice: 150, description: 'Chocolate ice cream', image: '/images/icecream/chocol.jpg' },
      { id: 22, name: 'Butterscotch Icecream', price: 120, oldPrice: 150, description: 'Butterscotch ice cream', image: '/images/icecream/butt.jpg' },
      { id: 23, name: 'Coffee Icecream', price: 120, oldPrice: 150, description: 'Coffee ice cream', image: '/images/icecream/coffee (2).jpg' },
      { id: 24, name: 'Orange Icecream', price: 120, oldPrice: 150, description: 'Orange ice cream', image: '/images/icecream/orange.jpg' }
    ]
  },
  {
    category: 'Donuts',
    items: [
      { id: 25, name: 'Milky Choco Donut', price: 60, oldPrice: 80, description: 'Milky choco donut', image: '/images/donut/milky.jpg' },
      { id: 26, name: 'Rainbow Surprise Donut', price: 70, oldPrice: 90, description: 'Rainbow surprise donut', image: '/images/donut/rainbow.jpg' },
      { id: 27, name: 'Salted Caramel Donut', price: 80, oldPrice: 100, description: 'Salted caramel donut', image: '/images/donut/caramel.jpg' },
      { id: 28, name: 'Rose Pistachio Donut', price: 80, oldPrice: 100, description: 'Rose pistachio donut', image: '/images/donut/rose.jpg' },
      { id: 29, name: 'Blueberry Donut', price: 80, oldPrice: 100, description: 'Blueberry donut', image: '/images/donut/blue.jpg' }
    ]
  },
  {
    category: 'Cookies',
    items: [
      { id: 30, name: 'Butter Cookies', price: 30, oldPrice: 40, description: 'Butter cookies', image: '/images/cookies/butter.jpg' },
      { id: 31, name: 'Chocolate Chip Cookies', price: 30, oldPrice: 40, description: 'Chocolate chip cookies', image: '/images/cookies/chip.jpg' },
      { id: 32, name: 'JimJam Cookies', price: 30, oldPrice: 35, description: 'JimJam cookies', image: '/images/cookies/jimjam.jpg' },
      { id: 33, name: 'Kitkat Cookies', price: 45, oldPrice: 60, description: 'Kitkat cookies', image: '/images/cookies/kitkat.jpg' },
      { id: 34, name: 'Red Velvet Cookies', price: 40, oldPrice: 50, description: 'Red velvet cookies', image: '/images/cookies/velv.jpg' }
    ]
  },
  {
    category: 'Truffle Balls',
    items: [
      { id: 35, name: 'Paan Praline Truffle', price: 40, oldPrice: 50, description: 'Paan praline truffle', image: '/images/balls/paan.jpeg' },
      { id: 36, name: 'Cream Cheese Truffle', price: 40, oldPrice: 50, description: 'Cream cheese truffle', image: '/images/balls/creme.jpg' },
      { id: 37, name: 'Dark Chocolate Walnut Truffle', price: 45, oldPrice: 55, description: 'Dark chocolate walnut truffle', image: '/images/balls/dark.jpeg' },
      { id: 38, name: 'Pistachia Marzipan Truffle', price: 50, oldPrice: 60, description: 'Pistachia marzipan truffle', image: '/images/balls/mazripan.jpeg' },
      { id: 39, name: 'Rose Cranberry Truffle', price: 40, oldPrice: 50, description: 'Rose cranberry truffle', image: '/images/balls/rasberry.jpeg' }
    ]
  },
  {
    category: 'Fudge',
    items: [
      { id: 40, name: 'Rasmalai Fudge', price: 300, oldPrice: 350, description: 'Rasmalai fudge', image: '/images/fudge/rasmalai (3).jpg' },
      { id: 41, name: 'Bischoff Fudge', price: 300, oldPrice: 350, description: 'Biscoff fudge', image: '/images/fudge/biscoff (2).jpg' },
      { id: 42, name: 'Chocomint Fudge', price: 300, oldPrice: 350, description: 'Chocomint fudge', image: '/images/fudge/mintchoco.jpg' },
      { id: 43, name: 'Cookies and Creme Fudge', price: 350, oldPrice: 400, description: 'Cookies and creme fudge', image: '/images/fudge/cookies (2).jpg' },
      { id: 44, name: 'Brazilian Fudge', price: 300, oldPrice: 350, description: 'Brazilian fudge', image: '/images/fudge/brazilian (2).jpg' }
    ]
  },
  {
    category: 'Brownies',
    items: [
      { id: 45, name: 'Classic Brownie', price: 80, oldPrice: 100, description: 'Classic brownie', image: '/images/brownie/plain.jpg' },
      { id: 46, name: 'Chocolate Walnut Brownie', price: 100, oldPrice: 120, description: 'Chocolate walnut brownie', image: '/images/brownie/walnut.jpg' },
      { id: 47, name: 'Chocolate Almond Brownie', price: 90, oldPrice: 110, description: 'Chocolate almond brownie', image: '/images/brownie/almond.jpg' },
      { id: 48, name: 'Mocha Brownie', price: 90, oldPrice: 110, description: 'Mocha brownie', image: '/images/brownie/mocha2.jpg' },
      { id: 49, name: 'Brondie Brownie', price: 90, oldPrice: 110, description: 'Brondie brownie', image: '/images/brownie/brondie.jpg' }
    ]
  }
];
function Menu() {
  const { dispatch } = useStore();
  const [selectedItem, setSelectedItem] = useState(null);
  const [expandedCategory, setExpandedCategory] = useState(null);

  const openPdfMenu = () => {
    window.open('/MENUCARD.pdf', '_blank');
  };

  const handleAddToCart = (item) => {
    dispatch({ type: 'ADD_TO_CART', payload: item });
    setSelectedItem(null); // Close the modal
  };

  const toggleCategory = (category) => {
    setExpandedCategory(expandedCategory === category ? null : category);
  };

  return (
    <div className="w-full">
      <div className="py-8"
      style={{
        backgroundImage: 'url(../public/images/ourmenu.jpg)',
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
      >
        <motion.h1 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-4xl font-bold text-center text-white"
        >
          Our Menu
        </motion.h1>
      </div>
      <TopLinks />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-wrap justify-center mb-8 space-x-4">
          {menuItems.map((section, index) => (
            <Link
              key={index}
              to={section.category}
              smooth={true}
              duration={500}
              className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
              style={{ minWidth: '150px' }}
            >
              {section.category}
            </Link>
          ))}
        </div>
        <div className="space-y-16">
          {menuItems.map((section, index) => (
            <Element name={section.category} key={section.category}>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="flex justify-between items-center mb-8">
                  <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
                  <button onClick={() => toggleCategory(section.category)} className="text-primary">
                    {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
                  </button>
                </div>
                {expandedCategory === section.category ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {section.items.map((item, itemIndex) => (
                      <motion.div
                        key={item.name}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: itemIndex * 0.1 }}
                      >
                        <MenuCard item={item} onClick={setSelectedItem} />
                      </motion.div>
                    ))}
                  </div>
                ) : (
                  <CategoryCarousel items={section.items} onClick={setSelectedItem} />
                )}
              </motion.div>
            </Element>
          ))}
        </div>
      </div>
      <button
        onClick={openPdfMenu}
        className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
      >
        <FaFilePdf className="text-2xl" />
        <span className="font-medium">Menu PDF</span>
      </button>
      {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
    </div>
  );
}

export default Menu;


// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// import { motion } from 'framer-motion';
// import Slider from 'react-slick';
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import { Link, Element } from 'react-scroll';
// import ItemModal from './ItemModal';
// import { useStore } from '../context/StoreContext';

// function MenuCard({ item, onClick }) {
//   return (
//     <motion.div
//       whileHover={{ scale: 1.05 }}
//       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
//       onClick={() => onClick(item)}
//     >
//       {item.name === 'Brazilian Fudge' && (
//         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
//           Showstopper
//         </div>
//       )}
//       <div className="h-48 relative overflow-hidden">
//         <img
//           src={item.image || "/images/placeholder.jpg"}
//           alt={item.name}
//           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
//         />
//       </div>
//       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
//         <div className="flex justify-between items-center">
//           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
//           <span className="text-primary font-semibold">₹{item.price}</span>
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// function CategoryCarousel({ items, onClick }) {
//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 1
//         }
//       },
//       {
//         breakpoint: 640,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1
//         }
//       }
//     ]
//   };

//   return (
//     <Slider {...settings}>
//       {items.map((item, index) => (
//         <div key={index}>
//           <MenuCard item={item} onClick={onClick} />
//         </div>
//       ))}
//     </Slider>
//   );
// }

// function TopLinks() {
//   const links = [
//     { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
//     { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
//     { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
//   ];

//   return (
//     <div className="flex justify-center space-x-4 py-8">
//       {links.map((link, index) => (
//         <a
//           key={index}
//           href={link.url}
//           target="_blank"
//           rel="noopener noreferrer"
//           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
//         >
//           {link.text}
//         </a>
//       ))}
//     </div>
//   );
// }
// const menuItems = [
//   {
//     category: 'Cakes',
//     items: [
//       { id: 1, name: 'Belgium Chocolate Cake', price: 500, oldPrice: 600, description: 'Delicious Belgium chocolate cake', image: '/images/cakes/belgium.jpg' },
//       { id: 2, name: 'Strawberry Cake', price: 500, oldPrice: 600, description: 'Fresh strawberry cake', image: '/images/cakes/strawb.jpg' },
//       { id: 3, name: 'Butterscotch Cake', price: 500, oldPrice: 600, description: 'Rich butterscotch cake', image: '/images/cakes/butterscotch.jpg' },
//       { id: 4, name: 'Black Forest Cake', price: 500, oldPrice: 600, description: 'Classic black forest cake', image: '/images/cakes/black.jpg' },
//       { id: 5, name: 'Royal Chocolate Cake', price: 500, oldPrice: 600, description: 'Royal chocolate cake', image: '/images/cakes/royalcake (2).jpg' }
//     ]
//   },
//   {
//     category: 'Jar and Glass Desserts',
//     items: [
//       { id: 6, name: 'Chocolate Mousse', price: 180, oldPrice: 200, description: 'Rich chocolate mousse', image: '/images/jars/choco.jpg' },
//       { id: 7, name: 'Strawberry Mousse', price: 180, oldPrice: 200, description: 'Fresh strawberry mousse', image: '/images/jars/straw.jpg' },
//       { id: 8, name: 'Chocomocha Mousse', price: 180, oldPrice: 200, description: 'Chocolate and mocha mousse', image: '/images/jars/mocha.jpg' },
//       { id: 9, name: 'Royal Chocolate Mousse', price: 180, oldPrice: 200, description: 'Royal chocolate mousse', image: '/images/jars/royalchoco.jpg' },
//       { id: 10, name: 'Tiramisu Jar', price: 200, oldPrice: 220, description: 'Classic tiramisu in a jar', image: '/images/jars/tiramisu.jpg' }
//     ]
//   },
//   {
//     category: 'Cake Pops',
//     items: [
//       { id: 11, name: 'Chocolate Cake Pops', price: 40, oldPrice: 50, description: 'Chocolate cake pops', image: '/images/pops/chocolate.jpg' },
//       { id: 12, name: 'Red Velvet Cake Pops', price: 50, oldPrice: 60, description: 'Red velvet cake pops', image: '/images/pops/Red.jpg' },
//       { id: 13, name: 'Brownie Cake Pops', price: 50, oldPrice: 60, description: 'Brownie cake pops', image: '/images/pops/Brownie.jpg' },
//       { id: 14, name: 'Vanilla Cake Pops', price: 40, oldPrice: 50, description: 'Vanilla cake pops', image: '/images/pops/vanilla.jpg' }
//     ]
//   },
//   {
//     category: 'Cheesecakes and Pastries',
//     items: [
//       { id: 15, name: 'Royal Chocolate Cheesecake', price: 400, oldPrice: 600, description: 'Royal chocolate cheesecake', image: '/images/cheesecakes/Royal.jpg' },
//       { id: 16, name: 'Cookie and Cream', price: 450, oldPrice: 550, description: 'Cookie and cream cheesecake', image: '/images/cheesecakes/Cookies.jpg' },
//       { id: 17, name: 'Chocomint Pastry', price: 80, oldPrice: 100, description: 'Chocomint Pastry', image: '/images/cheesecakes/mint.jpg' },
//       { id: 18, name: 'Strawberry Cheesecake', price: 650, oldPrice: 750, description: 'Strawberry cheesecake', image: '/images/cheesecakes/strawberry.jpg' },
//       { id: 19, name: 'Blueberry', price: 480, oldPrice: 600, description: 'Blueberry cheesecake', image: '/images/cheesecakes/blueberry.jpg' }
//     ]
//   },
//   {
//     category: 'Icecreams',
//     items: [
//       { id: 20, name: 'Strawberry Icecream', price: 120, oldPrice: 150, description: 'Strawberry ice cream', image: '/images/icecream/strawbe.jpg' },
//       { id: 21, name: 'Chocolate Icecream', price: 120, oldPrice: 150, description: 'Chocolate ice cream', image: '/images/icecream/chocol.jpg' },
//       { id: 22, name: 'Butterscotch Icecream', price: 120, oldPrice: 150, description: 'Butterscotch ice cream', image: '/images/icecream/butt.jpg' },
//       { id: 23, name: 'Coffee Icecream', price: 120, oldPrice: 150, description: 'Coffee ice cream', image: '/images/icecream/coffee (2).jpg' },
//       { id: 24, name: 'Orange Icecream', price: 120, oldPrice: 150, description: 'Orange ice cream', image: '/images/icecream/orange.jpg' }
//     ]
//   },
//   {
//     category: 'Donuts',
//     items: [
//       { id: 25, name: 'Milky Choco Donut', price: 60, oldPrice: 80, description: 'Milky choco donut', image: '/images/donut/milky.jpg' },
//       { id: 26, name: 'Rainbow Surprise Donut', price: 70, oldPrice: 90, description: 'Rainbow surprise donut', image: '/images/donut/rainbow.jpg' },
//       { id: 27, name: 'Salted Caramel Donut', price: 80, oldPrice: 100, description: 'Salted caramel donut', image: '/images/donut/caramel.jpg' },
//       { id: 28, name: 'Rose Pistachio Donut', price: 80, oldPrice: 100, description: 'Rose pistachio donut', image: '/images/donut/rose.jpg' },
//       { id: 29, name: 'Blueberry Donut', price: 80, oldPrice: 100, description: 'Blueberry donut', image: '/images/donut/blue.jpg' }
//     ]
//   },
//   {
//     category: 'Cookies',
//     items: [
//       { id: 30, name: 'Butter Cookies', price: 30, oldPrice: 40, description: 'Butter cookies', image: '/images/cookies/butter.jpg' },
//       { id: 31, name: 'Chocolate Chip Cookies', price: 30, oldPrice: 40, description: 'Chocolate chip cookies', image: '/images/cookies/chip.jpg' },
//       { id: 32, name: 'JimJam Cookies', price: 30, oldPrice: 35, description: 'JimJam cookies', image: '/images/cookies/jimjam.jpg' },
//       { id: 33, name: 'Kitkat Cookies', price: 45, oldPrice: 60, description: 'Kitkat cookies', image: '/images/cookies/kitkat.jpg' },
//       { id: 34, name: 'Red Velvet Cookies', price: 40, oldPrice: 50, description: 'Red velvet cookies', image: '/images/cookies/velv.jpg' }
//     ]
//   },
//   {
//     category: 'Truffle Balls',
//     items: [
//       { id: 35, name: 'Paan Praline Truffle', price: 40, oldPrice: 50, description: 'Paan praline truffle', image: '/images/balls/paan.jpeg' },
//       { id: 36, name: 'Cream Cheese Truffle', price: 40, oldPrice: 50, description: 'Cream cheese truffle', image: '/images/balls/creme.jpg' },
//       { id: 37, name: 'Dark Chocolate Walnut Truffle', price: 45, oldPrice: 55, description: 'Dark chocolate walnut truffle', image: '/images/balls/dark.jpeg' },
//       { id: 38, name: 'Pistachia Marzipan Truffle', price: 50, oldPrice: 60, description: 'Pistachia marzipan truffle', image: '/images/balls/mazripan.jpeg' },
//       { id: 39, name: 'Rose Cranberry Truffle', price: 40, oldPrice: 50, description: 'Rose cranberry truffle', image: '/images/balls/rasberry.jpeg' }
//     ]
//   },
//   {
//     category: 'Fudge',
//     items: [
//       { id: 40, name: 'Rasmalai Fudge', price: 300, oldPrice: 350, description: 'Rasmalai fudge', image: '/images/fudge/rasmalai (3).jpg' },
//       { id: 41, name: 'Bischoff Fudge', price: 300, oldPrice: 350, description: 'Biscoff fudge', image: '/images/fudge/biscoff (2).jpg' },
//       { id: 42, name: 'Chocomint Fudge', price: 300, oldPrice: 350, description: 'Chocomint fudge', image: '/images/fudge/mintchoco.jpg' },
//       { id: 43, name: 'Cookies and Creme Fudge', price: 350, oldPrice: 400, description: 'Cookies and creme fudge', image: '/images/fudge/cookies (2).jpg' },
//       { id: 44, name: 'Brazilian Fudge', price: 300, oldPrice: 350, description: 'Brazilian fudge', image: '/images/fudge/brazilian (2).jpg' }
//     ]
//   },
//   {
//     category: 'Brownies',
//     items: [
//       { id: 45, name: 'Classic Brownie', price: 80, oldPrice: 100, description: 'Classic brownie', image: '/images/brownie/plain.jpg' },
//       { id: 46, name: 'Chocolate Walnut Brownie', price: 100, oldPrice: 120, description: 'Chocolate walnut brownie', image: '/images/brownie/walnut.jpg' },
//       { id: 47, name: 'Chocolate Almond Brownie', price: 90, oldPrice: 110, description: 'Chocolate almond brownie', image: '/images/brownie/almond.jpg' },
//       { id: 48, name: 'Mocha Brownie', price: 90, oldPrice: 110, description: 'Mocha brownie', image: '/images/brownie/mocha2.jpg' },
//       { id: 49, name: 'Brondie Brownie', price: 90, oldPrice: 110, description: 'Brondie brownie', image: '/images/brownie/brondie.jpg' }
//     ]
//   }
// ];

// function Menu() {
//   const { dispatch } = useStore();
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [expandedCategory, setExpandedCategory] = useState(null);
//   const [menuItems, setMenuItems] = useState([]);

//   useEffect(() => {
//     const fetchMenuItems = async () => {
//       try {
//         const response = await axios.get('http://localhost:4000/api/food/list');
//         setMenuItems(response.data);
//       } catch (error) {
//         console.error('Error fetching menu items:', error);
//       }
//     };

//     fetchMenuItems();
//   }, []);

//   const openPdfMenu = () => {
//     window.open('/MENUCARD.pdf', '_blank');
//   };

//   const handleAddToCart = (item) => {
//     dispatch({ type: 'ADD_TO_CART', payload: item });
//     setSelectedItem(null); // Close the modal
//   };

//   const toggleCategory = (category) => {
//     setExpandedCategory(expandedCategory === category ? null : category);
//   };

//   return (
//     <div className="w-full">
//       <div className="py-8"
//       style={{
//         backgroundImage: 'url(../public/images/ourmenu.jpg)',
//         backgroundSize: 'cover',
//         backgroundPosition: 'center',
//       }}
//       >
//         <motion.h1 
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-4xl font-bold text-center text-white"
//         >
//           Our Menu
//         </motion.h1>
//       </div>
//       <TopLinks />
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         <div className="flex flex-wrap justify-center mb-8 space-x-4">
//           {menuItems.map((section, index) => (
//             <Link
//               key={index}
//               to={section.category}
//               smooth={true}
//               duration={500}
//               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
//               style={{ minWidth: '150px' }}
//             >
//               {section.category}
//             </Link>
//           ))}
//         </div>
//         <div className="space-y-16">
//           {menuItems.map((section, index) => (
//             <Element name={section.category} key={section.category}>
//               <motion.div
//                 initial={{ opacity: 0, y: 20 }}
//                 animate={{ opacity: 1, y: 0 }}
//                 transition={{ delay: index * 0.1 }}
//               >
//                 <div className="flex justify-between items-center mb-8">
//                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
//                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
//                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
//                   </button>
//                 </div>
//                 {expandedCategory === section.category ? (
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                     {section.items.map((item, itemIndex) => (
//                       <motion.div
//                         key={item.name}
//                         initial={{ opacity: 0 }}
//                         animate={{ opacity: 1 }}
//                         transition={{ delay: itemIndex * 0.1 }}
//                       >
//                         <MenuCard item={item} onClick={setSelectedItem} />
//                       </motion.div>
//                     ))}
//                   </div>
//                 ) : (
//                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
//                 )}
//               </motion.div>
//             </Element>
//           ))}
//         </div>
//       </div>
//       <button
//         onClick={openPdfMenu}
//         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
//       >
//         <FaFilePdf className="text-2xl" />
//         <span className="font-medium">Menu PDF</span>
//       </button>
//       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
//     </div>
//   );
// }

// export default Menu;
// // // // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // // // import axios from 'axios';
// // // // // // // // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // // // // // // // import { motion } from 'framer-motion';
// // // // // // // // // // import Slider from 'react-slick';
// // // // // // // // // // import "slick-carousel/slick/slick.css";
// // // // // // // // // // import "slick-carousel/slick/slick-theme.css";
// // // // // // // // // // import { Link, Element } from 'react-scroll';
// // // // // // // // // // import ItemModal from './ItemModal';
// // // // // // // // // // import { useStore } from '../context/StoreContext';

// // // // // // // // // // function MenuCard({ item, onClick }) {
// // // // // // // // // //   return (
// // // // // // // // // //     <motion.div
// // // // // // // // // //       whileHover={{ scale: 1.05 }}
// // // // // // // // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // // // // // // // //       onClick={() => onClick(item)}
// // // // // // // // // //     >
// // // // // // // // // //       {item.name === 'Brazilian Fudge' && (
// // // // // // // // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // // // // // // // //           Showstopper
// // // // // // // // // //         </div>
// // // // // // // // // //       )}
// // // // // // // // // //       <div className="h-48 relative overflow-hidden">
// // // // // // // // // //         <img
// // // // // // // // // //           src={item.image || "/images/placeholder.jpg"}
// // // // // // // // // //           alt={item.name}
// // // // // // // // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // // // // // // // //         />
// // // // // // // // // //       </div>
// // // // // // // // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // // // // // // // //         <div className="flex justify-between items-center">
// // // // // // // // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // // // // // // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // // // // // // // //         </div>
// // // // // // // // // //       </div>
// // // // // // // // // //     </motion.div>
// // // // // // // // // //   );
// // // // // // // // // // }

// // // // // // // // // // function CategoryCarousel({ items, onClick }) {
// // // // // // // // // //   const settings = {
// // // // // // // // // //     dots: true,
// // // // // // // // // //     infinite: true,
// // // // // // // // // //     speed: 500,
// // // // // // // // // //     slidesToShow: 3,
// // // // // // // // // //     slidesToScroll: 1,
// // // // // // // // // //     autoplay: true,
// // // // // // // // // //     autoplaySpeed: 3000,
// // // // // // // // // //     responsive: [
// // // // // // // // // //       {
// // // // // // // // //         breakpoint: 1024,
// // // // // // // // //         settings: {
// // // // // // // // //           slidesToShow: 2,
// // // // // // // // //           slidesToScroll: 1
// // // // // // // // //         }
// // // // // // // // //       },
// // // // // // // // //       {
// // // // // // // // //         breakpoint: 640,
// // // // // // // // //         settings: {
// // // // // // // // //           slidesToShow: 1,
// // // // // // // // //           slidesToScroll: 1
// // // // // // // // //         }
// // // // // // // // //       }
// // // // // // // // //     ]
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <Slider {...settings}>
// // // // // // // // //       {items.map((item, index) => (
// // // // // // // // //         <div key={index}>
// // // // // // // // //           <MenuCard item={item} onClick={onClick} />
// // // // // // // // //         </div>
// // // // // // // // //       ))}
// // // // // // // // //     </Slider>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // function TopLinks() {
// // // // // // // // //   const links = [
// // // // // // // // //     { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
// // // // // // // // //     { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
// // // // // // // // //     { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
// // // // // // // // //   ];

// // // // // // // // //   return (
// // // // // // // // //     <div className="flex justify-center space-x-4 py-8">
// // // // // // // // //       {links.map((link, index) => (
// // // // // // // // //         <a
// // // // // // // // //           key={index}
// // // // // // // // //           href={link.url}
// // // // // // // // //           target="_blank"
// // // // // // // // //           rel="noopener noreferrer"
// // // // // // // // //           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // // //         >
// // // // // // // // //           {link.text}
// // // // // // // // //         </a>
// // // // // // // // //       ))}
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // function Menu() {
// // // // // // // // //   const { dispatch } = useStore();
// // // // // // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // // // // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // // // // // // //   const [menuItems, setMenuItems] = useState([]);

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     const fetchMenuItems = async () => {
// // // // // // // // //       try {
// // // // // // // // //         const response = await axios.get('http://localhost:4000/api/food/list');
// // // // // // // // //         console.log('Fetched menu items:', response.data); // Debugging log
// // // // // // // // //         setMenuItems(response.data);
// // // // // // // // //       } catch (error) {
// // // // // // // // //         console.error('Error fetching menu items:', error);
// // // // // // // // //       }
// // // // // // // // //     };

// // // // // // // // //     fetchMenuItems();
// // // // // // // // //   }, []);

// // // // // // // // //   const openPdfMenu = () => {
// // // // // // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // // // // // //   };

// // // // // // // // //   const handleAddToCart = (item) => {
// // // // // // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // // // // // //     setSelectedItem(null); // Close the modal
// // // // // // // // //   };

// // // // // // // // //   const toggleCategory = (category) => {
// // // // // // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <div className="w-full">
// // // // // // // // //       <div className="py-8"
// // // // // // // // //       style={{
// // // // // // // // //         backgroundImage: 'url(../public/images/ourmenu.jpg)',
// // // // // // // // //         backgroundSize: 'cover',
// // // // // // // // //         backgroundPosition: 'center',
// // // // // // // // //       }}
// // // // // // // // //       >
// // // // // // // // //         <motion.h1 
// // // // // // // // //           initial={{ opacity: 0, y: -20 }}
// // // // // // // // //           animate={{ opacity: 1, y: 0 }}
// // // // // // // // //           className="text-4xl font-bold text-center text-white"
// // // // // // // // //         >
// // // // // // // // //           Our Menu
// // // // // // // // //         </motion.h1>
// // // // // // // // //       </div>
// // // // // // // // //       <TopLinks />
// // // // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // // // // // //         <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // // // // // // //           {Array.isArray(menuItems) && menuItems.map((section, index) => (
// // // // // // // // //             <Link
// // // // // // // // //               key={index}
// // // // // // // // //               to={section.category}
// // // // // // // // //               smooth={true}
// // // // // // // // //               duration={500}
// // // // // // // // //               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // // //               style={{ minWidth: '150px' }}
// // // // // // // // //             >
// // // // // // // // //               {section.category}
// // // // // // // // //             </Link>
// // // // // // // // //           ))}
// // // // // // // // //         </div>
// // // // // // // // //         <div className="space-y-16">
// // // // // // // // //           {Array.isArray(menuItems) && menuItems.map((section, index) => (
// // // // // // // // //             <Element name={section.category} key={section.category}>
// // // // // // // // //               <motion.div
// // // // // // // // //                 initial={{ opacity: 0, y: 20 }}
// // // // // // // // //                 animate={{ opacity: 1, y: 0 }}
// // // // // // // // //                 transition={{ delay: index * 0.1 }}
// // // // // // // // //               >
// // // // // // // // //                 <div className="flex justify-between items-center mb-8">
// // // // // // // // //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // // // // // //                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // // // // // //                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // // // // // //                   </button>
// // // // // // // // //                 </div>
// // // // // // // // //                 {expandedCategory === section.category ? (
// // // // // // // // //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // // // // // //                     {section.items.map((item, itemIndex) => (
// // // // // // // // //                       <motion.div
// // // // // // // // //                         key={item.name}
// // // // // // // // //                         initial={{ opacity: 0 }}
// // // // // // // // //                         animate={{ opacity: 1 }}
// // // // // // // // //                         transition={{ delay: itemIndex * 0.1 }}
// // // // // // // // //                       >
// // // // // // // // //                         <MenuCard item={item} onClick={setSelectedItem} />
// // // // // // // // //                       </motion.div>
// // // // // // // // //                     ))}
// // // // // // // // //                   </div>
// // // // // // // // //                 ) : (
// // // // // // // // //                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // // // // // //                 )}
// // // // // // // // //               </motion.div>
// // // // // // // // //             </Element>
// // // // // // // // //           ))}
// // // // // // // // //         </div>
// // // // // // // // //       </div>
// // // // // // // // //       <button
// // // // // // // // //         onClick={openPdfMenu}
// // // // // // // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // // // // // //       >
// // // // // // // // //         <FaFilePdf className="text-2xl" />
// // // // // // // // //         <span className="font-medium">Menu PDF</span>
// // // // // // // // //       </button>
// // // // // // // // //       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // export default Menu;
// // // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // // import axios from 'axios';
// // // // // // // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // // // // // // import { motion } from 'framer-motion';
// // // // // // // // // import Slider from 'react-slick';
// // // // // // // // // import "slick-carousel/slick/slick.css";
// // // // // // // // // import "slick-carousel/slick/slick-theme.css";
// // // // // // // // // import { Link, Element } from 'react-scroll';
// // // // // // // // // import ItemModal from './ItemModal';
// // // // // // // // // import { useStore } from '../context/StoreContext';


// // // // // // // // // function MenuCard({ item, onClick }) {
// // // // // // // // //   return (
// // // // // // // // //     <motion.div
// // // // // // // // //       whileHover={{ scale: 1.05 }}
// // // // // // // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // // // // // // //       onClick={() => onClick(item)}
// // // // // // // // //     >
// // // // // // // // //       {item.name === 'Brazilian Fudge' && (
// // // // // // // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // // // // // // //           Showstopper
// // // // // // // // //         </div>
// // // // // // // // //       )}
// // // // // // // // //       <div className="h-48 relative overflow-hidden">
// // // // // // // // //         <img
// // // // // // // // //           src={item.image || "/images/placeholder.jpg"}
// // // // // // // // //           alt={item.name}
// // // // // // // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // // // // // // //         />
// // // // // // // // //       </div>
// // // // // // // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // // // // // // //         <div className="flex justify-between items-center">
// // // // // // // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // // // // // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // // // // // // //         </div>
// // // // // // // // //       </div>
// // // // // // // // //     </motion.div>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // function CategoryCarousel({ items, onClick }) {
// // // // // // // // //   const settings = {
// // // // // // // // //     dots: true,
// // // // // // // // //     infinite: true,
// // // // // // // // //     speed: 500,
// // // // // // // // //     slidesToShow: 3,
// // // // // // // // //     slidesToScroll: 1,
// // // // // // // // //     autoplay: true,
// // // // // // // // //     autoplaySpeed: 3000,
// // // // // // // // //     responsive: [
// // // // // // // // //       {
// // // // // // // // //         breakpoint: 1024,
// // // // // // // // //         settings: {
// // // // // // // // //           slidesToShow: 2,
// // // // // // // // //           slidesToScroll: 1
// // // // // // // // //         }
// // // // // // // // //       },
// // // // // // // // //       {
// // // // // // // // //         breakpoint: 640,
// // // // // // // // //         settings: {
// // // // // // // // //           slidesToShow: 1,
// // // // // // // // //           slidesToScroll: 1
// // // // // // // // //         }
// // // // // // // // //       }
// // // // // // // // //     ]
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     <Slider {...settings}>
// // // // // // // // //       {items.map((item, index) => (
// // // // // // // // //         <div key={index}>
// // // // // // // // //           <MenuCard item={item} onClick={onClick} />
// // // // // // // // //         </div>
// // // // // // // // //       ))}
// // // // // // // // //     </Slider>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // function TopLinks() {
// // // // // // // // //   const links = [
// // // // // // // // //     { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
// // // // // // // // //     { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
// // // // // // // // //     { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
// // // // // // // // //   ];

// // // // // // // // //   return (
// // // // // // // // //     <div className="flex justify-center space-x-4 py-8">
// // // // // // // // //       {links.map((link, index) => (
// // // // // // // // //         <a
// // // // // // // // //           key={index}
// // // // // // // // //           href={link.url}
// // // // // // // // //           target="_blank"
// // // // // // // // //           rel="noopener noreferrer"
// // // // // // // // //           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // // //         >
// // // // // // // // //           {link.text}
// // // // // // // // //         </a>
// // // // // // // // //       ))}
// // // // // // // // //     </div>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // function Menu() {
// // // // // // // // //   const { dispatch } = useStore();
// // // // // // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // // // // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // // // // // // //   const [menuItems, setMenuItems] = useState([]);

// // // // // // // // //   // useEffect(() => {
// // // // // // // // //   //   const fetchMenuItems = async () => {
// // // // // // // // //   //     try {
// // // // // // // // //   //       const response = await axios.get('http://localhost:4000/api/food/list');
// // // // // // // // //   //       console.log('Fetched menu items:', response.data); // Debugging log
// // // // // // // // //   //       setMenuItems(response.data);
// // // // // // // // //   //     } catch (error) {
// // // // // // // // //   //       console.error('Error fetching menu items:', error);
// // // // // // // // //   //     }
// // // // // // // // //   //   };

// // // // // // // // //   //   fetchMenuItems();
// // // // // // // // //   // }, []);

// // // // // // // // //     useEffect(() => {
// // // // // // // // //     const fetchMenuItems = async () => {
// // // // // // // // //       try {
// // // // // // // // //         const response = await axios.get('http://localhost:4000/api/food/list');
// // // // // // // // //         console.log('Fetched menu items:', response.data); // Debugging log
// // // // // // // // //         if (response.data.success && Array.isArray(response.data.data)) {
// // // // // // // // //           setMenuItems(response.data.data);
// // // // // // // // //         } else {
// // // // // // // // //           console.error('Fetched data is not an array:', response.data);
// // // // // // // // //         }
// // // // // // // // //       } catch (error) {
// // // // // // // // //         console.error('Error fetching menu items:', error);
// // // // // // // // //       }
// // // // // // // // //     };
  
// // // // // // // // //     fetchMenuItems();
// // // // // // // // //   }, []);

// // // // // // // // //   const openPdfMenu = () => {
// // // // // // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // // // // // //   };

// // // // // // // // //   const handleAddToCart = (item) => {
// // // // // // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // // // // // //     setSelectedItem(null); // Close the modal
// // // // // // // // //   };

// // // // // // // // //   const toggleCategory = (category) => {
// // // // // // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // // // // // //   };

// // // // // // // // //   return (
// // // // // // // // //     // <div className="w-full">
// // // // // // // // //     //   <div className="py-8"
// // // // // // // // //     //   style={{
// // // // // // // // //     //     backgroundImage: 'url(/images/ourmenu.jpg)',
// // // // // // // // //     //     backgroundSize: 'cover',
// // // // // // // // //     //     backgroundPosition: 'center',
// // // // // // // // //     //   }}
// // // // // // // // //     //   >
// // // // // // // // //     //     <motion.h1 
// // // // // // // // //     //       initial={{ opacity: 0, y: -20 }}
// // // // // // // // //     //       animate={{ opacity: 1, y: 0 }}
// // // // // // // // //     //       className="text-4xl font-bold text-center text-white"
// // // // // // // // //     //     >
// // // // // // // // //     //       Our Menu
// // // // // // // // //     //     </motion.h1>
// // // // // // // // //     //   </div>
// // // // // // // // //     //   <TopLinks />
// // // // // // // // //     //   <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // // // // // //     //     <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // // // // // // //     //       {Array.isArray(menuItems) && menuItems.map((section, index) => (
// // // // // // // // //     //         <Link
// // // // // // // // //     //           key={index}
// // // // // // // // //     //           to={section.category}
// // // // // // // // //     //           smooth={true}
// // // // // // // // //     //           duration={500}
// // // // // // // // //     //           className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // // //     //           style={{ minWidth: '150px' }}
// // // // // // // // //     //         >
// // // // // // // // //     //           {section.category}
// // // // // // // // //     //         </Link>
// // // // // // // // //     //       ))}
// // // // // // // // //     //     </div>
// // // // // // // // //     //     <div className="space-y-16">
// // // // // // // // //     //       {Array.isArray(menuItems) && menuItems.map((section, index) => (
// // // // // // // // //     //         <Element name={section.category} key={section.category}>
// // // // // // // // //     //           <motion.div
// // // // // // // // //     //             initial={{ opacity: 0, y: 20 }}
// // // // // // // // //     //             animate={{ opacity: 1, y: 0 }}
// // // // // // // // //     //             transition={{ delay: index * 0.1 }}
// // // // // // // // //     //           >
// // // // // // // // //     //             <div className="flex justify-between items-center mb-8">
// // // // // // // // //     //               <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // // // // // //     //               <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // // // // // //     //                 {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // // // // // //     //               </button>
// // // // // // // // //     //             </div>
// // // // // // // // //     //             {expandedCategory === section.category ? (
// // // // // // // // //     //               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // // // // // //     //                 {section.items.map((item, itemIndex) => (
// // // // // // // // //     //                   <motion.div
// // // // // // // // //     //                     key={item.name}
// // // // // // // // //     //                     initial={{ opacity: 0 }}
// // // // // // // // //     //                     animate={{ opacity: 1 }}
// // // // // // // // //     //                     transition={{ delay: itemIndex * 0.1 }}
// // // // // // // // //     //                   >
// // // // // // // // //     //                     <MenuCard item={item} onClick={setSelectedItem} />
// // // // // // // // //     //                   </motion.div>
// // // // // // // // //     //                 ))}
// // // // // // // // //     //               </div>
// // // // // // // // //     //             ) : (
// // // // // // // // //     //               <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // // // // // //     //             )}
// // // // // // // // //     //           </motion.div>
// // // // // // // // //     //         </Element>
// // // // // // // // //     //       ))}
// // // // // // // // //     //     </div>
// // // // // // // // //     //   </div>
// // // // // // // // //     //   <button
// // // // // // // // //     //     onClick={openPdfMenu}
// // // // // // // // //     //     className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // // // // // //     //   >
// // // // // // // // //     //     <FaFilePdf className="text-2xl" />
// // // // // // // // //     //     <span className="font-medium">Menu PDF</span>
// // // // // // // // //     //   </button>
// // // // // // // // //     //   {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // // // // // //     // </div>
// // // // // // // // //       <div className="w-full">
// // // // // // // // //         <div className="py-8"
// // // // // // // // //         style={{
// // // // // // // // //           backgroundImage: 'url(/images/ourmenu.jpg)',
// // // // // // // // //           backgroundSize: 'cover',
// // // // // // // // //           backgroundPosition: 'center',
// // // // // // // // //         }}
// // // // // // // // //         >
// // // // // // // // //           <motion.h1 
// // // // // // // // //             initial={{ opacity: 0, y: -20 }}
// // // // // // // // //             animate={{ opacity: 1, y: 0 }}
// // // // // // // // //             className="text-4xl font-bold text-center text-white"
// // // // // // // // //           >
// // // // // // // // //             Our Menu
// // // // // // // // //           </motion.h1>
// // // // // // // // //         </div>
// // // // // // // // //         <TopLinks />
// // // // // // // // //         <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // // // // // //           <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // // // // // // //             {Array.isArray(menuItems) && menuItems.map((section, index) => (
// // // // // // // // //               <Link
// // // // // // // // //                 key={index}
// // // // // // // // //                 to={section.category}
// // // // // // // // //                 smooth={true}
// // // // // // // // //                 duration={500}
// // // // // // // // //                 className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // // //                 style={{ minWidth: '150px' }}
// // // // // // // // //               >
// // // // // // // // //                 {section.category}
// // // // // // // // //               </Link>
// // // // // // // // //             ))}
// // // // // // // // //           </div>
// // // // // // // // //           <div className="space-y-16">
// // // // // // // // //             {Array.isArray(menuItems) && menuItems.map((section, index) => (
// // // // // // // // //               <Element name={section.category} key={section.category}>
// // // // // // // // //                 <motion.div
// // // // // // // // //                   initial={{ opacity: 0, y: 20 }}
// // // // // // // // //                   animate={{ opacity: 1, y: 0 }}
// // // // // // // // //                   transition={{ delay: index * 0.1 }}
// // // // // // // // //                 >
// // // // // // // // //                   <div className="flex justify-between items-center mb-8">
// // // // // // // // //                     <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // // // // // //                     <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // // // // // //                       {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // // // // // //                     </button>
// // // // // // // // //                   </div>
// // // // // // // // //                   {expandedCategory === section.category ? (
// // // // // // // // //                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // // // // // //                       {section.items.map((item, itemIndex) => (
// // // // // // // // //                         <motion.div
// // // // // // // // //                           key={item.name}
// // // // // // // // //                           initial={{ opacity: 0 }}
// // // // // // // // //                           animate={{ opacity: 1 }}
// // // // // // // // //                           transition={{ delay: itemIndex * 0.1 }}
// // // // // // // // //                         >
// // // // // // // // //                           <MenuCard item={item} onClick={setSelectedItem} />
// // // // // // // // //                         </motion.div>
// // // // // // // // //                       ))}
// // // // // // // // //                     </div>
// // // // // // // // //                   ) : (
// // // // // // // // //                     <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // // // // // //                   )}
// // // // // // // // //                 </motion.div>
// // // // // // // // //               </Element>
// // // // // // // // //             ))}
// // // // // // // // //           </div>
// // // // // // // // //         </div>
// // // // // // // // //         <button
// // // // // // // // //           onClick={openPdfMenu}
// // // // // // // // //           className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // // // // // //         >
// // // // // // // // //           <FaFilePdf className="text-2xl" />
// // // // // // // // //           <span className="font-medium">Menu PDF</span>
// // // // // // // // //         </button>
// // // // // // // // //         {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // // // // // //       </div>
// // // // // // // // //   );
// // // // // // // // // }

// // // // // // // // // export default Menu;

// // // // // import React, { useState, useEffect } from 'react';
// // // // // import axios from 'axios';
// // // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // // import { motion } from 'framer-motion';
// // // // // import Slider from 'react-slick';
// // // // // import "slick-carousel/slick/slick.css";
// // // // // import "slick-carousel/slick/slick-theme.css";
// // // // // import { Link, Element } from 'react-scroll';
// // // // // import ItemModal from './ItemModal';
// // // // // import { useStore } from '../context/StoreContext';

// // // // // function MenuCard({ item, onClick }) {
// // // // //   return (
// // // // //     <motion.div
// // // // //       whileHover={{ scale: 1.05 }}
// // // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // // //       onClick={() => onClick(item)}
// // // // //     >
// // // // //       {item.name === 'Brazilian Fudge' && (
// // // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // // //           Showstopper
// // // // //         </div>
// // // // //       )}
// // // // //       <div className="h-48 relative overflow-hidden">
// // // // //         <img
// // // // //           src={item.image || "/images/placeholder.jpg"}
// // // // //           alt={item.name}
// // // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // // //         />
// // // // //       </div>
// // // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // // //         <div className="flex justify-between items-center">
// // // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // // //         </div>
// // // // //       </div>
// // // // //     </motion.div>
// // // // //   );
// // // // // }

// // // // // function CategoryCarousel({ items, onClick }) {
// // // // //   const settings = {
// // // // //     dots: true,
// // // // //     infinite: true,
// // // // //     speed: 500,
// // // // //     slidesToShow: 3,
// // // // //     slidesToScroll: 1,
// // // // //     autoplay: true,
// // // // //     autoplaySpeed: 3000,
// // // // //     responsive: [
// // // // //       {
// // // // //         breakpoint: 1024,
// // // // //         settings: {
// // // // //           slidesToShow: 2,
// // // // //           slidesToScroll: 1
// // // // //         }
// // // // //       },
// // // // //       {
// // // // //         breakpoint: 640,
// // // // //         settings: {
// // // // //           slidesToShow: 1,
// // // // //           slidesToScroll: 1
// // // // //         }
// // // // //       }
// // // // //     ]
// // // // //   };

// // // // //   return (
// // // // //     <Slider {...settings}>
// // // // //       {items.map((item, index) => (
// // // // //         <div key={index}>
// // // // //           <MenuCard item={item} onClick={onClick} />
// // // // //         </div>
// // // // //       ))}
// // // // //     </Slider>
// // // // //   );
// // // // // }

// // // // // function TopLinks() {
// // // // //   const links = [
// // // // //     { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
// // // // //     { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
// // // // //     { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
// // // // //   ];

// // // // //   return (
// // // // //     <div className="flex justify-center space-x-4 py-8">
// // // // //       {links.map((link, index) => (
// // // // //         <a
// // // // //           key={index}
// // // // //           href={link.url}
// // // // //           target="_blank"
// // // // //           rel="noopener noreferrer"
// // // // //           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // //         >
// // // // //           {link.text}
// // // // //         </a>
// // // // //       ))}
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // function Menu() {
// // // // //   const { dispatch } = useStore();
// // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // // //   const [menuItems, setMenuItems] = useState([]);

// // // // //   useEffect(() => {
// // // // //     // const fetchMenuItems = async () => {
// // // // //     //   try {
// // // // //     //     const response = await axios.get('http://localhost:4000/api/food/list');
// // // // //     //     console.log('Fetched menu items:', response.data); // Debugging log
// // // // //     //     if (response.data.success && Array.isArray(response.data.data)) {
// // // // //     //       setMenuItems(response.data.data);
// // // // //     //     } else {
// // // // //     //       console.error('Fetched data is not an array:', response.data);
// // // // //     //     }
// // // // //     //   } catch (error) {
// // // // //     //     console.error('Error fetching menu items:', error);
// // // // //     //   }
// // // // //     // };

// // // // //     // fetchMenuItems();
// // // // //     const fetchMenuItems = async () => {
// // // // //       try {
// // // // //         const response = await axios.get('http://localhost:4000/api/food/list');
// // // // //         console.log('Fetched menu items:', response.data); // Debugging log
    
// // // // //         if (response.data.success) {
// // // // //           // Check if the data is an object and convert it into an array
// // // // //           const menuItemsArray = Array.isArray(response.data.data) ? response.data.data : Object.values(response.data.data);
// // // // //           setMenuItems(menuItemsArray);
// // // // //         } else {
// // // // //           console.error('Fetched data is not an array:', response.data);
// // // // //         }
// // // // //       } catch (error) {
// // // // //         console.error('Error fetching menu items:', error);
// // // // //       }
// // // // //     };
    
// // // // //     fetchMenuItems();    
// // // // //   }, []);

// // // // //   const openPdfMenu = () => {
// // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // //   };

// // // // //   const handleAddToCart = (item) => {
// // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // //     setSelectedItem(null); // Close the modal
// // // // //   };

// // // // //   const toggleCategory = (category) => {
// // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // //   };

// // // // //   return (
// // // // //     <div className="w-full">
// // // // //       <div className="py-8"
// // // // //       style={{
// // // // //         backgroundImage: 'url(/images/ourmenu.jpg)',
// // // // //         backgroundSize: 'cover',
// // // // //         backgroundPosition: 'center',
// // // // //       }}
// // // // //       >
// // // // //         <motion.h1 
// // // // //           initial={{ opacity: 0, y: -20 }}
// // // // //           animate={{ opacity: 1, y: 0 }}
// // // // //           className="text-4xl font-bold text-center text-white"
// // // // //         >
// // // // //           Our Menu
// // // // //         </motion.h1>
// // // // //       </div>
// // // // //       <TopLinks />
// // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // //         <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // // //           {Array.isArray(menuItems) && menuItems.map((section, index) => (
// // // // //             <Link
// // // // //               key={index}
// // // // //               to={section.category}
// // // // //               smooth={true}
// // // // //               duration={500}
// // // // //               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // //               style={{ minWidth: '150px' }}
// // // // //             >
// // // // //               {section.category}
// // // // //             </Link>
// // // // //           ))}
// // // // //         </div>
// // // // //         {/* <div className="space-y-16">
// // // // //           {Array.isArray(menuItems) && menuItems.map((section, index) => (
// // // // //             <Element name={section.category} key={section.category}>
// // // // //               <motion.div
// // // // //                 initial={{ opacity: 0, y: 20 }}
// // // // //                 animate={{ opacity: 1, y: 0 }}
// // // // //                 transition={{ delay: index * 0.1 }}
// // // // //               >
// // // // //                 <div className="flex justify-between items-center mb-8">
// // // // //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // //                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // //                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // //                   </button>
// // // // //                 </div>
// // // // //                 {expandedCategory === section.category ? (
// // // // //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // //                     {section.items.map((item, itemIndex) => (
// // // // //                       <motion.div
// // // // //                         key={item.name}
// // // // //                         initial={{ opacity: 0 }}
// // // // //                         animate={{ opacity: 1 }}
// // // // //                         transition={{ delay: itemIndex * 0.1 }}
// // // // //                       >
// // // // //                         <MenuCard item={item} onClick={setSelectedItem} />
// // // // //                       </motion.div>
// // // // //                     ))}
// // // // //                   </div>
// // // // //                 ) : (
// // // // //                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // //                 )}
// // // // //               </motion.div>
// // // // //             </Element>
// // // // //           ))}
// // // // //         </div>
// // // // //       </div> */}
// // // // //       <div className="space-y-16">
// // // // //   {/* Check if menuItems is an array and it is not empty */}
// // // // //   {Array.isArray(menuItems) && menuItems.length > 0 ? (
// // // // //     menuItems.map((section, index) => (
// // // // //       <Element name={section.category} key={section.category}>
// // // // //         <motion.div
// // // // //           initial={{ opacity: 0, y: 20 }}
// // // // //           animate={{ opacity: 1, y: 0 }}
// // // // //           transition={{ delay: index * 0.1 }}
// // // // //         >
// // // // //           <div className="flex justify-between items-center mb-8">
// // // // //             <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // //             <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // //               {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // //             </button>
// // // // //           </div>
          
// // // // //           {/* Check if section.items is an array and it is not empty */}
// // // // //           {Array.isArray(section.items) && section.items.length > 0 ? (
// // // // //             expandedCategory === section.category ? (
// // // // //               <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // //                 {section.items.map((item, itemIndex) => (
// // // // //                   <motion.div
// // // // //                     key={item.name}
// // // // //                     initial={{ opacity: 0 }}
// // // // //                     animate={{ opacity: 1 }}
// // // // //                     transition={{ delay: itemIndex * 0.1 }}
// // // // //                   >
// // // // //                     <MenuCard item={item} onClick={setSelectedItem} />
// // // // //                   </motion.div>
// // // // //                 ))}
// // // // //               </div>
// // // // //             ) : (
// // // // //               <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // //             )
// // // // //           ) : (
// // // // //             <p>No items available for this category.</p>
// // // // //           )}
// // // // //         </motion.div>
// // // // //       </Element>
// // // // //     ))
// // // // //   ) : (
// // // // //     <p>No menu sections available.</p> // This shows if menuItems is not an array or empty
// // // // //   )}
// // // // // </div>
// // // // // </div>
// // // // //       <button
// // // // //         onClick={openPdfMenu}
// // // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // //       >
// // // // //         <FaFilePdf className="text-2xl" />
// // // // //         <span className="font-medium">Menu PDF</span>
// // // // //       </button>
// // // // //       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default Menu;




// // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // import axios from 'axios';
// // // // // // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // // // // // import { motion } from 'framer-motion';
// // // // // // // // import Slider from 'react-slick';
// // // // // // // // import "slick-carousel/slick/slick.css";
// // // // // // // // import "slick-carousel/slick/slick-theme.css";
// // // // // // // // import { Link, Element } from 'react-scroll';
// // // // // // // // import ItemModal from './ItemModal';
// // // // // // // // import { useStore } from '../context/StoreContext';

// // // // // // // // function MenuCard({ item, onClick }) {
// // // // // // // //   return (
// // // // // // // //     <motion.div
// // // // // // // //       whileHover={{ scale: 1.05 }}
// // // // // // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // // // // // //       onClick={() => onClick(item)}
// // // // // // // //     >
// // // // // // // //       {item.name === 'Brazilian Fudge' && (
// // // // // // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // // // // // //           Showstopper
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //       <div className="h-48 relative overflow-hidden">
// // // // // // // //         <img
// // // // // // // //           src={item.image || "/images/placeholder.jpg"}
// // // // // // // //           alt={item.name}
// // // // // // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // // // // // //         />
// // // // // // // //       </div>
// // // // // // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // // // // // //         <div className="flex justify-between items-center">
// // // // // // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // // // // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     </motion.div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // function CategoryCarousel({ items, onClick }) {
// // // // // // // //   const settings = {
// // // // // // // //     dots: true,
// // // // // // // //     infinite: true,
// // // // // // // //     speed: 500,
// // // // // // // //     slidesToShow: 3,
// // // // // // // //     slidesToScroll: 1,
// // // // // // // //     autoplay: true,
// // // // // // // //     autoplaySpeed: 3000,
// // // // // // // //     responsive: [
// // // // // // // //       {
// // // // // // // //         breakpoint: 1024,
// // // // // // // //         settings: {
// // // // // // // //           slidesToShow: 2,
// // // // // // // //           slidesToScroll: 1
// // // // // // // //         }
// // // // // // // //       },
// // // // // // // //       {
// // // // // // // //         breakpoint: 640,
// // // // // // // //         settings: {
// // // // // // // //           slidesToShow: 1,
// // // // // // // //           slidesToScroll: 1
// // // // // // // //         }
// // // // // // // //       }
// // // // // // // //     ]
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <Slider {...settings}>
// // // // // // // //       {items.map((item, index) => (
// // // // // // // //         <div key={index}>
// // // // // // // //           <MenuCard item={item} onClick={onClick} />
// // // // // // // //         </div>
// // // // // // // //       ))}
// // // // // // // //     </Slider>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // function TopLinks() {
// // // // // // // //   const links = [
// // // // // // // //     { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
// // // // // // // //     { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
// // // // // // // //     { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
// // // // // // // //   ];

// // // // // // // //   return (
// // // // // // // //     <div className="flex justify-center space-x-4 py-8">
// // // // // // // //       {links.map((link, index) => (
// // // // // // // //         <a
// // // // // // // //           key={index}
// // // // // // // //           href={link.url}
// // // // // // // //           target="_blank"
// // // // // // // //           rel="noopener noreferrer"
// // // // // // // //           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // //         >
// // // // // // // //           {link.text}
// // // // // // // //         </a>
// // // // // // // //       ))}
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // function Menu() {
// // // // // // // //   const { dispatch } = useStore();
// // // // // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // // // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // // // // // //   const [menuItems, setMenuItems] = useState([]);

// // // // // // // //   useEffect(() => {
// // // // // // // //     const fetchMenuItems = async () => {
// // // // // // // //       try {
// // // // // // // //         const response = await axios.get('http://localhost:4000/api/food/list');
// // // // // // // //         console.log('Fetched menu items:', response.data); // Debugging log

// // // // // // // //         if (response.data.success) {
// // // // // // // //           // Check if the data is an object and convert it into an array
// // // // // // // //           const menuItemsArray = Array.isArray(response.data.data)
// // // // // // // //             ? response.data.data
// // // // // // // //             : Object.values(response.data.data);
// // // // // // // //           setMenuItems(menuItemsArray);
// // // // // // // //         } else {
// // // // // // // //           console.error('Fetched data is not an array:', response.data);
// // // // // // // //         }
// // // // // // // //       } catch (error) {
// // // // // // // //         console.error('Error fetching menu items:', error);
// // // // // // // //       }
// // // // // // // //     };

// // // // // // // //     fetchMenuItems();    
// // // // // // // //   }, []);

// // // // // // // //   const openPdfMenu = () => {
// // // // // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // // // // //   };

// // // // // // // //   const handleAddToCart = (item) => {
// // // // // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // // // // //     setSelectedItem(null); // Close the modal
// // // // // // // //   };

// // // // // // // //   const toggleCategory = (category) => {
// // // // // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <div className="w-full">
// // // // // // // //       <div
// // // // // // // //         className="py-8"
// // // // // // // //         style={{
// // // // // // // //           backgroundImage: 'url(/images/ourmenu.jpg)',
// // // // // // // //           backgroundSize: 'cover',
// // // // // // // //           backgroundPosition: 'center',
// // // // // // // //         }}
// // // // // // // //       >
// // // // // // // //         <motion.h1 
// // // // // // // //           initial={{ opacity: 0, y: -20 }}
// // // // // // // //           animate={{ opacity: 1, y: 0 }}
// // // // // // // //           className="text-4xl font-bold text-center text-white"
// // // // // // // //         >
// // // // // // // //           Our Menu
// // // // // // // //         </motion.h1>
// // // // // // // //       </div>
// // // // // // // //       <TopLinks />
// // // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // // // // //         <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // // // // // //           {Array.isArray(menuItems) && menuItems.map((section, index) => (
// // // // // // // //             <Link
// // // // // // // //               key={index}
// // // // // // // //               to={section.category}
// // // // // // // //               smooth={true}
// // // // // // // //               duration={500}
// // // // // // // //               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // //               style={{ minWidth: '150px' }}
// // // // // // // //             >
// // // // // // // //               {section.category}
// // // // // // // //             </Link>
// // // // // // // //           ))}
// // // // // // // //         </div>

// // // // // // // //         <div className="space-y-16">
// // // // // // // //           {/* Check if menuItems is an array and it is not empty */}
// // // // // // // //           {Array.isArray(menuItems) && menuItems.length > 0 ? (
// // // // // // // //             menuItems.map((section, index) => (
// // // // // // // //               <Element name={section.category} key={section.category}>
// // // // // // // //                 <motion.div
// // // // // // // //                   initial={{ opacity: 0, y: 20 }}
// // // // // // // //                   animate={{ opacity: 1, y: 0 }}
// // // // // // // //                   transition={{ delay: index * 0.1 }}
// // // // // // // //                 >
// // // // // // // //                   <div className="flex justify-between items-center mb-8">
// // // // // // // //                     <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // // // // //                     <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // // // // //                       {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // // // // //                     </button>
// // // // // // // //                   </div>

// // // // // // // //                   {/* Check if section.items is an array and it is not empty */}
// // // // // // // //                   {Array.isArray(section.items) && section.items.length > 0 ? (
// // // // // // // //                     expandedCategory === section.category ? (
// // // // // // // //                       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // // // // //                         {section.items.map((item, itemIndex) => (
// // // // // // // //                           <motion.div
// // // // // // // //                             key={item.name}
// // // // // // // //                             initial={{ opacity: 0 }}
// // // // // // // //                             animate={{ opacity: 1 }}
// // // // // // // //                             transition={{ delay: itemIndex * 0.1 }}
// // // // // // // //                           >
// // // // // // // //                             <MenuCard item={item} onClick={setSelectedItem} />
// // // // // // // //                           </motion.div>
// // // // // // // //                         ))}
// // // // // // // //                       </div>
// // // // // // // //                     ) : (
// // // // // // // //                       <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // // // // //                     )
// // // // // // // //                   ) : (
// // // // // // // //                     <p>No items available for this category.</p>
// // // // // // // //                   )}
// // // // // // // //                 </motion.div>
// // // // // // // //               </Element>
// // // // // // // //             ))
// // // // // // // //           ) : (
// // // // // // // //             <p>No menu sections available.</p> // This shows if menuItems is not an array or empty
// // // // // // // //           )}
// // // // // // // //         </div>
// // // // // // // //       </div>

// // // // // // // //       <button
// // // // // // // //         onClick={openPdfMenu}
// // // // // // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // // // // //       >
// // // // // // // //         <FaFilePdf className="text-2xl" />
// // // // // // // //         <span className="font-medium">Menu PDF</span>
// // // // // // // //       </button>

// // // // // // // //       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // export default Menu;










// // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // // // // // import { motion } from 'framer-motion';
// // // // // // // // import Slider from 'react-slick';
// // // // // // // // import "slick-carousel/slick/slick.css";
// // // // // // // // import "slick-carousel/slick/slick-theme.css";
// // // // // // // // import { Link, Element } from 'react-scroll';
// // // // // // // // import ItemModal from './ItemModal';
// // // // // // // // import { useStore } from '../context/StoreContext';
// // // // // // // // import axios from 'axios'; // Make sure axios is installed or use your preferred method to fetch data

// // // // // // // // function MenuCard({ item, onClick }) {
// // // // // // // //   return (
// // // // // // // //     <motion.div
// // // // // // // //       whileHover={{ scale: 1.05 }}
// // // // // // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // // // // // //       onClick={() => onClick(item)}
// // // // // // // //     >
// // // // // // // //       {item.name === 'Brazilian Fudge' && (
// // // // // // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // // // // // //           Showstopper
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //       <div className="h-48 relative overflow-hidden">
// // // // // // // //         <img
// // // // // // // //           src={item.image || "/images/placeholder.jpg"}
// // // // // // // //           alt={item.name}
// // // // // // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // // // // // //         />
// // // // // // // //       </div>
// // // // // // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // // // // // //         <div className="flex justify-between items-center">
// // // // // // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // // // // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     </motion.div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // function CategoryCarousel({ items, onClick }) {
// // // // // // // //   const settings = {
// // // // // // // //     dots: true,
// // // // // // // //     infinite: true,
// // // // // // // //     speed: 500,
// // // // // // // //     slidesToShow: 3,
// // // // // // // //     slidesToScroll: 1,
// // // // // // // //     autoplay: true,
// // // // // // // //     autoplaySpeed: 3000,
// // // // // // // //     responsive: [
// // // // // // // //       {
// // // // // // // //         breakpoint: 1024,
// // // // // // // //         settings: {
// // // // // // // //           slidesToShow: 2,
// // // // // // // //           slidesToScroll: 1
// // // // // // // //         }
// // // // // // // //       },
// // // // // // // //       {
// // // // // // // //         breakpoint: 640,
// // // // // // // //         settings: {
// // // // // // // //           slidesToShow: 1,
// // // // // // // //           slidesToScroll: 1
// // // // // // // //         }
// // // // // // // //       }
// // // // // // // //     ]
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <Slider {...settings}>
// // // // // // // //       {items.map((item, index) => (
// // // // // // // //         <div key={index}>
// // // // // // // //           <MenuCard item={item} onClick={onClick} />
// // // // // // // //         </div>
// // // // // // // //       ))}
// // // // // // // //     </Slider>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // function TopLinks() {
// // // // // // // //   const links = [
// // // // // // // //     { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
// // // // // // // //     { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
// // // // // // // //     { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
// // // // // // // //   ];

// // // // // // // //   return (
// // // // // // // //     <div className="flex justify-center space-x-4 py-8">
// // // // // // // //       {links.map((link, index) => (
// // // // // // // //         <a
// // // // // // // //           key={index}
// // // // // // // //           href={link.url}
// // // // // // // //           target="_blank"
// // // // // // // //           rel="noopener noreferrer"
// // // // // // // //           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // //         >
// // // // // // // //           {link.text}
// // // // // // // //         </a>
// // // // // // // //       ))}
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // // function Menu() {
// // // // // // // // //   const { dispatch } = useStore();
// // // // // // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // // // // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // // // // // // //   const [menuItems, setMenuItems] = useState([]); // Initialize state to store fetched menu items
// // // // // // // // //   const [loading, setLoading] = useState(true); // To track the loading state
// // // // // // // // //   const [error, setError] = useState(null); // To track any errors during fetch

// // // // // // // // //   useEffect(() => {
// // // // // // // // //     // Make the API call to fetch menu data
// // // // // // // // //     axios.get('/api/menuItems') // Replace with your backend API endpoint
// // // // // // // // //       .then(response => {
// // // // // // // // //         setMenuItems(response.data); // Update state with the data from the backend
// // // // // // // // //         setLoading(false); // Set loading to false after data is fetched
// // // // // // // // //       })
// // // // // // // // //       .catch(err => {
// // // // // // // // //         console.error('Error fetching menu items:', err);
// // // // // // // // //         setError('Failed to load menu items'); // Set error if the request fails
// // // // // // // // //         setLoading(false); // Set loading to false even if there's an error
// // // // // // // // //       });
// // // // // // // // //   }, []); // Empty array to only run once when the component mounts

// // // // // // // // //   const openPdfMenu = () => {
// // // // // // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // // // // // //   };

// // // // // // // // //   const handleAddToCart = (item) => {
// // // // // // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // // // // // //     setSelectedItem(null); // Close the modal
// // // // // // // // //   };

// // // // // // // // //   const toggleCategory = (category) => {
// // // // // // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // // // // // //   };

// // // // // // // // //   if (loading) {
// // // // // // // // //     return <div>Loading menu...</div>; // Show loading state
// // // // // // // // //   }

// // // // // // // // //   if (error) {
// // // // // // // // //     return <div>{error}</div>; // Show error message
// // // // // // // // //   }

// // // // // // // // //   return (
// // // // // // // // //     <div className="w-full">
// // // // // // // // //       <div className="py-8"
// // // // // // // // //       style={{
// // // // // // // // //         backgroundImage: 'url(../public/images/ourmenu.jpg)',
// // // // // // // // //         backgroundSize: 'cover',
// // // // // // // // //         backgroundPosition: 'center',
// // // // // // // // //       }}
// // // // // // // // //       >
// // // // // // // // //         <motion.h1 
// // // // // // // // //           initial={{ opacity: 0, y: -20 }}
// // // // // // // // //           animate={{ opacity: 1, y: 0 }}
// // // // // // // // //           className="text-4xl font-bold text-center text-white"
// // // // // // // // //         >
// // // // // // // // //           Our Menu
// // // // // // // // //         </motion.h1>
// // // // // // // // //       </div>
// // // // // // // // //       <TopLinks />
// // // // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // // // // // //         <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // // // // // // //           {menuItems.map((section, index) => (
// // // // // // // // //             <Link
// // // // // // // // //               key={index}
// // // // // // // // //               to={section.category}
// // // // // // // // //               smooth={true}
// // // // // // // // //               duration={500}
// // // // // // // // //               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // // //               style={{ minWidth: '150px' }}
// // // // // // // // //             >
// // // // // // // // //               {section.category}
// // // // // // // // //             </Link>
// // // // // // // // //           ))}
// // // // // // // // //         </div>
// // // // // // // // //         <div className="space-y-16">
// // // // // // // // //           {menuItems.map((section, index) => (
// // // // // // // // //             <Element name={section.category} key={section.category}>
// // // // // // // // //               <motion.div
// // // // // // // // //                 initial={{ opacity: 0, y: 20 }}
// // // // // // // // //                 animate={{ opacity: 1, y: 0 }}
// // // // // // // // //                 transition={{ delay: index * 0.1 }}
// // // // // // // // //               >
// // // // // // // // //                 <div className="flex justify-between items-center mb-8">
// // // // // // // // //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // // // // // //                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // // // // // //                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // // // // // //                   </button>
// // // // // // // // //                 </div>
// // // // // // // // //                 {expandedCategory === section.category ? (
// // // // // // // // //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // // // // // //                     {section.items.map((item, itemIndex) => (
// // // // // // // // //                       <motion.div
// // // // // // // // //                         key={item.name}
// // // // // // // // //                         initial={{ opacity: 0 }}
// // // // // // // // //                         animate={{ opacity: 1 }}
// // // // // // // // //                         transition={{ delay: itemIndex * 0.1 }}
// // // // // // // // //                       >
// // // // // // // // //                         <MenuCard item={item} onClick={setSelectedItem} />
// // // // // // // // //                       </motion.div>
// // // // // // // // //                     ))}
// // // // // // // // //                   </div>
// // // // // // // // //                 ) : (
// // // // // // // // //                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // // // // // //                 )}
// // // // // // // // //               </motion.div>
// // // // // // // // //             </Element>
// // // // // // // // //           ))}
// // // // // // // // //         </div>
// // // // // // // // //       </div>
// // // // // // // // //       <button
// // // // // // // // //         onClick={openPdfMenu}
// // // // // // // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // // // // // //       >
// // // // // // // // //         <FaFilePdf className="text-2xl" />
// // // // // // // // //         <span className="font-medium">Menu PDF</span>
// // // // // // // // //       </button>
// // // // // // // // //       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // // // // // //     </div>
// // // // // // // // function Menu() {
// // // // // // // //   const { dispatch } = useStore();
// // // // // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // // // // //   const [expandedCategory, setExpandedCategory] = useState(null);

// // // // // // // //   const openPdfMenu = () => {
// // // // // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // // // // //   };

// // // // // // // //   const handleAddToCart = (item) => {
// // // // // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // // // // //     setSelectedItem(null); // Close the modal
// // // // // // // //   };

// // // // // // // //   const toggleCategory = (category) => {
// // // // // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <div className="w-full">
// // // // // // // //       <div className="py-8"
// // // // // // // //         style={{
// // // // // // // //           backgroundImage: 'url(../public/images/ourmenu.jpg)',
// // // // // // // //           backgroundSize: 'cover',
// // // // // // // //           backgroundPosition: 'center',
// // // // // // // //         }}
// // // // // // // //       >
// // // // // // // //         <motion.h1 
// // // // // // // //           initial={{ opacity: 0, y: -20 }}
// // // // // // // //           animate={{ opacity: 1, y: 0 }}
// // // // // // // //           className="text-4xl font-bold text-center text-white"
// // // // // // // //         >
// // // // // // // //           Our Menu
// // // // // // // //         </motion.h1>
// // // // // // // //       </div>
// // // // // // // //       <TopLinks />
// // // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // // // // //         <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // // // // // //           {menuItems.map((section, index) => (
// // // // // // // //             <Link
// // // // // // // //               key={index}
// // // // // // // //               to={section.category}
// // // // // // // //               smooth={true}
// // // // // // // //               duration={500}
// // // // // // // //               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // //               style={{ minWidth: '150px' }}
// // // // // // // //             >
// // // // // // // //               {section.category}
// // // // // // // //             </Link>
// // // // // // // //           ))}
// // // // // // // //         </div>
// // // // // // // //         <div className="space-y-16">
// // // // // // // //           {menuItems.map((section, index) => (
// // // // // // // //             <Element name={section.category} key={section.category}>
// // // // // // // //               <motion.div
// // // // // // // //                 initial={{ opacity: 0, y: 20 }}
// // // // // // // //                 animate={{ opacity: 1, y: 0 }}
// // // // // // // //                 transition={{ delay: index * 0.1 }}
// // // // // // // //               >
// // // // // // // //                 <div className="flex justify-between items-center mb-8">
// // // // // // // //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // // // // //                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // // // // //                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // // // // //                   </button>
// // // // // // // //                 </div>
// // // // // // // //                 {expandedCategory === section.category ? (
// // // // // // // //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // // // // //                     {section.items.map((item, itemIndex) => (
// // // // // // // //                       <motion.div
// // // // // // // //                         key={item.name}
// // // // // // // //                         initial={{ opacity: 0 }}
// // // // // // // //                         animate={{ opacity: 1 }}
// // // // // // // //                         transition={{ delay: itemIndex * 0.1 }}
// // // // // // // //                       >
// // // // // // // //                         <MenuCard item={item} onClick={setSelectedItem} />
// // // // // // // //                       </motion.div>
// // // // // // // //                     ))}
// // // // // // // //                   </div>
// // // // // // // //                 ) : (
// // // // // // // //                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // // // // //                 )}
// // // // // // // //               </motion.div>
// // // // // // // //             </Element>
// // // // // // // //           ))}
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //       <button
// // // // // // // //         onClick={openPdfMenu}
// // // // // // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // // // // //       >
// // // // // // // //         <FaFilePdf className="text-2xl" />
// // // // // // // //         <span className="font-medium">Menu PDF</span>
// // // // // // // //       </button>
// // // // // // // //       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // export default Menu;


// // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // // // // // import { motion } from 'framer-motion';
// // // // // // // // import Slider from 'react-slick';
// // // // // // // // import "slick-carousel/slick/slick.css";
// // // // // // // // import "slick-carousel/slick/slick-theme.css";
// // // // // // // // import { Link, Element } from 'react-scroll';
// // // // // // // // import ItemModal from './ItemModal';
// // // // // // // // import { useStore } from '../context/StoreContext';
// // // // // // // // import axios from 'axios'; // Make sure axios is installed

// // // // // // // // function MenuCard({ item, onClick }) {
// // // // // // // //   return (
// // // // // // // //     <motion.div
// // // // // // // //       whileHover={{ scale: 1.05 }}
// // // // // // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // // // // // //       onClick={() => onClick(item)}
// // // // // // // //     >
// // // // // // // //       {item.name === 'Brazilian Fudge' && (
// // // // // // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // // // // // //           Showstopper
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //       <div className="h-48 relative overflow-hidden">
// // // // // // // //         <img
// // // // // // // //           src={item.image || "/images/placeholder.jpg"}
// // // // // // // //           alt={item.name}
// // // // // // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // // // // // //         />
// // // // // // // //       </div>
// // // // // // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // // // // // //         <div className="flex justify-between items-center">
// // // // // // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // // // // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     </motion.div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // function CategoryCarousel({ items, onClick }) {
// // // // // // // //   const settings = {
// // // // // // // //     dots: true,
// // // // // // // //     infinite: true,
// // // // // // // //     speed: 500,
// // // // // // // //     slidesToShow: 3,
// // // // // // // //     slidesToScroll: 1,
// // // // // // // //     autoplay: true,
// // // // // // // //     autoplaySpeed: 3000,
// // // // // // // //     responsive: [
// // // // // // // //       {
// // // // // // // //         breakpoint: 1024,
// // // // // // // //         settings: {
// // // // // // // //           slidesToShow: 2,
// // // // // // // //           slidesToScroll: 1
// // // // // // // //         }
// // // // // // // //       },
// // // // // // // //       {
// // // // // // // //         breakpoint: 640,
// // // // // // // //         settings: {
// // // // // // // //           slidesToShow: 1,
// // // // // // // //           slidesToScroll: 1
// // // // // // // //         }
// // // // // // // //       }
// // // // // // // //     ]
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <Slider {...settings}>
// // // // // // // //       {items.map((item, index) => (
// // // // // // // //         <div key={index}>
// // // // // // // //           <MenuCard item={item} onClick={onClick} />
// // // // // // // //         </div>
// // // // // // // //       ))}
// // // // // // // //     </Slider>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // function TopLinks() {
// // // // // // // //   const links = [
// // // // // // // //     { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
// // // // // // // //     { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
// // // // // // // //     { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
// // // // // // // //   ];

// // // // // // // //   return (
// // // // // // // //     <div className="flex justify-center space-x-4 py-8">
// // // // // // // //       {links.map((link, index) => (
// // // // // // // //         <a
// // // // // // // //           key={index}
// // // // // // // //           href={link.url}
// // // // // // // //           target="_blank"
// // // // // // // //           rel="noopener noreferrer"
// // // // // // // //           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // //         >
// // // // // // // //           {link.text}
// // // // // // // //         </a>
// // // // // // // //       ))}
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // function Menu() {
// // // // // // // //   const { dispatch } = useStore();
// // // // // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // // // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // // // // // //   const [menuItems, setMenuItems] = useState([]); // Initialize menuItems state
// // // // // // // //   const [loading, setLoading] = useState(true); // Loading state
// // // // // // // //   const [error, setError] = useState(null); // Error state

// // // // // // // //   useEffect(() => {
// // // // // // // //     // Fetch menu items from the backend using axios
// // // // // // // //     axios.get('/api/menuItems') // Replace with your backend API endpoint
// // // // // // // //       .then(response => {
// // // // // // // //         setMenuItems(response.data); // Update state with fetched data
// // // // // // // //         setLoading(false); // Set loading to false
// // // // // // // //       })
// // // // // // // //       .catch(err => {
// // // // // // // //         console.error('Error fetching menu items:', err);
// // // // // // // //         setError('Failed to load menu items');
// // // // // // // //         setLoading(false); // Set loading to false even if there's an error
// // // // // // // //       });
// // // // // // // //   }, []); // Empty dependency array to run only once on component mount


// // // // // // // //   const openPdfMenu = () => {
// // // // // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // // // // //   };

// // // // // // // //   const handleAddToCart = (item) => {
// // // // // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // // // // //     setSelectedItem(null); // Close the modal after adding to cart
// // // // // // // //   };

// // // // // // // //   const toggleCategory = (category) => {
// // // // // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // // // // //   };

// // // // // // // //   if (loading) {
// // // // // // // //     return <div>Loading menu...</div>; // Show loading state
// // // // // // // //   }

// // // // // // // //   if (error) {
// // // // // // // //     return <div>{error}</div>; // Show error state
// // // // // // // //   }

// // // // // // // //   return (
// // // // // // // //     <div className="w-full">
// // // // // // // //       <div className="py-8"
// // // // // // // //         style={{
// // // // // // // //           backgroundImage: 'url(../public/images/ourmenu.jpg)',
// // // // // // // //           backgroundSize: 'cover',
// // // // // // // //           backgroundPosition: 'center',
// // // // // // // //         }}
// // // // // // // //       >
// // // // // // // //         <motion.h1 
// // // // // // // //           initial={{ opacity: 0, y: -20 }}
// // // // // // // //           animate={{ opacity: 1, y: 0 }}
// // // // // // // //           className="text-4xl font-bold text-center text-white"
// // // // // // // //         >
// // // // // // // //           Our Menu
// // // // // // // //         </motion.h1>
// // // // // // // //       </div>
// // // // // // // //       <TopLinks />
// // // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // // // // //         <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // // // // // //           {menuItems.map((section, index) => (
// // // // // // // //             <Link
// // // // // // // //               key={index}
// // // // // // // //               to={section.category}
// // // // // // // //               smooth={true}
// // // // // // // //               duration={500}
// // // // // // // //               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // //               style={{ minWidth: '150px' }}
// // // // // // // //             >
// // // // // // // //               {section.category}
// // // // // // // //             </Link>
// // // // // // // //           ))}
// // // // // // // //         </div>
// // // // // // // //         <div className="space-y-16">
// // // // // // // //           {menuItems.map((section, index) => (
// // // // // // // //             <Element name={section.category} key={section.category}>
// // // // // // // //               <motion.div
// // // // // // // //                 initial={{ opacity: 0, y: 20 }}
// // // // // // // //                 animate={{ opacity: 1, y: 0 }}
// // // // // // // //                 transition={{ delay: index * 0.1 }}
// // // // // // // //               >
// // // // // // // //                 <div className="flex justify-between items-center mb-8">
// // // // // // // //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // // // // //                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // // // // //                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // // // // //                   </button>
// // // // // // // //                 </div>
// // // // // // // //                 {expandedCategory === section.category ? (
// // // // // // // //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // // // // //                     {section.items.map((item, itemIndex) => (
// // // // // // // //                       <motion.div
// // // // // // // //                         key={item.name}
// // // // // // // //                         initial={{ opacity: 0 }}
// // // // // // // //                         animate={{ opacity: 1 }}
// // // // // // // //                         transition={{ delay: itemIndex * 0.1 }}
// // // // // // // //                       >
// // // // // // // //                         <MenuCard item={item} onClick={setSelectedItem} />
// // // // // // // //                       </motion.div>
// // // // // // // //                     ))}
// // // // // // // //                   </div>
// // // // // // // //                 ) : (
// // // // // // // //                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // // // // //                 )}
// // // // // // // //               </motion.div>
// // // // // // // //             </Element>
// // // // // // // //           ))}
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //       <button
// // // // // // // //         onClick={openPdfMenu}
// // // // // // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // // // // //       >
// // // // // // // //         <FaFilePdf className="text-2xl" />
// // // // // // // //         <span className="font-medium">Menu PDF</span>
// // // // // // // //       </button>
// // // // // // // //       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // export default Menu;


// // // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // // // // // import { motion } from 'framer-motion';
// // // // // // // // import Slider from 'react-slick';
// // // // // // // // import "slick-carousel/slick/slick.css";
// // // // // // // // import "slick-carousel/slick/slick-theme.css";
// // // // // // // // import { Link, Element } from 'react-scroll';
// // // // // // // // import ItemModal from './ItemModal';
// // // // // // // // import { useStore } from '../context/StoreContext';
// // // // // // // // import axios from 'axios'; // Make sure axios is installed

// // // // // // // // function MenuCard({ item, onClick }) {
// // // // // // // //   return (
// // // // // // // //     <motion.div
// // // // // // // //       whileHover={{ scale: 1.05 }}
// // // // // // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // // // // // //       onClick={() => onClick(item)}
// // // // // // // //     >
// // // // // // // //       {item.name === 'Brazilian Fudge' && (
// // // // // // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // // // // // //           Showstopper
// // // // // // // //         </div>
// // // // // // // //       )}
// // // // // // // //       <div className="h-48 relative overflow-hidden">
// // // // // // // //         <img
// // // // // // // //           src={item.image || "/images/placeholder.jpg"}
// // // // // // // //           alt={item.name}
// // // // // // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // // // // // //         />
// // // // // // // //       </div>
// // // // // // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // // // // // //         <div className="flex justify-between items-center">
// // // // // // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // // // // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //     </motion.div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // function CategoryCarousel({ items, onClick }) {
// // // // // // // //   const settings = {
// // // // // // // //     dots: true,
// // // // // // // //     infinite: true,
// // // // // // // //     speed: 500,
// // // // // // // //     slidesToShow: 3,
// // // // // // // //     slidesToScroll: 1,
// // // // // // // //     autoplay: true,
// // // // // // // //     autoplaySpeed: 3000,
// // // // // // // //     responsive: [
// // // // // // // //       {
// // // // // // // //         breakpoint: 1024,
// // // // // // // //         settings: {
// // // // // // // //           slidesToShow: 2,
// // // // // // // //           slidesToScroll: 1
// // // // // // // //         }
// // // // // // // //       },
// // // // // // // //       {
// // // // // // // //         breakpoint: 640,
// // // // // // // //         settings: {
// // // // // // // //           slidesToShow: 1,
// // // // // // // //           slidesToScroll: 1
// // // // // // // //         }
// // // // // // // //       }
// // // // // // // //     ]
// // // // // // // //   };

// // // // // // // //   return (
// // // // // // // //     <Slider {...settings}>
// // // // // // // //       {items.map((item, index) => (
// // // // // // // //         <div key={index}>
// // // // // // // //           <MenuCard item={item} onClick={onClick} />
// // // // // // // //         </div>
// // // // // // // //       ))}
// // // // // // // //     </Slider>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // function TopLinks() {
// // // // // // // //   const links = [
// // // // // // // //     { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
// // // // // // // //     { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
// // // // // // // //     { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
// // // // // // // //   ];

// // // // // // // //   return (
// // // // // // // //     <div className="flex justify-center space-x-4 py-8">
// // // // // // // //       {links.map((link, index) => (
// // // // // // // //         <a
// // // // // // // //           key={index}
// // // // // // // //           href={link.url}
// // // // // // // //           target="_blank"
// // // // // // // //           rel="noopener noreferrer"
// // // // // // // //           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // //         >
// // // // // // // //           {link.text}
// // // // // // // //         </a>
// // // // // // // //       ))}
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // function Menu() {
// // // // // // // //   const { dispatch } = useStore();
// // // // // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // // // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // // // // // //   const [menuItems, setMenuItems] = useState([]); // Ensure it's an array initially
// // // // // // // //   const [loading, setLoading] = useState(true); // Loading state
// // // // // // // //   const [error, setError] = useState(null); // Error state

// // // // // // // //   useEffect(() => {
// // // // // // // //     // Fetch menu items from the backend using axios
// // // // // // // //     axios.get('/api/menuItems') // Replace with your backend API endpoint
// // // // // // // //       .then(response => {
// // // // // // // //         setMenuItems(response.data); // Ensure it's an array
// // // // // // // //         setLoading(false); // Set loading to false
// // // // // // // //       })
// // // // // // // //       .catch(err => {
// // // // // // // //         console.error('Error fetching menu items:', err);
// // // // // // // //         setError('Failed to load menu items');
// // // // // // // //         setLoading(false); // Set loading to false even if there's an error
// // // // // // // //       });
// // // // // // // //   }, []); // Empty dependency array to run only once on component mount

// // // // // // // //   const openPdfMenu = () => {
// // // // // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // // // // //   };

// // // // // // // //   const handleAddToCart = (item) => {
// // // // // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // // // // //     setSelectedItem(null); // Close the modal after adding to cart
// // // // // // // //   };

// // // // // // // //   const toggleCategory = (category) => {
// // // // // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // // // // //   };

// // // // // // // //   if (loading) {
// // // // // // // //     return <div>Loading menu...</div>; // Show loading state
// // // // // // // //   }

// // // // // // // //   if (error) {
// // // // // // // //     return <div>{error}</div>; // Show error state
// // // // // // // //   }

// // // // // // // //   return (
// // // // // // // //     <div className="w-full">
// // // // // // // //       <div className="py-8"
// // // // // // // //         style={{
// // // // // // // //           backgroundImage: 'url(../public/images/ourmenu.jpg)',
// // // // // // // //           backgroundSize: 'cover',
// // // // // // // //           backgroundPosition: 'center',
// // // // // // // //         }}
// // // // // // // //       >
// // // // // // // //         <motion.h1 
// // // // // // // //           initial={{ opacity: 0, y: -20 }}
// // // // // // // //           animate={{ opacity: 1, y: 0 }}
// // // // // // // //           className="text-4xl font-bold text-center text-white"
// // // // // // // //         >
// // // // // // // //           Our Menu
// // // // // // // //         </motion.h1>
// // // // // // // //       </div>
// // // // // // // //       <TopLinks />
// // // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // // // // //         <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // // // // // //           {menuItems.map((section, index) => (
// // // // // // // //             <Link
// // // // // // // //               key={index}
// // // // // // // //               to={section.category}
// // // // // // // //               smooth={true}
// // // // // // // //               duration={500}
// // // // // // // //               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // // //               style={{ minWidth: '150px' }}
// // // // // // // //             >
// // // // // // // //               {section.category}
// // // // // // // //             </Link>
// // // // // // // //           ))}
// // // // // // // //         </div>
// // // // // // // //         <div className="space-y-16">
// // // // // // // //           {menuItems.map((section, index) => (
// // // // // // // //             <Element name={section.category} key={section.category}>
// // // // // // // //               <motion.div
// // // // // // // //                 initial={{ opacity: 0, y: 20 }}
// // // // // // // //                 animate={{ opacity: 1, y: 0 }}
// // // // // // // //                 transition={{ delay: index * 0.1 }}
// // // // // // // //               >
// // // // // // // //                 <div className="flex justify-between items-center mb-8">
// // // // // // // //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // // // // //                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // // // // //                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // // // // //                   </button>
// // // // // // // //                 </div>
// // // // // // // //                 {expandedCategory === section.category ? (
// // // // // // // //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // // // // //                     {section.items.map((item, itemIndex) => (
// // // // // // // //                       <motion.div
// // // // // // // //                         key={item.name}
// // // // // // // //                         initial={{ opacity: 0 }}
// // // // // // // //                         animate={{ opacity: 1 }}
// // // // // // // //                         transition={{ delay: itemIndex * 0.1 }}
// // // // // // // //                       >
// // // // // // // //                         <MenuCard item={item} onClick={setSelectedItem} />
// // // // // // // //                       </motion.div>
// // // // // // // //                     ))}
// // // // // // // //                   </div>
// // // // // // // //                 ) : (
// // // // // // // //                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // // // // //                 )}
// // // // // // // //               </motion.div>
// // // // // // // //             </Element>
// // // // // // // //           ))}
// // // // // // // //         </div>
// // // // // // // //       </div>
// // // // // // // //       <button
// // // // // // // //         onClick={openPdfMenu}
// // // // // // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // // // // //       >
// // // // // // // //         <FaFilePdf className="text-2xl" />
// // // // // // // //         <span className="font-medium">Menu PDF</span>
// // // // // // // //       </button>
// // // // // // // //       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // // // // //     </div>
// // // // // // // //   );
// // // // // // // // }

// // // // // // // // export default Menu;


// // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // // // // import { motion } from 'framer-motion';
// // // // // // // import Slider from 'react-slick';
// // // // // // // import "slick-carousel/slick/slick.css";
// // // // // // // import "slick-carousel/slick/slick-theme.css";
// // // // // // // import { Link, Element } from 'react-scroll';
// // // // // // // import ItemModal from './ItemModal';
// // // // // // // import { useStore } from '../context/StoreContext';
// // // // // // // import axios from 'axios'; // Make sure axios is installed

// // // // // // // function MenuCard({ item, onClick }) {
// // // // // // //   return (
// // // // // // //     <motion.div
// // // // // // //       whileHover={{ scale: 1.05 }}
// // // // // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // // // // //       onClick={() => onClick(item)}
// // // // // // //     >
// // // // // // //       {item.name === 'Brazilian Fudge' && (
// // // // // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // // // // //           Showstopper
// // // // // // //         </div>
// // // // // // //       )}
// // // // // // //       <div className="h-48 relative overflow-hidden">
// // // // // // //         <img
// // // // // // //           src={item.image || "/images/placeholder.jpg"}
// // // // // // //           alt={item.name}
// // // // // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // // // // //         />
// // // // // // //       </div>
// // // // // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // // // // //         <div className="flex justify-between items-center">
// // // // // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // // // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </motion.div>
// // // // // // //   );
// // // // // // // }

// // // // // // // function CategoryCarousel({ items, onClick }) {
// // // // // // //   const settings = {
// // // // // // //     dots: true,
// // // // // // //     infinite: true,
// // // // // // //     speed: 500,
// // // // // // //     slidesToShow: 3,
// // // // // // //     slidesToScroll: 1,
// // // // // // //     autoplay: true,
// // // // // // //     autoplaySpeed: 3000,
// // // // // // //     responsive: [
// // // // // // //       {
// // // // // // //         breakpoint: 1024,
// // // // // // //         settings: {
// // // // // // //           slidesToShow: 2,
// // // // // // //           slidesToScroll: 1
// // // // // // //         }
// // // // // // //       },
// // // // // // //       {
// // // // // // //         breakpoint: 640,
// // // // // // //         settings: {
// // // // // // //           slidesToShow: 1,
// // // // // // //           slidesToScroll: 1
// // // // // // //         }
// // // // // // //       }
// // // // // // //     ]
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <Slider {...settings}>
// // // // // // //       {items.map((item, index) => (
// // // // // // //         <div key={index}>
// // // // // // //           <MenuCard item={item} onClick={onClick} />
// // // // // // //         </div>
// // // // // // //       ))}
// // // // // // //     </Slider>
// // // // // // //   );
// // // // // // // }

// // // // // // // function TopLinks() {
// // // // // // //   const links = [
// // // // // // //     { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
// // // // // // //     { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
// // // // // // //     { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
// // // // // // //   ];

// // // // // // //   return (
// // // // // // //     <div className="flex justify-center space-x-4 py-8">
// // // // // // //       {links.map((link, index) => (
// // // // // // //         <a
// // // // // // //           key={index}
// // // // // // //           href={link.url}
// // // // // // //           target="_blank"
// // // // // // //           rel="noopener noreferrer"
// // // // // // //           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // //         >
// // // // // // //           {link.text}
// // // // // // //         </a>
// // // // // // //       ))}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // function Menu() {
// // // // // // //   const { dispatch } = useStore();
// // // // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // // // // //   const [menuItems, setMenuItems] = useState([]); // Ensure it's an array initially
// // // // // // //   const [loading, setLoading] = useState(true); // Loading state
// // // // // // //   const [error, setError] = useState(null); // Error state

// // // // // // //   useEffect(() => {
// // // // // // //     // Fetch menu items from the backend using axios
// // // // // // //     axios.get('/api/menuItems') // Replace with your backend API endpoint
// // // // // // //       .then(response => {
// // // // // // //         console.log(response.data); // Log the response to inspect it
// // // // // // //         if (Array.isArray(response.data)) {
// // // // // // //           setMenuItems(response.data); // Ensure it's an array
// // // // // // //         } else {
// // // // // // //           setMenuItems([]); // If it's not an array, set it to an empty array
// // // // // // //         }
// // // // // // //         setLoading(false); // Set loading to false
// // // // // // //       })
// // // // // // //       .catch(err => {
// // // // // // //         console.error('Error fetching menu items:', err);
// // // // // // //         setError('Failed to load menu items');
// // // // // // //         setLoading(false); // Set loading to false even if there's an error
// // // // // // //       });
// // // // // // //   }, []); // Empty dependency array to run only once on component mount

// // // // // // //   const openPdfMenu = () => {
// // // // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // // // //   };

// // // // // // //   const handleAddToCart = (item) => {
// // // // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // // // //     setSelectedItem(null); // Close the modal after adding to cart
// // // // // // //   };

// // // // // // //   const toggleCategory = (category) => {
// // // // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // // // //   };

// // // // // // //   if (loading) {
// // // // // // //     return <div>Loading menu...</div>; // Show loading state
// // // // // // //   }

// // // // // // //   if (error) {
// // // // // // //     return <div>{error}</div>; // Show error state
// // // // // // //   }

// // // // // // //   return (
// // // // // // //     <div className="w-full">
// // // // // // //       <div className="py-8"
// // // // // // //         style={{
// // // // // // //           backgroundImage: 'url(../public/images/ourmenu.jpg)',
// // // // // // //           backgroundSize: 'cover',
// // // // // // //           backgroundPosition: 'center',
// // // // // // //         }}
// // // // // // //       >
// // // // // // //         <motion.h1 
// // // // // // //           initial={{ opacity: 0, y: -20 }}
// // // // // // //           animate={{ opacity: 1, y: 0 }}
// // // // // // //           className="text-4xl font-bold text-center text-white"
// // // // // // //         >
// // // // // // //           Our Menu
// // // // // // //         </motion.h1>
// // // // // // //       </div>
// // // // // // //       <TopLinks />
// // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // // // //         <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // // // // //           {menuItems.map((section, index) => (
// // // // // // //             <Link
// // // // // // //               key={index}
// // // // // // //               to={section.category}
// // // // // // //               smooth={true}
// // // // // // //               duration={500}
// // // // // // //               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // //               style={{ minWidth: '150px' }}
// // // // // // //             >
// // // // // // //               {section.category}
// // // // // // //             </Link>
// // // // // // //           ))}
// // // // // // //         </div>
// // // // // // //         <div className="space-y-16">
// // // // // // //           {menuItems.map((section, index) => (
// // // // // // //             <Element name={section.category} key={section.category}>
// // // // // // //               <motion.div
// // // // // // //                 initial={{ opacity: 0, y: 20 }}
// // // // // // //                 animate={{ opacity: 1, y: 0 }}
// // // // // // //                 transition={{ delay: index * 0.1 }}
// // // // // // //               >
// // // // // // //                 <div className="flex justify-between items-center mb-8">
// // // // // // //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // // // //                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // // // //                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // // // //                   </button>
// // // // // // //                 </div>
// // // // // // //                 {expandedCategory === section.category ? (
// // // // // // //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // // // //                     {section.items.map((item, itemIndex) => (
// // // // // // //                       <motion.div
// // // // // // //                         key={item.name}
// // // // // // //                         initial={{ opacity: 0 }}
// // // // // // //                         animate={{ opacity: 1 }}
// // // // // // //                         transition={{ delay: itemIndex * 0.1 }}
// // // // // // //                       >
// // // // // // //                         <MenuCard item={item} onClick={setSelectedItem} />
// // // // // // //                       </motion.div>
// // // // // // //                     ))}
// // // // // // //                   </div>
// // // // // // //                 ) : (
// // // // // // //                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // // // //                 )}
// // // // // // //               </motion.div>
// // // // // // //             </Element>
// // // // // // //           ))}
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //       <button
// // // // // // //         onClick={openPdfMenu}
// // // // // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // // // //       >
// // // // // // //         <FaFilePdf className="text-2xl" />
// // // // // // //         <span className="font-medium">Menu PDF</span>
// // // // // // //       </button>
// // // // // // //       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // export default Menu;






// // // // // // // import React, { useState, useEffect } from 'react';
// // // // // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // // // // import { motion } from 'framer-motion';
// // // // // // // import Slider from 'react-slick';
// // // // // // // import "slick-carousel/slick/slick.css";
// // // // // // // import "slick-carousel/slick/slick-theme.css";
// // // // // // // import { Link, Element } from 'react-scroll';
// // // // // // // import ItemModal from './ItemModal';
// // // // // // // import { useStore } from '../context/StoreContext';
// // // // // // // import axios from 'axios'; // Make sure axios is installed

// // // // // // // function MenuCard({ item, onClick }) {
// // // // // // //   return (
// // // // // // //     <motion.div
// // // // // // //       whileHover={{ scale: 1.05 }}
// // // // // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // // // // //       onClick={() => onClick(item)}
// // // // // // //     >
// // // // // // //       {item.name === 'Brazilian Fudge' && (
// // // // // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // // // // //           Showstopper
// // // // // // //         </div>
// // // // // // //       )}
// // // // // // //       <div className="h-48 relative overflow-hidden">
// // // // // // //         <img
// // // // // // //           src={item.image || "/images/placeholder.jpg"}
// // // // // // //           alt={item.name}
// // // // // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // // // // //         />
// // // // // // //       </div>
// // // // // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // // // // //         <div className="flex justify-between items-center">
// // // // // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // // // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //     </motion.div>
// // // // // // //   );
// // // // // // // }

// // // // // // // function CategoryCarousel({ items, onClick }) {
// // // // // // //   const settings = {
// // // // // // //     dots: true,
// // // // // // //     infinite: true,
// // // // // // //     speed: 500,
// // // // // // //     slidesToShow: 3,
// // // // // // //     slidesToScroll: 1,
// // // // // // //     autoplay: true,
// // // // // // //     autoplaySpeed: 3000,
// // // // // // //     responsive: [
// // // // // // //       {
// // // // // // //         breakpoint: 1024,
// // // // // // //         settings: {
// // // // // // //           slidesToShow: 2,
// // // // // // //           slidesToScroll: 1
// // // // // // //         }
// // // // // // //       },
// // // // // // //       {
// // // // // // //         breakpoint: 640,
// // // // // // //         settings: {
// // // // // // //           slidesToShow: 1,
// // // // // // //           slidesToScroll: 1
// // // // // // //         }
// // // // // // //       }
// // // // // // //     ]
// // // // // // //   };

// // // // // // //   return (
// // // // // // //     <Slider {...settings}>
// // // // // // //       {items.map((item, index) => (
// // // // // // //         <div key={index}>
// // // // // // //           <MenuCard item={item} onClick={onClick} />
// // // // // // //         </div>
// // // // // // //       ))}
// // // // // // //     </Slider>
// // // // // // //   );
// // // // // // // }

// // // // // // // function TopLinks() {
// // // // // // //   const links = [
// // // // // // //     { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
// // // // // // //     { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
// // // // // // //     { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
// // // // // // //   ];

// // // // // // //   return (
// // // // // // //     <div className="flex justify-center space-x-4 py-8">
// // // // // // //       {links.map((link, index) => (
// // // // // // //         <a
// // // // // // //           key={index}
// // // // // // //           href={link.url}
// // // // // // //           target="_blank"
// // // // // // //           rel="noopener noreferrer"
// // // // // // //           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // //         >
// // // // // // //           {link.text}
// // // // // // //         </a>
// // // // // // //       ))}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // function Menu() {
// // // // // // //   const { dispatch } = useStore();
// // // // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // // // // //   const [menuItems, setMenuItems] = useState([]); // Ensure it's an array initially
// // // // // // //   const [loading, setLoading] = useState(true); // Loading state
// // // // // // //   const [error, setError] = useState(null); // Error state

// // // // // // //   useEffect(() => {
// // // // // // //     // Fetch menu items from the backend using axios
// // // // // // //     axios.get('/api/menuItems') // Replace with your backend API endpoint
// // // // // // //       .then(response => {
// // // // // // //         console.log('Menu Items Response:', response.data); // Log the response to inspect it
// // // // // // //         if (Array.isArray(response.data)) {
// // // // // // //           setMenuItems(response.data); // Ensure it's an array
// // // // // // //         } else {
// // // // // // //           setError('Received data is not in expected format.');
// // // // // // //         }
// // // // // // //         setLoading(false); // Set loading to false
// // // // // // //       })
// // // // // // //       .catch(err => {
// // // // // // //         console.error('Error fetching menu items:', err);
// // // // // // //         setError('Failed to load menu items');
// // // // // // //         setLoading(false); // Set loading to false even if there's an error
// // // // // // //       });
// // // // // // //   }, []); // Empty dependency array to run only once on component mount

// // // // // // //   const openPdfMenu = () => {
// // // // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // // // //   };

// // // // // // //   const handleAddToCart = (item) => {
// // // // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // // // //     setSelectedItem(null); // Close the modal after adding to cart
// // // // // // //   };

// // // // // // //   const toggleCategory = (category) => {
// // // // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // // // //   };

// // // // // // //   if (loading) {
// // // // // // //     return <div>Loading menu...</div>; // Show loading state
// // // // // // //   }

// // // // // // //   if (error) {
// // // // // // //     return <div>{error}</div>; // Show error state
// // // // // // //   }

// // // // // // //   return (
// // // // // // //     <div className="w-full">
// // // // // // //       <div className="py-8"
// // // // // // //         style={{
// // // // // // //           backgroundImage: 'url(../public/images/ourmenu.jpg)',
// // // // // // //           backgroundSize: 'cover',
// // // // // // //           backgroundPosition: 'center',
// // // // // // //         }}
// // // // // // //       >
// // // // // // //         <motion.h1 
// // // // // // //           initial={{ opacity: 0, y: -20 }}
// // // // // // //           animate={{ opacity: 1, y: 0 }}
// // // // // // //           className="text-4xl font-bold text-center text-white"
// // // // // // //         >
// // // // // // //           Our Menu
// // // // // // //         </motion.h1>
// // // // // // //       </div>
// // // // // // //       <TopLinks />
// // // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // // // //         <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // // // // //           {menuItems.map((section, index) => (
// // // // // // //             <Link
// // // // // // //               key={index}
// // // // // // //               to={section.category}
// // // // // // //               smooth={true}
// // // // // // //               duration={500}
// // // // // // //               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // // //               style={{ minWidth: '150px' }}
// // // // // // //             >
// // // // // // //               {section.category}
// // // // // // //             </Link>
// // // // // // //           ))}
// // // // // // //         </div>
// // // // // // //         <div className="space-y-16">
// // // // // // //           {menuItems.map((section, index) => (
// // // // // // //             <Element name={section.category} key={section.category}>
// // // // // // //               <motion.div
// // // // // // //                 initial={{ opacity: 0, y: 20 }}
// // // // // // //                 animate={{ opacity: 1, y: 0 }}
// // // // // // //                 transition={{ delay: index * 0.1 }}
// // // // // // //               >
// // // // // // //                 <div className="flex justify-between items-center mb-8">
// // // // // // //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // // // //                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // // // //                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // // // //                   </button>
// // // // // // //                 </div>
// // // // // // //                 {expandedCategory === section.category ? (
// // // // // // //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // // // //                     {section.items.map((item, itemIndex) => (
// // // // // // //                       <motion.div
// // // // // // //                         key={item.name}
// // // // // // //                         initial={{ opacity: 0 }}
// // // // // // //                         animate={{ opacity: 1 }}
// // // // // // //                         transition={{ delay: itemIndex * 0.1 }}
// // // // // // //                       >
// // // // // // //                         <MenuCard item={item} onClick={setSelectedItem} />
// // // // // // //                       </motion.div>
// // // // // // //                     ))}
// // // // // // //                   </div>
// // // // // // //                 ) : (
// // // // // // //                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // // // //                 )}
// // // // // // //               </motion.div>
// // // // // // //             </Element>
// // // // // // //           ))}
// // // // // // //         </div>
// // // // // // //       </div>
// // // // // // //       <button
// // // // // // //         onClick={openPdfMenu}
// // // // // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // // // //       >
// // // // // // //         <FaFilePdf className="text-2xl" />
// // // // // // //         <span className="font-medium">Menu PDF</span>
// // // // // // //       </button>
// // // // // // //       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // // // //     </div>
// // // // // // //   );
// // // // // // // }

// // // // // // // export default Menu;







// // // // // // import React, { useState, useEffect } from 'react';
// // // // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // // // import { motion } from 'framer-motion';
// // // // // // import Slider from 'react-slick';
// // // // // // import "slick-carousel/slick/slick.css";
// // // // // // import "slick-carousel/slick/slick-theme.css";
// // // // // // import { Link, Element } from 'react-scroll';
// // // // // // import ItemModal from './ItemModal';
// // // // // // import { useStore } from '../context/StoreContext';
// // // // // // import axios from 'axios'; // Make sure axios is installed

// // // // // // function MenuCard({ item, onClick }) {
// // // // // //   return (
// // // // // //     <motion.div
// // // // // //       whileHover={{ scale: 1.05 }}
// // // // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // // // //       onClick={() => onClick(item)}
// // // // // //     >
// // // // // //       {item.name === 'Brazilian Fudge' && (
// // // // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // // // //           Showstopper
// // // // // //         </div>
// // // // // //       )}
// // // // // //       <div className="h-48 relative overflow-hidden">
// // // // // //         <img
// // // // // //           src={item.image || "/images/placeholder.jpg"}
// // // // // //           alt={item.name}
// // // // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // // // //         />
// // // // // //       </div>
// // // // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // // // //         <div className="flex justify-between items-center">
// // // // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // // // //         </div>
// // // // // //       </div>
// // // // // //     </motion.div>
// // // // // //   );
// // // // // // }

// // // // // // function CategoryCarousel({ items, onClick }) {
// // // // // //   const settings = {
// // // // // //     dots: true,
// // // // // //     infinite: true,
// // // // // //     speed: 500,
// // // // // //     slidesToShow: 3,
// // // // // //     slidesToScroll: 1,
// // // // // //     autoplay: true,
// // // // // //     autoplaySpeed: 3000,
// // // // // //     responsive: [
// // // // // //       {
// // // // // //         breakpoint: 1024,
// // // // // //         settings: {
// // // // // //           slidesToShow: 2,
// // // // // //           slidesToScroll: 1
// // // // // //         }
// // // // // //       },
// // // // // //       {
// // // // // //         breakpoint: 640,
// // // // // //         settings: {
// // // // // //           slidesToShow: 1,
// // // // // //           slidesToScroll: 1
// // // // // //         }
// // // // // //       }
// // // // // //     ]
// // // // // //   };

// // // // // //   return (
// // // // // //     <Slider {...settings}>
// // // // // //       {items.map((item, index) => (
// // // // // //         <div key={index}>
// // // // // //           <MenuCard item={item} onClick={onClick} />
// // // // // //         </div>
// // // // // //       ))}
// // // // // //     </Slider>
// // // // // //   );
// // // // // // }

// // // // // // function TopLinks({ categories }) {
// // // // // //   return (
// // // // // //     <div className="flex justify-center space-x-4 py-8">
// // // // // //       {categories.map((category, index) => (
// // // // // //         <Link
// // // // // //           key={index}
// // // // // //           to={category}
// // // // // //           smooth={true}
// // // // // //           duration={500}
// // // // // //           className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // // //           style={{ minWidth: '150px' }}
// // // // // //         >
// // // // // //           {category}
// // // // // //         </Link>
// // // // // //       ))}
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // function Menu() {
// // // // // //   const { dispatch } = useStore();
// // // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // // // //   const [menuItems, setMenuItems] = useState([]); // Initialize as an array
// // // // // //   const [categories, setCategories] = useState([]); // Track categories for navigation
// // // // // //   const [loading, setLoading] = useState(true); // Loading state
// // // // // //   const [error, setError] = useState(null); // Error state

// // // // // //   useEffect(() => {
// // // // // //     // Fetch menu items from the backend using axios
// // // // // //     axios.get('/api/menuItems') // Replace with your backend API endpoint
// // // // // //       .then(response => {
// // // // // //         console.log('Menu Items Response:', response.data); // Log to check data structure

// // // // // //         // Ensure the response is an array
// // // // // //         const data = Array.isArray(response.data) ? response.data : [response.data];
        
// // // // // //         // Organize data into categories and items
// // // // // //         const categoryList = [];
// // // // // //         const formattedMenuItems = data.map((categoryData) => {
// // // // // //           const items = categoryData.items || [];
// // // // // //           categoryList.push(categoryData.category); // Push categories to list
// // // // // //           return { category: categoryData.category, items };
// // // // // //         });

// // // // // //         setMenuItems(formattedMenuItems); // Set formatted data
// // // // // //         setCategories(categoryList); // Set categories
// // // // // //         setLoading(false);
// // // // // //       })
// // // // // //       .catch(err => {
// // // // // //         console.error('Error fetching menu items:', err);
// // // // // //         setError('Failed to load menu items');
// // // // // //         setLoading(false);
// // // // // //       });
// // // // // //   }, []);

// // // // // //   const openPdfMenu = () => {
// // // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // // //   };

// // // // // //   const handleAddToCart = (item) => {
// // // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // // //     setSelectedItem(null); // Close the modal after adding to cart
// // // // // //   };

// // // // // //   const toggleCategory = (category) => {
// // // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // // //   };

// // // // // //   if (loading) {
// // // // // //     return <div>Loading menu...</div>;
// // // // // //   }

// // // // // //   if (error) {
// // // // // //     return <div>{error}</div>;
// // // // // //   }

// // // // // //   return (
// // // // // //     <div className="w-full">
// // // // // //       <div className="py-8"
// // // // // //         style={{
// // // // // //           backgroundImage: 'url(../public/images/ourmenu.jpg)',
// // // // // //           backgroundSize: 'cover',
// // // // // //           backgroundPosition: 'center',
// // // // // //         }}
// // // // // //       >
// // // // // //         <motion.h1 
// // // // // //           initial={{ opacity: 0, y: -20 }}
// // // // // //           animate={{ opacity: 1, y: 0 }}
// // // // // //           className="text-4xl font-bold text-center text-white"
// // // // // //         >
// // // // // //           Our Menu
// // // // // //         </motion.h1>
// // // // // //       </div>
// // // // // //       <TopLinks categories={categories} />
// // // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // // //         <div className="space-y-16">
// // // // // //           {menuItems.map((section, index) => (
// // // // // //             <Element name={section.category} key={section.category}>
// // // // // //               <motion.div
// // // // // //                 initial={{ opacity: 0, y: 20 }}
// // // // // //                 animate={{ opacity: 1, y: 0 }}
// // // // // //                 transition={{ delay: index * 0.1 }}
// // // // // //               >
// // // // // //                 <div className="flex justify-between items-center mb-8">
// // // // // //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // // //                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // // //                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // // //                   </button>
// // // // // //                 </div>
// // // // // //                 {expandedCategory === section.category ? (
// // // // // //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // // //                     {section.items.map((item, itemIndex) => (
// // // // // //                       <motion.div
// // // // // //                         key={item.name}
// // // // // //                         initial={{ opacity: 0 }}
// // // // // //                         animate={{ opacity: 1 }}
// // // // // //                         transition={{ delay: itemIndex * 0.1 }}
// // // // // //                       >
// // // // // //                         <MenuCard item={item} onClick={setSelectedItem} />
// // // // // //                       </motion.div>
// // // // // //                     ))}
// // // // // //                   </div>
// // // // // //                 ) : (
// // // // // //                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // // //                 )}
// // // // // //               </motion.div>
// // // // // //             </Element>
// // // // // //           ))}
// // // // // //         </div>
// // // // // //       </div>
// // // // // //       <button
// // // // // //         onClick={openPdfMenu}
// // // // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // // //       >
// // // // // //         <FaFilePdf className="text-2xl" />
// // // // // //         <span className="font-medium">Menu PDF</span>
// // // // // //       </button>
// // // // // //       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // // //     </div>
// // // // // //   );
// // // // // // }

// // // // // // export default Menu;







// // // // // import React, { useState, useEffect } from 'react';
// // // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // // import { motion } from 'framer-motion';
// // // // // import Slider from 'react-slick';
// // // // // import "slick-carousel/slick/slick.css";
// // // // // import "slick-carousel/slick/slick-theme.css";
// // // // // import { Link, Element } from 'react-scroll';
// // // // // import ItemModal from './ItemModal';
// // // // // import { useStore } from '../context/StoreContext';
// // // // // import axios from 'axios'; // Make sure axios is installed

// // // // // // MenuCard Component
// // // // // function MenuCard({ item, onClick }) {
// // // // //   return (
// // // // //     <motion.div
// // // // //       whileHover={{ scale: 1.05 }}
// // // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // // //       onClick={() => onClick(item)}
// // // // //     >
// // // // //       {item.name === 'Brazilian Fudge' && (
// // // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // // //           Showstopper
// // // // //         </div>
// // // // //       )}
// // // // //       <div className="h-48 relative overflow-hidden">
// // // // //         <img
// // // // //           src={item.image || "/images/placeholder.jpg"}
// // // // //           alt={item.name}
// // // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // // //         />
// // // // //       </div>
// // // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // // //         <div className="flex justify-between items-center">
// // // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // // //         </div>
// // // // //       </div>
// // // // //     </motion.div>
// // // // //   );
// // // // // }

// // // // // // Category Carousel (Infinite Scroll)
// // // // // function CategoryCarousel({ items, onClick }) {
// // // // //   const settings = {
// // // // //     dots: true,
// // // // //     infinite: true,
// // // // //     speed: 500,
// // // // //     slidesToShow: 3,
// // // // //     slidesToScroll: 1,
// // // // //     autoplay: true,
// // // // //     autoplaySpeed: 3000,
// // // // //     responsive: [
// // // // //       {
// // // // //         breakpoint: 1024,
// // // // //         settings: {
// // // // //           slidesToShow: 2,
// // // // //           slidesToScroll: 1
// // // // //         }
// // // // //       },
// // // // //       {
// // // // //         breakpoint: 640,
// // // // //         settings: {
// // // // //           slidesToShow: 1,
// // // // //           slidesToScroll: 1
// // // // //         }
// // // // //       }
// // // // //     ]
// // // // //   };

// // // // //   return (
// // // // //     <Slider {...settings}>
// // // // //       {items.map((item, index) => (
// // // // //         <div key={index}>
// // // // //           <MenuCard item={item} onClick={onClick} />
// // // // //         </div>
// // // // //       ))}
// // // // //     </Slider>
// // // // //   );
// // // // // }

// // // // // // Top Links for Categories
// // // // // function TopLinks({ categories }) {
// // // // //   return (
// // // // //     <div className="flex justify-center space-x-4 py-8">
// // // // //       {categories.map((category, index) => (
// // // // //         <Link
// // // // //           key={index}
// // // // //           to={category}
// // // // //           smooth={true}
// // // // //           duration={500}
// // // // //           className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // // //           style={{ minWidth: '150px' }}
// // // // //         >
// // // // //           {category}
// // // // //         </Link>
// // // // //       ))}
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // // Main Menu Component
// // // // // function Menu() {
// // // // //   const { dispatch } = useStore();
// // // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // // //   const [menuItems, setMenuItems] = useState([]);
// // // // //   const [categories, setCategories] = useState([]);
// // // // //   const [loading, setLoading] = useState(true);
// // // // //   const [error, setError] = useState(null);

// // // // //   useEffect(() => {
// // // // //     // Fetch menu items from backend using axios
// // // // //     axios.get('/api/menuItems') // Replace with actual endpoint
// // // // //       .then(response => {
// // // // //         console.log('Fetched menu items:', response.data);

// // // // //         // Check if data is an array and format accordingly
// // // // //         const data = Array.isArray(response.data) ? response.data : [response.data];
        
// // // // //         const categoryList = [];
// // // // //         const formattedMenuItems = data.map((categoryData) => {
// // // // //           const items = categoryData.items || [];
// // // // //           categoryList.push(categoryData.category);
// // // // //           return { category: categoryData.category, items };
// // // // //         });

// // // // //         setMenuItems(formattedMenuItems);
// // // // //         setCategories(categoryList);
// // // // //         setLoading(false);
// // // // //       })
// // // // //       .catch(err => {
// // // // //         console.error('Error fetching menu items:', err);
// // // // //         setError('Failed to load menu items');
// // // // //         setLoading(false);
// // // // //       });
// // // // //   }, []);

// // // // //   // Open the PDF menu
// // // // //   const openPdfMenu = () => {
// // // // //     window.open('/MENUCARD.pdf', '_blank');
// // // // //   };

// // // // //   // Handle adding item to cart
// // // // //   const handleAddToCart = (item) => {
// // // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // // //     setSelectedItem(null);
// // // // //   };

// // // // //   // Toggle category expansion
// // // // //   const toggleCategory = (category) => {
// // // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // // //   };

// // // // //   // Show loading or error state
// // // // //   if (loading) {
// // // // //     return <div>Loading menu...</div>;
// // // // //   }

// // // // //   if (error) {
// // // // //     return <div>{error}</div>;
// // // // //   }

// // // // //   return (
// // // // //     <div className="w-full">
// // // // //       <div className="py-8"
// // // // //         style={{
// // // // //           backgroundImage: 'url(../public/images/ourmenu.jpg)',
// // // // //           backgroundSize: 'cover',
// // // // //           backgroundPosition: 'center',
// // // // //         }}
// // // // //       >
// // // // //         <motion.h1 
// // // // //           initial={{ opacity: 0, y: -20 }}
// // // // //           animate={{ opacity: 1, y: 0 }}
// // // // //           className="text-4xl font-bold text-center text-white"
// // // // //         >
// // // // //           Our Menu
// // // // //         </motion.h1>
// // // // //       </div>
// // // // //       <TopLinks categories={categories} />
// // // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // // //         <div className="space-y-16">
// // // // //           {menuItems.map((section, index) => (
// // // // //             <Element name={section.category} key={section.category}>
// // // // //               <motion.div
// // // // //                 initial={{ opacity: 0, y: 20 }}
// // // // //                 animate={{ opacity: 1, y: 0 }}
// // // // //                 transition={{ delay: index * 0.1 }}
// // // // //               >
// // // // //                 <div className="flex justify-between items-center mb-8">
// // // // //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // // //                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // // //                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // // //                   </button>
// // // // //                 </div>
// // // // //                 {expandedCategory === section.category ? (
// // // // //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // // //                     {section.items.map((item, itemIndex) => (
// // // // //                       <motion.div
// // // // //                         key={item.name}
// // // // //                         initial={{ opacity: 0 }}
// // // // //                         animate={{ opacity: 1 }}
// // // // //                         transition={{ delay: itemIndex * 0.1 }}
// // // // //                       >
// // // // //                         <MenuCard item={item} onClick={setSelectedItem} />
// // // // //                       </motion.div>
// // // // //                     ))}
// // // // //                   </div>
// // // // //                 ) : (
// // // // //                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // // //                 )}
// // // // //               </motion.div>
// // // // //             </Element>
// // // // //           ))}
// // // // //         </div>
// // // // //       </div>
// // // // //       <button
// // // // //         onClick={openPdfMenu}
// // // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // // //       >
// // // // //         <FaFilePdf className="text-2xl" />
// // // // //         <span className="font-medium">Menu PDF</span>
// // // // //       </button>
// // // // //       {selectedItem && <ItemModal item={selectedItem} onClose={() => setSelectedItem(null)} onAddToCart={handleAddToCart} />}
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default Menu;






// // // // import React, { useState, useEffect } from 'react';
// // // // import axios from 'axios';
// // // // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // // // import { motion } from 'framer-motion';
// // // // import Slider from 'react-slick';
// // // // import "slick-carousel/slick/slick.css";
// // // // import "slick-carousel/slick/slick-theme.css";
// // // // import { Link, Element } from 'react-scroll';
// // // // import ItemModal from './ItemModal';
// // // // import { useStore } from '../context/StoreContext';

// // // // // Keeping the MenuCard component unchanged as it works well
// // // // function MenuCard({ item, onClick }) {
// // // //   return (
// // // //     <motion.div
// // // //       whileHover={{ scale: 1.05 }}
// // // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // // //       onClick={() => onClick(item)}
// // // //     >
// // // //       {item.name === 'Brazilian Fudge' && (
// // // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // // //           Showstopper
// // // //         </div>
// // // //       )}
// // // //       <div className="h-48 relative overflow-hidden">
// // // //         <img
// // // //           src={item.image || "/images/placeholder.jpg"}
// // // //           alt={item.name}
// // // //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// // // //         />
// // // //       </div>
// // // //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// // // //         <div className="flex justify-between items-center">
// // // //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// // // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // // //         </div>
// // // //       </div>
// // // //     </motion.div>
// // // //   );
// // // // }

// // // // // CategoryCarousel component remains the same
// // // // function CategoryCarousel({ items, onClick }) {
// // // //   const settings = {
// // // //     dots: true,
// // // //     infinite: true,
// // // //     speed: 500,
// // // //     slidesToShow: 3,
// // // //     slidesToScroll: 1,
// // // //     autoplay: true,
// // // //     autoplaySpeed: 3000,
// // // //     responsive: [
// // // //       {
// // // //         breakpoint: 1024,
// // // //         settings: {
// // // //           slidesToShow: 2,
// // // //           slidesToScroll: 1
// // // //         }
// // // //       },
// // // //       {
// // // //         breakpoint: 640,
// // // //         settings: {
// // // //           slidesToShow: 1,
// // // //           slidesToScroll: 1
// // // //         }
// // // //       }
// // // //     ]
// // // //   };

// // // //   return (
// // // //     <Slider {...settings}>
// // // //       {items.map((item, index) => (
// // // //         <div key={index}>
// // // //           <MenuCard item={item} onClick={onClick} />
// // // //         </div>
// // // //       ))}
// // // //     </Slider>
// // // //   );
// // // // }

// // // // // TopLinks component remains unchanged
// // // // function TopLinks() {
// // // //   const links = [
// // // //     { url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
// // // //     { url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
// // // //     { url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
// // // //   ];

// // // //   return (
// // // //     <div className="flex justify-center space-x-4 py-8">
// // // //       {links.map((link, index) => (
// // // //         <a
// // // //           key={index}
// // // //           href={link.url}
// // // //           target="_blank"
// // // //           rel="noopener noreferrer"
// // // //           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // //         >
// // // //           {link.text}
// // // //         </a>
// // // //       ))}
// // // //     </div>
// // // //   );
// // // // }

// // // // function Menu() {
// // // //   const { dispatch } = useStore();
// // // //   const [selectedItem, setSelectedItem] = useState(null);
// // // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // // //   const [menuItems, setMenuItems] = useState([]);
// // // //   const [loading, setLoading] = useState(true);
// // // //   const [error, setError] = useState(null);

// // // //   useEffect(() => {
// // // //     const fetchMenuItems = async () => {
// // // //       try {
// // // //         setLoading(true);
// // // //         const response = await axios.get('http://localhost:4000/api/food/list');
        
// // // //         if (response.data.success) {
// // // //           let processedData = response.data.data;
          
// // // //           // Handle if the data is an object instead of an array
// // // //           if (!Array.isArray(processedData)) {
// // // //             // Convert object to array if necessary
// // // //             processedData = Object.keys(processedData).map(category => {
// // // //               let categoryData = processedData[category];
              
// // // //               // Ensure items is always an array
// // // //               if (!Array.isArray(categoryData.items)) {
// // // //                 categoryData.items = Object.values(categoryData.items || {});
// // // //               }
              
// // // //               return {
// // // //                 category: category,
// // // //                 items: categoryData.items.map(item => ({
// // // //                   ...item,
// // // //                   price: Number(item.price) || 0,
// // // //                   oldPrice: Number(item.oldPrice) || 0
// // // //                 }))
// // // //               };
// // // //             });
// // // //           }

// // // //           // Ensure each category has the correct structure
// // // //           const formattedData = processedData.map(section => ({
// // // //             category: section.category,
// // // //             items: Array.isArray(section.items) ? section.items : []
// // // //           }));

// // // //           setMenuItems(formattedData);
// // // //         } else {
// // // //           setError('Failed to fetch menu items');
// // // //         }
// // // //       } catch (error) {
// // // //         console.error('Error fetching menu items:', error);
// // // //         setError('Error loading menu items');
// // // //       } finally {
// // // //         setLoading(false);
// // // //       }
// // // //     };

// // // //     fetchMenuItems();
// // // //   }, []);

// // // //   const openPdfMenu = () => {
// // // //     window.open('/MENUCARD.pdf', '_blank');
// // // //   };

// // // //   const handleAddToCart = (item) => {
// // // //     dispatch({ type: 'ADD_TO_CART', payload: item });
// // // //     setSelectedItem(null);
// // // //   };

// // // //   const toggleCategory = (category) => {
// // // //     setExpandedCategory(expandedCategory === category ? null : category);
// // // //   };

// // // //   if (loading) {
// // // //     return <div className="w-full h-screen flex items-center justify-center">Loading menu...</div>;
// // // //   }

// // // //   if (error) {
// // // //     return <div className="w-full h-screen flex items-center justify-center text-red-500">{error}</div>;
// // // //   }

// // // //   return (
// // // //     <div className="w-full">
// // // //       <div 
// // // //         className="py-8"
// // // //         style={{
// // // //           backgroundImage: 'url(/images/ourmenu.jpg)',
// // // //           backgroundSize: 'cover',
// // // //           backgroundPosition: 'center',
// // // //         }}
// // // //       >
// // // //         <motion.h1 
// // // //           initial={{ opacity: 0, y: -20 }}
// // // //           animate={{ opacity: 1, y: 0 }}
// // // //           className="text-4xl font-bold text-center text-white"
// // // //         >
// // // //           Our Menu
// // // //         </motion.h1>
// // // //       </div>
      
// // // //       <TopLinks />
      
// // // //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// // // //         <div className="flex flex-wrap justify-center mb-8 space-x-4">
// // // //           {menuItems.map((section, index) => (
// // // //             <Link
// // // //               key={index}
// // // //               to={section.category}
// // // //               smooth={true}
// // // //               duration={500}
// // // //               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// // // //               style={{ minWidth: '150px' }}
// // // //             >
// // // //               {section.category}
// // // //             </Link>
// // // //           ))}
// // // //         </div>

// // // //         <div className="space-y-16">
// // // //           {menuItems.map((section, index) => (
// // // //             <Element name={section.category} key={section.category}>
// // // //               <motion.div
// // // //                 initial={{ opacity: 0, y: 20 }}
// // // //                 animate={{ opacity: 1, y: 0 }}
// // // //                 transition={{ delay: index * 0.1 }}
// // // //               >
// // // //                 <div className="flex justify-between items-center mb-8">
// // // //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// // // //                   <button onClick={() => toggleCategory(section.category)} className="text-primary">
// // // //                     {expandedCategory === section.category ? <FaChevronUp /> : <FaChevronDown />}
// // // //                   </button>
// // // //                 </div>

// // // //                 {section.items && section.items.length > 0 ? (
// // // //                   expandedCategory === section.category ? (
// // // //                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// // // //                       {section.items.map((item, itemIndex) => (
// // // //                         <motion.div
// // // //                           key={itemIndex}
// // // //                           initial={{ opacity: 0 }}
// // // //                           animate={{ opacity: 1 }}
// // // //                           transition={{ delay: itemIndex * 0.1 }}
// // // //                         >
// // // //                           <MenuCard item={item} onClick={setSelectedItem} />
// // // //                         </motion.div>
// // // //                       ))}
// // // //                     </div>
// // // //                   ) : (
// // // //                     <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// // // //                   )
// // // //                 ) : (
// // // //                   <p className="text-gray-500 text-center">No items available in this category</p>
// // // //                 )}
// // // //               </motion.div>
// // // //             </Element>
// // // //           ))}
// // // //         </div>
// // // //       </div>

// // // //       <button
// // // //         onClick={openPdfMenu}
// // // //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// // // //       >
// // // //         <FaFilePdf className="text-2xl" />
// // // //         <span className="font-medium">Menu PDF</span>
// // // //       </button>

// // // //       {selectedItem && (
// // // //         <ItemModal 
// // // //           item={selectedItem} 
// // // //           onClose={() => setSelectedItem(null)} 
// // // //           onAddToCart={handleAddToCart} 
// // // //         />
// // // //       )}
// // // //     </div>
// // // //   );
// // // // }

// // // // export default Menu;




// // // import React, { useState, useEffect } from 'react';
// // // import axios from 'axios';
// // // import { FaFilePdf, FaChevronDown, FaChevronUp, FaShoppingCart } from 'react-icons/fa';
// // // import { motion, AnimatePresence } from 'framer-motion';
// // // import Slider from 'react-slick';
// // // import "slick-carousel/slick/slick.css";
// // // import "slick-carousel/slick/slick-theme.css";
// // // import { Link as ScrollLink, Element } from 'react-scroll';

// // // // MenuCard Component
// // // const MenuCard = ({ item, onClick }) => {
// // //   if (!item) return null;
  
// // //   return (
// // //     <motion.div
// // //       whileHover={{ scale: 1.05 }}
// // //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// // //       onClick={() => onClick(item)}
// // //     >
// // //       {item.featured && (
// // //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// // //           Featured
// // //         </div>
// // //       )}
// // //       <div className="h-48 relative overflow-hidden">
// // //         <img
// // //           src={item.image || "/images/placeholder.jpg"}
// // //           alt={item.name}
// // //           className="w-full h-full object-cover transform group-hover:scale-105 transition-all duration-300"
// // //         />
// // //       </div>
// // //       <div className="p-4 transition-colors duration-300 group-hover:bg-gray-50">
// // //         <div className="flex justify-between items-center mb-2">
// // //           <h3 className="text-lg font-bold text-gray-800">{item.name}</h3>
// // //           <span className="text-primary font-semibold">₹{item.price}</span>
// // //         </div>
// // //         {item.description && (
// // //           <p className="text-sm text-gray-600 line-clamp-2">{item.description}</p>
// // //         )}
// // //       </div>
// // //     </motion.div>
// // //   );
// // // };

// // // // CategoryCarousel Component
// // // const CategoryCarousel = ({ items, onClick }) => {
// // //   const settings = {
// // //     dots: true,
// // //     infinite: items.length > 3,
// // //     speed: 500,
// // //     slidesToShow: 3,
// // //     slidesToScroll: 1,
// // //     autoplay: true,
// // //     autoplaySpeed: 3000,
// // //     pauseOnHover: true,
// // //     responsive: [
// // //       {
// // //         breakpoint: 1024,
// // //         settings: {
// // //           slidesToShow: 2,
// // //           slidesToScroll: 1
// // //         }
// // //       },
// // //       {
// // //         breakpoint: 640,
// // //         settings: {
// // //           slidesToShow: 1,
// // //           slidesToScroll: 1
// // //         }
// // //       }
// // //     ]
// // //   };

// // //   return (
// // //     <div className="relative">
// // //       <Slider {...settings}>
// // //         {items.map((item) => (
// // //           <div key={item.id} className="px-2">
// // //             <MenuCard item={item} onClick={onClick} />
// // //           </div>
// // //         ))}
// // //       </Slider>
// // //     </div>
// // //   );
// // // };

// // // // ItemModal Component
// // // const ItemModal = ({ item, onClose, onAddToCart }) => {
// // //   const [quantity, setQuantity] = useState(1);

// // //   return (
// // //     <AnimatePresence>
// // //       <motion.div
// // //         initial={{ opacity: 0 }}
// // //         animate={{ opacity: 1 }}
// // //         exit={{ opacity: 0 }}
// // //         className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4"
// // //         onClick={onClose}
// // //       >
// // //         <motion.div
// // //           initial={{ scale: 0.9, opacity: 0 }}
// // //           animate={{ scale: 1, opacity: 1 }}
// // //           exit={{ scale: 0.9, opacity: 0 }}
// // //           className="bg-white rounded-xl p-6 max-w-lg w-full"
// // //           onClick={e => e.stopPropagation()}
// // //         >
// // //           <div className="relative h-64 mb-4">
// // //             <img
// // //               src={item.image || "/images/placeholder.jpg"}
// // //               alt={item.name}
// // //               className="w-full h-full object-cover rounded-lg"
// // //             />
// // //           </div>
          
// // //           <h2 className="text-2xl font-bold text-gray-800 mb-2">{item.name}</h2>
// // //           <p className="text-gray-600 mb-4">{item.description}</p>
          
// // //           <div className="flex items-center justify-between mb-6">
// // //             <div className="text-xl font-bold text-primary">₹{item.price}</div>
// // //             <div className="flex items-center space-x-4">
// // //               <button
// // //                 className="text-primary"
// // //                 onClick={() => setQuantity(Math.max(1, quantity - 1))}
// // //               >
// // //                 -
// // //               </button>
// // //               <span className="font-medium">{quantity}</span>
// // //               <button
// // //                 className="text-primary"
// // //                 onClick={() => setQuantity(quantity + 1)}
// // //               >
// // //                 +
// // //               </button>
// // //             </div>
// // //           </div>
          
// // //           <div className="flex space-x-4">
// // //             <button
// // //               className="flex-1 bg-gray-200 text-gray-800 py-2 rounded-lg hover:bg-gray-300 transition-colors"
// // //               onClick={onClose}
// // //             >
// // //               Cancel
// // //             </button>
// // //             <button
// // //               className="flex-1 bg-primary text-white py-2 rounded-lg hover:bg-primary-dark transition-colors flex items-center justify-center space-x-2"
// // //               onClick={() => onAddToCart({ ...item, quantity })}
// // //             >
// // //               <FaShoppingCart />
// // //               <span>Add to Cart</span>
// // //             </button>
// // //           </div>
// // //         </motion.div>
// // //       </motion.div>
// // //     </AnimatePresence>
// // //   );
// // // };

// // // // Main Menu Component
// // // const Menu = () => {
// // //   const [selectedItem, setSelectedItem] = useState(null);
// // //   const [expandedCategory, setExpandedCategory] = useState(null);
// // //   const [menuItems, setMenuItems] = useState([]);
// // //   const [error, setError] = useState(null);
// // //   const [loading, setLoading] = useState(true);
// // //   const [cart, setCart] = useState([]);

// // //   useEffect(() => {
// // //     const fetchMenuItems = async () => {
// // //       try {
// // //         setLoading(true);
// // //         setError(null);
// // //         const response = await axios.get('http://localhost:4000/api/food/list');
        
// // //         if (!response.data) {
// // //           throw new Error('No data received from the API');
// // //         }

// // //         let formattedData = [];
// // //         const apiData = response.data.data || [];

// // //         if (Array.isArray(apiData)) {
// // //           formattedData = apiData;
// // //         } else if (typeof apiData === 'object') {
// // //           formattedData = Object.entries(apiData).map(([category, data], index) => ({
// // //             id: `category-${index}`,
// // //             category,
// // //             items: Array.isArray(data.items) ? data.items : [data]
// // //           }));
// // //         }

// // //         formattedData = formattedData
// // //           .filter(category => category && category.items?.length > 0)
// // //           .map((category, categoryIndex) => ({
// // //             ...category,
// // //             id: category.id || `category-${categoryIndex}`,
// // //             items: category.items.map((item, itemIndex) => ({
// // //               id: item.id || `${category.id}-item-${itemIndex}`,
// // //               name: item.name || 'Unnamed Item',
// // //               price: Number(item.price) || 0,
// // //               description: item.description || '',
// // //               image: item.image || '/images/placeholder.jpg'
// // //             }))
// // //           }));

// // //         setMenuItems(formattedData);
// // //       } catch (error) {
// // //         console.error('Error fetching menu items:', error);
// // //         setError('Failed to load menu items. Please try again later.');
// // //       } finally {
// // //         setLoading(false);
// // //       }
// // //     };

// // //     fetchMenuItems();
// // //   }, []);

// // //   const handleAddToCart = (item) => {
// // //     setCart(prevCart => {
// // //       const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
// // //       if (existingItem) {
// // //         return prevCart.map(cartItem =>
// // //           cartItem.id === item.id
// // //             ? { ...cartItem, quantity: cartItem.quantity + item.quantity }
// // //             : cartItem
// // //         );
// // //       }
// // //       return [...prevCart, item];
// // //     });
// // //     setSelectedItem(null);
// // //   };

// // //   const toggleCategory = (category) => {
// // //     setExpandedCategory(expandedCategory === category ? null : category);
// // //   };

// // //   if (loading) {
// // //     return (
// // //       <div className="flex justify-center items-center h-screen">
// // //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
// // //       </div>
// // //     );
// // //   }

// // //   if (error) {
// // //     return (
// // //       <div className="flex flex-col items-center justify-center h-screen">
// // //         <p className="text-red-500 mb-4">{error}</p>
// // //         <button
// // //           onClick={() => window.location.reload()}
// // //           className="bg-primary text-white px-6 py-2 rounded-lg hover:bg-primary-dark transition-colors"
// // //         >
// // //           Retry
// // //         </button>
// // //       </div>
// // //     );
// // //   }

// // //   return (
// // //     <div className="min-h-screen bg-gray-50">
// // //       <header className="bg-primary text-white py-16 px-4">
// // //         <div className="max-w-7xl mx-auto text-center">
// // //           <h1 className="text-4xl font-bold mb-4">Our Menu</h1>
// // //           <p className="text-lg opacity-90">Discover our delicious selections</p>
// // //         </div>
// // //       </header>

// // //       <main className="max-w-7xl mx-auto px-4 py-12">
// // //         <nav className="flex flex-wrap justify-center gap-4 mb-12">
// // //           {menuItems.map((section) => (
// // //             <ScrollLink
// // //               key={section.id}
// // //               to={section.category}
// // //               spy={true}
// // //               smooth={true}
// // //               duration={500}
// // //               offset={-100}
// // //               className="bg-white px-6 py-2 rounded-full shadow-md hover:shadow-lg transition-shadow cursor-pointer"
// // //             >
// // //               {section.category}
// // //             </ScrollLink>
// // //           ))}
// // //         </nav>

// // //         <div className="space-y-16">
// // //           {menuItems.map((section) => (
// // //             <Element name={section.category} key={section.id}>
// // //               <section className="bg-white rounded-xl shadow-md p-6">
// // //                 <div className="flex justify-between items-center mb-8">
// // //                   <h2 className="text-2xl font-bold text-gray-800">
// // //                     {section.category}
// // //                   </h2>
// // //                   <button
// // //                     onClick={() => toggleCategory(section.category)}
// // //                     className="p-2 hover:bg-gray-100 rounded-full transition-colors"
// // //                   >
// // //                     {expandedCategory === section.category ? 
// // //                       <FaChevronUp /> : <FaChevronDown />
// // //                     }
// // //                   </button>
// // //                 </div>

// // //                 {expandedCategory === section.category ? (
// // //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
// // //                     {section.items.map((item) => (
// // //                       <MenuCard
// // //                         key={item.id}
// // //                         item={item}
// // //                         onClick={setSelectedItem}
// // //                       />
// // //                     ))}
// // //                   </div>
// // //                 ) : (
// // //                   <CategoryCarousel
// // //                     items={section.items}
// // //                     onClick={setSelectedItem}
// // //                   />
// // //                 )}
// // //               </section>
// // //             </Element>
// // //           ))}
// // //         </div>
// // //       </main>

// // //       {selectedItem && (
// // //         <ItemModal
// // //           item={selectedItem}
// // //           onClose={() => setSelectedItem(null)}
// // //           onAddToCart={handleAddToCart}
// // //         />
// // //       )}

// // //       <button
// // //         onClick={() => window.open('/menu.pdf', '_blank')}
// // //         className="fixed bottom-8 right-8 bg-primary text-white rounded-full p-4 shadow-lg hover:shadow-xl transition-all hover:scale-105"
// // //       >
// // //         <FaFilePdf className="text-xl" />
// // //       </button>
// // //     </div>
// // //   );
// // // };

// // // export default Menu;





// // import React, { useState, useEffect } from 'react';
// // import axios from 'axios';
// // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // import { motion } from 'framer-motion';
// // import Slider from 'react-slick';
// // import "slick-carousel/slick/slick.css";
// // import "slick-carousel/slick/slick-theme.css";
// // import { Link as ScrollLink, Element } from 'react-scroll';
// // import ItemModal from './ItemModal';
// // import { useStore } from '../context/StoreContext';

// // function MenuCard({ item, onClick }) {
// //   if (!item) {
// //     console.log('MenuCard received null/undefined item');
// //     return null;
// //   }
  
// //   return (
// //     <motion.div
// //       whileHover={{ scale: 1.05 }}
// //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// //       onClick={() => onClick(item)}
// //     >
// //       {item.name === 'Brazilian Fudge' && (
// //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// //           Showstopper
// //         </div>
// //       )}
// //       <div className="h-48 relative overflow-hidden">
// //         <img
// //           src={item.image || "/images/placeholder.jpg"}
// //           alt={item.name}
// //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// //         />
// //       </div>
// //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// //         <div className="flex justify-between items-center">
// //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// //           <span className="text-primary font-semibold">₹{item.price}</span>
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // function CategoryCarousel({ items, onClick }) {
// //   if (!items || items.length === 0) {
// //     console.log('CategoryCarousel received empty items array');
// //     return null;
// //   }

// //   const settings = {
// //     dots: true,
// //     infinite: true,
// //     speed: 500,
// //     slidesToShow: 3,
// //     slidesToScroll: 1,
// //     autoplay: true,
// //     autoplaySpeed: 3000,
// //     responsive: [
// //       {
// //         breakpoint: 1024,
// //         settings: {
// //           slidesToShow: 2,
// //           slidesToScroll: 1
// //         }
// //       },
// //       {
// //         breakpoint: 640,
// //         settings: {
// //           slidesToShow: 1,
// //           slidesToScroll: 1
// //         }
// //       }
// //     ]
// //   };

// //   return (
// //     <Slider {...settings}>
// //       {items.map((item) => (
// //         <div key={item.id || `${item.name}-${item.price}`}>
// //           <MenuCard item={item} onClick={onClick} />
// //         </div>
// //       ))}
// //     </Slider>
// //   );
// // }

// // function TopLinks() {
// //   const links = [
// //     { id: 1, url: '/images/TopCarouselMenu/Desert Box 1.jpg', text: 'Desert Box 1' },
// //     { id: 2, url: '/images/TopCarouselMenu/Brownie Tub.jpg', text: 'Brownie Tub' },
// //     { id: 3, url: '/images/TopCarouselMenu/Desert Tub.jpg', text: 'Desert Tub' }
// //   ];

// //   return (
// //     <div className="flex justify-center space-x-4 py-8">
// //       {links.map((link) => (
// //         <a
// //           key={link.id}
// //           href={link.url}
// //           target="_blank"
// //           rel="noopener noreferrer"
// //           className="text-white bg-gradient-to-r from-pink-500 to-yellow-500 hover:from-pink-600 hover:to-yellow-600 py-2 px-4 rounded-full shadow-lg transition-transform duration-300 transform hover:scale-105"
// //         >
// //           {link.text}
// //         </a>
// //       ))}
// //     </div>
// //   );
// // }

// // function Menu() {
// //   console.log('Menu component rendered');
// //   const { dispatch } = useStore();
// //   const [selectedItem, setSelectedItem] = useState(null);
// //   const [expandedCategory, setExpandedCategory] = useState(null);
// //   const [menuItems, setMenuItems] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);

// //   useEffect(() => {
// //     const fetchMenuItems = async () => {
// //       console.log('Starting fetchMenuItems...');
// //       try {
// //         setLoading(true);
// //         setError(null);
        
// //         console.log('Making API request...');
// //         const response = await axios.get('http://localhost:4000/api/food/list', {
// //           headers: {
// //             'Content-Type': 'application/json'
// //           },
// //           validateStatus: (status) => {
// //             console.log('Response status:', status);
// //             return status >= 200 && status < 300;
// //           }
// //         });
        
// //         console.log('Full API response:', response);
// //         console.log('Response data:', response.data);
        
// //         if (!response.data) {
// //           throw new Error('No data received from the API');
// //         }

// //         if (!response.data.success) {
// //           throw new Error(response.data.message || 'Failed to fetch menu items');
// //         }

// //         console.log('Raw API data:', response.data.data);
// //         let formattedData = [];

// //         if (Array.isArray(response.data.data)) {
// //           console.log('Processing array data');
// //           formattedData = response.data.data;
// //         } else if (typeof response.data.data === 'object') {
// //           console.log('Processing object data');
// //           formattedData = Object.entries(response.data.data).map(([category, data]) => ({
// //             id: category.toLowerCase().replace(/\s+/g, '-'),
// //             category,
// //             items: Array.isArray(data.items) ? data.items : [data.items]
// //           }));
// //         }

// //         console.log('Pre-formatted data:', formattedData);

// //         // Ensure each category and item has unique IDs
// //         formattedData = formattedData.map((category, categoryIndex) => {
// //           console.log(`Processing category ${categoryIndex}:`, category);
// //           return {
// //             ...category,
// //             id: category.id || `category-${categoryIndex}`,
// //             items: category.items.map((item, itemIndex) => {
// //               console.log(`Processing item ${itemIndex} in category ${categoryIndex}:`, item);
// //               return {
// //                 ...item,
// //                 id: item.id || `${category.id}-item-${itemIndex}`,
// //                 name: item.name || 'Unnamed Item',
// //                 price: Number(item.price) || 0,
// //                 oldPrice: Number(item.oldPrice) || 0,
// //                 description: item.description || '',
// //                 image: item.image || '/images/placeholder.jpg'
// //               };
// //             })
// //           };
// //         });

// //         console.log('Final formatted data:', formattedData);
// //         setMenuItems(formattedData);
        
// //       } catch (error) {
// //         console.error('Error in fetchMenuItems:', error);
// //         setError(error.message || 'Failed to load menu items');
// //         // Set default menu items if API fails
// //         setMenuItems([]);
// //       } finally {
// //         setLoading(false);
// //         console.log('fetchMenuItems completed');
// //       }
// //     };

// //     fetchMenuItems();
// //   }, []);

// //   const openPdfMenu = () => {
// //     window.open('/MENUCARD.pdf', '_blank');
// //   };

// //   const handleAddToCart = (item) => {
// //     dispatch({ type: 'ADD_TO_CART', payload: item });
// //     setSelectedItem(null);
// //   };

// //   const toggleCategory = (category) => {
// //     setExpandedCategory(expandedCategory === category ? null : category);
// //   };

// //   if (loading) {
// //     return (
// //       <div className="flex justify-center items-center h-64">
// //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
// //       </div>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <div className="text-center py-8">
// //         <p className="text-red-500 mb-4">{error}</p>
// //         <button 
// //           onClick={() => window.location.reload()} 
// //           className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark"
// //         >
// //           Retry
// //         </button>
// //       </div>
// //     );
// //   }

// //   console.log('Rendering menu with items:', menuItems);

// //   return (
// //     <div className="w-full">
// //       <div className="py-8"
// //         style={{
// //           backgroundImage: 'url(/images/ourmenu.jpg)',
// //           backgroundSize: 'cover',
// //           backgroundPosition: 'center',
// //         }}
// //       >
// //         <motion.h1 
// //           initial={{ opacity: 0, y: -20 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           className="text-4xl font-bold text-center text-white"
// //         >
// //           Our Menu
// //         </motion.h1>
// //       </div>
      
// //       <TopLinks />
      
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// //         <div className="flex flex-wrap justify-center mb-8 space-x-4">
// //           {menuItems.map((section) => (
// //             <ScrollLink
// //               key={section.id}
// //               to={section.category}
// //               spy={true}
// //               smooth={true}
// //               duration={500}
// //               offset={-100}
// //               className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// //               style={{ minWidth: '150px' }}
// //             >
// //               {section.category}
// //             </ScrollLink>
// //           ))}
// //         </div>

// //         <div className="space-y-16">
// //           {menuItems.map((section) => (
// //             <Element name={section.category} key={section.id}>
// //               <motion.div
// //                 initial={{ opacity: 0, y: 20 }}
// //                 animate={{ opacity: 1, y: 0 }}
// //               >
// //                 <div className="flex justify-between items-center mb-8">
// //                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// //                   <button 
// //                     onClick={() => toggleCategory(section.category)} 
// //                     className="text-primary p-2 hover:bg-gray-100 rounded-full transition-colors"
// //                   >
// //                     {expandedCategory === section.category ? <FaChevronUp size={20} /> : <FaChevronDown size={20} />}
// //                   </button>
// //                 </div>

// //                 {expandedCategory === section.category ? (
// //                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// //                     {section.items.map((item) => (
// //                       <motion.div
// //                         key={item.id}
// //                         initial={{ opacity: 0 }}
// //                         animate={{ opacity: 1 }}
// //                       >
// //                         <MenuCard item={item} onClick={setSelectedItem} />
// //                       </motion.div>
// //                     ))}
// //                   </div>
// //                 ) : (
// //                   <CategoryCarousel items={section.items} onClick={setSelectedItem} />
// //                 )}
// //               </motion.div>
// //             </Element>
// //           ))}
// //         </div>
// //       </div>

// //       <button
// //         onClick={openPdfMenu}
// //         className="fixed bottom-8 right-8 bg-[#b33b72] hover:bg-[#b55385] text-white rounded-full p-4 shadow-lg transition-transform duration-300 hover:scale-110 z-50 flex items-center gap-2"
// //       >
// //         <FaFilePdf className="text-2xl" />
// //         <span className="font-medium">Menu PDF</span>
// //       </button>

// //       {selectedItem && (
// //         <ItemModal 
// //           item={selectedItem} 
// //           onClose={() => setSelectedItem(null)} 
// //           onAddToCart={handleAddToCart}
// //         />
// //       )}
// //     </div>
// //   );
// // }

// // export default Menu;




// // import React, { useState, useEffect } from 'react';
// // import axios from 'axios';
// // import { FaFilePdf, FaChevronDown, FaChevronUp } from 'react-icons/fa';
// // import { motion } from 'framer-motion';
// // import Slider from 'react-slick';
// // import "slick-carousel/slick/slick.css";
// // import "slick-carousel/slick/slick-theme.css";
// // import { Link as ScrollLink, Element } from 'react-scroll';
// // import ItemModal from './ItemModal';
// // import { useStore } from '../context/StoreContext';

// // function MenuCard({ item, onClick }) {
// //   if (!item) return null;
  
// //   return (
// //     <motion.div
// //       whileHover={{ scale: 1.05 }}
// //       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
// //       onClick={() => onClick(item)}
// //     >
// //       {item.name === 'Brazilian Fudge' && (
// //         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
// //           Showstopper
// //         </div>
// //       )}
// //       <div className="h-48 relative overflow-hidden">
// //         <img
// //           src={item.image || "/images/placeholder.jpg"}
// //           alt={item.name}
// //           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
// //         />
// //       </div>
// //       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
// //         <div className="flex justify-between items-center">
// //           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
// //           <span className="text-primary font-semibold">₹{item.price}</span>
// //         </div>
// //       </div>
// //     </motion.div>
// //   );
// // }

// // function CategoryCarousel({ items = [], onClick }) {
// //   if (!items || items.length === 0) return null;

// //   const settings = {
// //     dots: true,
// //     infinite: true,
// //     speed: 500,
// //     slidesToShow: 3,
// //     slidesToScroll: 1,
// //     autoplay: true,
// //     autoplaySpeed: 3000,
// //     responsive: [
// //       {
// //         breakpoint: 1024,
// //         settings: {
// //           slidesToShow: 2,
// //           slidesToScroll: 1
// //         }
// //       },
// //       {
// //         breakpoint: 640,
// //         settings: {
// //           slidesToShow: 1,
// //           slidesToScroll: 1
// //         }
// //       }
// //     ]
// //   };

// //   return (
// //     <Slider {...settings}>
// //       {items.map((item) => (
// //         <div key={item.id || `${item.name}-${item.price}`}>
// //           <MenuCard item={item} onClick={onClick} />
// //         </div>
// //       ))}
// //     </Slider>
// //   );
// // }

// // function Menu() {
// //   const { dispatch } = useStore();
// //   const [selectedItem, setSelectedItem] = useState(null);
// //   const [expandedCategory, setExpandedCategory] = useState(null);
// //   const [menuItems, setMenuItems] = useState([]);
// //   const [loading, setLoading] = useState(true);
// //   const [error, setError] = useState(null);

// //   useEffect(() => {
// //     const fetchMenuItems = async () => {
// //       try {
// //         setLoading(true);
// //         setError(null);
        
// //         const response = await axios.get('http://localhost:4000/api/food/list');
// //         console.log('API Response:', response);

// //         if (!response.data) {
// //           throw new Error('No data received from the API');
// //         }

// //         let formattedData = [];

// //         // Safely handle different response structures
// //         if (response.data.data && Array.isArray(response.data.data)) {
// //           // If data is an array
// //           formattedData = response.data.data;
// //         } else if (response.data.data && typeof response.data.data === 'object') {
// //           // If data is an object
// //           formattedData = Object.entries(response.data.data).map(([category, data]) => ({
// //             id: category.toLowerCase().replace(/\s+/g, '-'),
// //             category,
// //             items: Array.isArray(data.items) ? data.items : [data]
// //           }));
// //         } else if (Array.isArray(response.data)) {
// //           // If the response itself is an array
// //           formattedData = response.data;
// //         }

// //         // Ensure each category and item has required properties
// //         formattedData = formattedData.map((category, categoryIndex) => ({
// //           ...category,
// //           id: category.id || `category-${categoryIndex}`,
// //           category: category.category || `Category ${categoryIndex + 1}`,
// //           items: (category.items || []).map((item, itemIndex) => ({
// //             ...item,
// //             id: item.id || `${category.id}-item-${itemIndex}`,
// //             name: item.name || 'Unnamed Item',
// //             price: Number(item.price) || 0,
// //             description: item.description || '',
// //             image: item.image || '/images/placeholder.jpg'
// //           }))
// //         }));

// //         console.log('Formatted Data:', formattedData);
// //         setMenuItems(formattedData);
// //       } catch (error) {
// //         console.error('Error fetching menu items:', error);
// //         setError('Failed to load menu items');
// //         setMenuItems([]); // Set empty array as fallback
// //       } finally {
// //         setLoading(false);
// //       }
// //     };

// //     fetchMenuItems();
// //   }, []);

// //   const handleAddToCart = (item) => {
// //     dispatch({ type: 'ADD_TO_CART', payload: item });
// //     setSelectedItem(null);
// //   };

// //   const toggleCategory = (category) => {
// //     setExpandedCategory(expandedCategory === category ? null : category);
// //   };

// //   if (loading) {
// //     return (
// //       <div className="flex justify-center items-center h-64">
// //         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
// //       </div>
// //     );
// //   }

// //   if (error) {
// //     return (
// //       <div className="text-center py-8">
// //         <p className="text-red-500 mb-4">{error}</p>
// //         <button 
// //           onClick={() => window.location.reload()} 
// //           className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark"
// //         >
// //           Retry
// //         </button>
// //       </div>
// //     );
// //   }

// //   // Ensure menuItems is always an array
// //   const safeMenuItems = Array.isArray(menuItems) ? menuItems : [];

// //   return (
// //     <div className="w-full">
// //       <div className="py-8 bg-primary">
// //         <motion.h1 
// //           initial={{ opacity: 0, y: -20 }}
// //           animate={{ opacity: 1, y: 0 }}
// //           className="text-4xl font-bold text-center text-white"
// //         >
// //           Our Menu
// //         </motion.h1>
// //       </div>
      
// //       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
// //         {/* Only render if there are menu items */}
// //         {safeMenuItems.length > 0 ? (
// //           <>
// //             <div className="flex flex-wrap justify-center mb-8 space-x-4">
// //               {safeMenuItems.map((section) => (
// //                 <ScrollLink
// //                   key={section.id || section.category}
// //                   to={section.category}
// //                   spy={true}
// //                   smooth={true}
// //                   duration={500}
// //                   offset={-100}
// //                   className="bg-[#b33b72] hover:bg-[#b55385] text-white py-2 px-4 rounded-full cursor-pointer flex items-center justify-center m-2 shadow-lg transition-transform duration-300 transform hover:scale-105"
// //                 >
// //                   {section.category}
// //                 </ScrollLink>
// //               ))}
// //             </div>

// //             <div className="space-y-16">
// //               {safeMenuItems.map((section) => (
// //                 <Element name={section.category} key={section.id || section.category}>
// //                   <div className="flex justify-between items-center mb-8">
// //                     <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
// //                     <button 
// //                       onClick={() => toggleCategory(section.category)} 
// //                       className="text-primary p-2 hover:bg-gray-100 rounded-full transition-colors"
// //                     >
// //                       {expandedCategory === section.category ? 
// //                         <FaChevronUp size={20} /> : 
// //                         <FaChevronDown size={20} />
// //                       }
// //                     </button>
// //                   </div>

// //                   {expandedCategory === section.category ? (
// //                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
// //                       {(section.items || []).map((item) => (
// //                         <MenuCard 
// //                           key={item.id || `${item.name}-${item.price}`}
// //                           item={item} 
// //                           onClick={setSelectedItem} 
// //                         />
// //                       ))}
// //                     </div>
// //                   ) : (
// //                     <CategoryCarousel 
// //                       items={section.items || []} 
// //                       onClick={setSelectedItem} 
// //                     />
// //                   )}
// //                 </Element>
// //               ))}
// //             </div>
// //           </>
// //         ) : (
// //           <div className="text-center py-8">
// //             <p className="text-gray-500">No menu items available</p>
// //           </div>
// //         )}
// //       </div>

// //       {selectedItem && (
// //         <ItemModal 
// //           item={selectedItem} 
// //           onClose={() => setSelectedItem(null)} 
// //           onAddToCart={handleAddToCart}
// //         />
// //       )}
// //     </div>
// //   );
// // }

// // export default Menu;



// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
// import { motion } from 'framer-motion';
// import Slider from 'react-slick';
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import ItemModal from './ItemModal';
// import { useStore } from '../context/StoreContext';

// function MenuCard({ item, onClick }) {
//   if (!item) return null;
  
//   return (
//     <motion.div
//       whileHover={{ scale: 1.05 }}
//       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
//       onClick={() => onClick(item)}
//     >
//       {item.name === 'Brazilian Fudge' && (
//         <div className="absolute top-2 right-2 bg-red-500 text-white text-xs font-bold px-2 py-1 rounded">
//           Showstopper
//         </div>
//       )}
//       <div className="h-48 relative overflow-hidden">
//         <img
//           src={item.image || "/images/placeholder.jpg"}
//           alt={item.name}
//           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
//         />
//       </div>
//       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
//         <div className="flex justify-between items-center">
//           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
//           <span className="text-primary font-semibold">₹{item.price}</span>
//         </div>
//       </div>
//     </motion.div>
//   );
// }

// function CategoryCarousel({ items = [], onClick }) {
//   if (!items || items.length === 0) return null;

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 1
//         }
//       },
//       {
//         breakpoint: 640,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1
//         }
//       }
//     ]
//   };

//   return (
//     <Slider {...settings}>
//       {items.map((item) => (
//         <div key={item.id || `${item.name}-${item.price}`}>
//           <MenuCard item={item} onClick={onClick} />
//         </div>
//       ))}
//     </Slider>
//   );
// }

// function Menu() {
//   const { dispatch } = useStore();
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [expandedCategory, setExpandedCategory] = useState(null);
//   const [menuItems, setMenuItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchMenuItems = async () => {
//       try {
//         setLoading(true);
//         setError(null);
        
//         const response = await axios.get('http://localhost:4000/api/food/list');
        
//         if (!response.data) {
//           throw new Error('No data received from the API');
//         }

//         let formattedData = [];

//         // Handle different response structures
//         if (response.data.data && Array.isArray(response.data.data)) {
//           formattedData = response.data.data;
//         } else if (response.data.data && typeof response.data.data === 'object') {
//           formattedData = Object.entries(response.data.data).map(([category, data]) => ({
//             id: category.toLowerCase().replace(/\s+/g, '-'),
//             category,
//             items: Array.isArray(data.items) ? data.items : [data]
//           }));
//         } else if (Array.isArray(response.data)) {
//           formattedData = response.data;
//         }

//         // Format and validate data
//         formattedData = formattedData.map((category, categoryIndex) => ({
//           ...category,
//           id: category.id || `category-${categoryIndex}`,
//           category: category.category || `Category ${categoryIndex + 1}`,
//           items: (category.items || []).map((item, itemIndex) => ({
//             ...item,
//             id: item.id || `${category.id}-item-${itemIndex}`,
//             name: item.name || 'Unnamed Item',
//             price: Number(item.price) || 0,
//             description: item.description || '',
//             image: item.image || '/images/placeholder.jpg'
//           }))
//         }));

//         setMenuItems(formattedData);
//       } catch (error) {
//         console.error('Error fetching menu items:', error);
//         setError('Failed to load menu items');
//         setMenuItems([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMenuItems();
//   }, []);

//   const handleAddToCart = (item) => {
//     dispatch({ type: 'ADD_TO_CART', payload: item });
//     setSelectedItem(null);
//   };

//   const toggleCategory = (category) => {
//     setExpandedCategory(expandedCategory === category ? null : category);
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center py-8">
//         <p className="text-red-500 mb-4">{error}</p>
//         <button 
//           onClick={() => window.location.reload()} 
//           className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   const safeMenuItems = Array.isArray(menuItems) ? menuItems : [];

//   return (
//     <div className="w-full">
//       <div className="py-8 bg-primary">
//         <motion.h1 
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-4xl font-bold text-center text-white"
//         >
//           Our Menu
//         </motion.h1>
//       </div>
      
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {safeMenuItems.length > 0 ? (
//           <div className="space-y-16">
//             {safeMenuItems.map((section) => (
//               <div key={section.id || section.category}>
//                 <div className="flex justify-between items-center mb-8">
//                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
//                   <button 
//                     onClick={() => toggleCategory(section.category)} 
//                     className="text-primary p-2 hover:bg-gray-100 rounded-full transition-colors"
//                   >
//                     {expandedCategory === section.category ? 
//                       <FaChevronUp size={20} /> : 
//                       <FaChevronDown size={20} />
//                     }
//                   </button>
//                 </div>

//                 {expandedCategory === section.category ? (
//                   <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                     {(section.items || []).map((item) => (
//                       <MenuCard 
//                         key={item.id || `${item.name}-${item.price}`}
//                         item={item} 
//                         onClick={setSelectedItem} 
//                       />
//                     ))}
//                   </div>
//                 ) : (
//                   <CategoryCarousel 
//                     items={section.items || []} 
//                     onClick={setSelectedItem} 
//                   />
//                 )}
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-8">
//             <p className="text-gray-500">No menu items available</p>
//           </div>
//         )}
//       </div>

//       {selectedItem && (
//         <ItemModal 
//           item={selectedItem} 
//           onClose={() => setSelectedItem(null)} 
//           onAddToCart={handleAddToCart}
//         />
//       )}
//     </div>
//   );
// }

// export default Menu;



// import React, { useState, useEffect } from 'react';
// import axios from 'axios';
// import { FaChevronDown, FaChevronUp } from 'react-icons/fa';
// import { motion } from 'framer-motion';
// import Slider from 'react-slick';
// import "slick-carousel/slick/slick.css";
// import "slick-carousel/slick/slick-theme.css";
// import ItemModal from './ItemModal';
// import { useStore } from '../context/StoreContext';

// function MenuCard({ item, onClick }) {
//   if (!item) return null;
  
//   return (
//     <motion.div
//       whileHover={{ scale: 1.05 }}
//       className="bg-white rounded-xl shadow-lg overflow-hidden mx-2 group relative"
//       onClick={() => onClick(item)}
//     >
//       <div className="h-48 relative overflow-hidden">
//         <img
//           src={item.image || "/images/placeholder.jpg"}
//           alt={item.name}
//           className="w-full h-full object-cover transform hover:scale-105 transition-duration-300"
//         />
//       </div>
//       <div className="p-4 transition-colors duration-300 group-hover:bg-[#F7E6CA]">
//         <div className="flex justify-between items-center">
//           <h3 className="text-lg font-bold text-primary">{item.name}</h3>
//           <span className="text-primary font-semibold">₹{item.price}</span>
//         </div>
//         {item.type && (
//           <p className="text-sm text-gray-600 mt-1">{item.type}</p>
//         )}
//       </div>
//     </motion.div>
//   );
// }

// function CategoryCarousel({ items = [], onClick }) {
//   if (!items || items.length === 0) return null;

//   const settings = {
//     dots: true,
//     infinite: true,
//     speed: 500,
//     slidesToShow: 3,
//     slidesToScroll: 1,
//     autoplay: true,
//     autoplaySpeed: 3000,
//     responsive: [
//       {
//         breakpoint: 1024,
//         settings: {
//           slidesToShow: 2,
//           slidesToScroll: 1
//         }
//       },
//       {
//         breakpoint: 640,
//         settings: {
//           slidesToShow: 1,
//           slidesToScroll: 1
//         }
//       }
//     ]
//   };

//   return (
//     <Slider {...settings}>
//       {items.map((item) => (
//         <div key={item.id || `${item.name}-${item.price}`}>
//           <MenuCard item={item} onClick={onClick} />
//         </div>
//       ))}
//     </Slider>
//   );
// }

// function Menu() {
//   const { dispatch } = useStore();
//   const [selectedItem, setSelectedItem] = useState(null);
//   const [expandedCategory, setExpandedCategory] = useState(null);
//   const [menuItems, setMenuItems] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);

//   useEffect(() => {
//     const fetchMenuItems = async () => {
//       try {
//         setLoading(true);
//         setError(null);
        
//         const response = await axios.get('http://localhost:4000/api/food/list');
        
//         if (!response.data) {
//           throw new Error('No data received from the API');
//         }

//         let formattedData = [];

//         // Handle different response structures
//         if (response.data.data && Array.isArray(response.data.data)) {
//           formattedData = response.data.data;
//         } else if (response.data.data && typeof response.data.data === 'object') {
//           formattedData = Object.entries(response.data.data).map(([category, data]) => ({
//             id: category.toLowerCase().replace(/\s+/g, '-'),
//             category,
//             items: Array.isArray(data.items) ? data.items : [data]
//           }));
//         } else if (Array.isArray(response.data)) {
//           formattedData = response.data;
//         }

//         // Group all cake items together
//         let cakeItems = [];
//         let nonCakeCategories = [];

//         formattedData.forEach((category) => {
//           if (category.category.toLowerCase().includes('cake')) {
//             cakeItems = [...cakeItems, ...(category.items || []).map(item => ({
//               ...item,
//               type: category.category // Preserve the original cake type
//             }))];
//           } else {
//             nonCakeCategories.push(category);
//           }
//         });

//         // Group cakes by type
//         const cakeTypes = [...new Set(cakeItems.map(item => item.type))];
//         const groupedCakes = {
//           id: 'cakes',
//           category: 'Cakes',
//           subCategories: cakeTypes.map(type => ({
//             type,
//             items: cakeItems.filter(item => item.type === type)
//           }))
//         };

//         // Add cakes category at the beginning
//         if (cakeItems.length > 0) {
//           nonCakeCategories.unshift(groupedCakes);
//         }

//         // Format and validate data
//         const finalData = nonCakeCategories.map((category, categoryIndex) => ({
//           ...category,
//           id: category.id || `category-${categoryIndex}`,
//           category: category.category || `Category ${categoryIndex + 1}`,
//           items: category.items ? category.items.map((item, itemIndex) => ({
//             ...item,
//             id: item.id || `${category.id}-item-${itemIndex}`,
//             name: item.name || 'Unnamed Item',
//             price: Number(item.price) || 0,
//             description: item.description || '',
//             image: item.image || '/images/placeholder.jpg'
//           })) : []
//         }));

//         setMenuItems(finalData);
//       } catch (error) {
//         console.error('Error fetching menu items:', error);
//         setError('Failed to load menu items');
//         setMenuItems([]);
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMenuItems();
//   }, []);

//   const handleAddToCart = (item) => {
//     dispatch({ type: 'ADD_TO_CART', payload: item });
//     setSelectedItem(null);
//   };

//   const toggleCategory = (category) => {
//     setExpandedCategory(expandedCategory === category ? null : category);
//   };

//   if (loading) {
//     return (
//       <div className="flex justify-center items-center h-64">
//         <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="text-center py-8">
//         <p className="text-red-500 mb-4">{error}</p>
//         <button 
//           onClick={() => window.location.reload()} 
//           className="bg-primary text-white px-4 py-2 rounded-md hover:bg-primary-dark"
//         >
//           Retry
//         </button>
//       </div>
//     );
//   }

//   return (
//     <div className="w-full">
//       <div className="py-8 bg-primary">
//         <motion.h1 
//           initial={{ opacity: 0, y: -20 }}
//           animate={{ opacity: 1, y: 0 }}
//           className="text-4xl font-bold text-center text-white"
//         >
//           Our Menu
//         </motion.h1>
//       </div>
      
//       <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
//         {menuItems.length > 0 ? (
//           <div className="space-y-16">
//             {menuItems.map((section) => (
//               <div key={section.id || section.category}>
//                 <div className="flex justify-between items-center mb-8">
//                   <h2 className="text-3xl font-semibold text-primary">{section.category}</h2>
//                   <button 
//                     onClick={() => toggleCategory(section.category)} 
//                     className="text-primary p-2 hover:bg-gray-100 rounded-full transition-colors"
//                   >
//                     {expandedCategory === section.category ? 
//                       <FaChevronUp size={20} /> : 
//                       <FaChevronDown size={20} />
//                     }
//                   </button>
//                 </div>

//                 {expandedCategory === section.category ? (
//                   section.subCategories ? (
//                     // Render cake subcategories
//                     <div className="space-y-8">
//                       {section.subCategories.map((subCategory) => (
//                         <div key={subCategory.type}>
//                           <h3 className="text-xl font-medium text-primary mb-4">{subCategory.type}</h3>
//                           <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                             {subCategory.items.map((item) => (
//                               <MenuCard 
//                                 key={item.id || `${item.name}-${item.price}`}
//                                 item={item} 
//                                 onClick={setSelectedItem} 
//                               />
//                             ))}
//                           </div>
//                         </div>
//                       ))}
//                     </div>
//                   ) : (
//                     // Render regular category items
//                     <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//                       {(section.items || []).map((item) => (
//                         <MenuCard 
//                           key={item.id || `${item.name}-${item.price}`}
//                           item={item} 
//                           onClick={setSelectedItem} 
//                         />
//                       ))}
//                     </div>
//                   )
//                 ) : (
//                   <CategoryCarousel 
//                     items={section.subCategories ? 
//                       section.subCategories.flatMap(sub => sub.items) : 
//                       section.items || []} 
//                     onClick={setSelectedItem} 
//                   />
//                 )}
//               </div>
//             ))}
//           </div>
//         ) : (
//           <div className="text-center py-8">
//             <p className="text-gray-500">No menu items available</p>
//           </div>
//         )}
//       </div>

//       {selectedItem && (
//         <ItemModal 
//           item={selectedItem} 
//           onClose={() => setSelectedItem(null)} 
//           onAddToCart={handleAddToCart}
//         />
//       )}
//     </div>
//   );
// }

// export default Menu;