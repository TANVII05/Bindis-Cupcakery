// import React, { useState } from 'react';
// import { useStore } from '../context/StoreContext';
// import ItemModal from './ItemModal';

// const ItemList = () => {
//   const { state, dispatch } = useStore();
//   const [selectedItem, setSelectedItem] = useState(null);

//   const handleAddToCart = (item, quantity) => {
//     dispatch({ type: 'ADD_TO_CART', payload: { ...item, quantity } });
//     setSelectedItem(null);
//   };

//   return (
//     <div>
//       <h2>Items</h2>
//       <ul>
//         {state.items.map((item) => (
//           <li key={item.id}>
//             <h3>{item.name}</h3>
//             <p>{item.description}</p>
//             <button onClick={() => setSelectedItem(item)}>View Details</button>
//           </li>
//         ))}
//       </ul>
//       {selectedItem && (
//         <ItemModal
//           item={selectedItem}
//           onClose={() => setSelectedItem(null)}
//           onAddToCart={handleAddToCart}
//         />
//       )}
//     </div>
//   );
// };

// export default ItemList;

// import React, { useState } from 'react';
// import { useStore } from '../context/StoreContext';
// import ItemModal from './ItemModal';

// const ItemList = () => {
//   const { state, dispatch } = useStore();
//   const [selectedItem, setSelectedItem] = useState(null);

//   const handleAddToCart = (item, quantity) => {
//     dispatch({ type: 'ADD_TO_CART', payload: { ...item, quantity: parseInt(quantity) } });
//     console.log('Cart Items:', state.cart); // Log cart items to console
//     setSelectedItem(null);
//   };

//   return (
//     <div>
//       <h2>Items</h2>
//       <ul>
//         {state.items.map((item) => (
//           <li key={item.id}>
//             <h3>{item.name}</h3>
//             <p>{item.description}</p>
//             <button onClick={() => setSelectedItem(item)}>View Details</button>
//           </li>
//         ))}
//       </ul>
//       {selectedItem && (
//         <ItemModal
//           item={selectedItem}
//           onClose={() => setSelectedItem(null)}
//           onAddToCart={handleAddToCart}
//         />
//       )}
//     </div>
//   );
// };

// export default ItemList;

// 

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';
import ItemModal from './ItemModal';

const ItemList = () => {
  const { state, dispatch } = useStore();
  const [selectedItem, setSelectedItem] = useState(null);

  const handleAddToCart = (item, quantity) => {
    dispatch({ type: 'ADD_TO_CART', payload: { ...item, quantity: parseInt(quantity) } });
    console.log('Cart Items:', state.cart); // Log cart items to console
    setSelectedItem(null); // Close the modal after adding to cart
  };

  return (
    <div>
      <h2>Items</h2>
      <ul>
        {state.items.map((item) => (
          <li key={item.id}>
            <h3>{item.name}</h3>
            <p>{item.description}</p>
            <button onClick={() => setSelectedItem(item)}>View Details</button>
          </li>
        ))}
      </ul>
      {selectedItem && (
        <ItemModal
          item={selectedItem}
          onClose={() => setSelectedItem(null)}
          onAddToCart={handleAddToCart}
        />
      )}
    </div>
  );
};

export default ItemList;