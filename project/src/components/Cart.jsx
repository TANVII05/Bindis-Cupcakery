// // // import React from 'react';
// // // import { useCart } from '../context/StoreContext';

// // // export default function Cart() {
// // //   const { cart, dispatch } = useCart();
  
// // //   return (
// // //     <div className="fixed top-4 right-4 bg-white p-4 rounded-lg shadow-lg">
// // //       <h2 className="text-lg font-bold mb-4">Cart ({cart.items.length})</h2>
// // //       {cart.items.map((item) => (
// // //         <div key={item.name} className="flex justify-between items-center mb-2">
// // //           <span>{item.name} x {item.quantity}</span>
// // //           <span>₹{item.price * item.quantity}</span>
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );
// // // }

// // // import React from 'react';
// // // import { useStore } from '../context/StoreContext';

// // // export default function Cart() {
// // //   const { state, dispatch } = useStore();
  
// // //   return (
// // //     <div className="fixed top-4 right-4 bg-white p-4 rounded-lg shadow-lg">
// // //       <h2 className="text-lg font-bold mb-4">Cart ({state.cart.length})</h2>
// // //       {state.cart.map((item) => (
// // //         <div key={item.id} className="flex justify-between items-center mb-2">
// // //           <span>{item.name} x {item.quantity}</span>
// // //           <span>₹{item.price * item.quantity}</span>
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );
// // // }

// // // import React from 'react';
// // // import { useStore } from '../context/StoreContext';

// // // export default function Cart() {
// // //   const { state, dispatch } = useStore();
  
// // //   return (
// // //     <div className="fixed top-4 right-4 bg-white p-4 rounded-lg shadow-lg">
// // //       <h2 className="text-lg font-bold mb-4">Cart ({state.cart.length})</h2>
// // //       {state.cart.map((item) => (
// // //         <div key={item.id} className="flex justify-between items-center mb-2">
// // //           <span>{item.name} x {item.quantity}</span>
// // //           <span>₹{item.price * item.quantity}</span>
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );
// // // }

// // // import React from 'react';
// // // import { useStore } from '../context/StoreContext';

// // // export default function Cart() {
// // //   const { state, dispatch } = useStore();
  
// // //   return (
// // //     <div className="fixed top-4 right-4 bg-white p-4 rounded-lg shadow-lg">
// // //       <h2 className="text-lg font-bold mb-4">Cart ({state.cart.length})</h2>
// // //       {state.cart.map((item) => (
// // //         <div key={item.id} className="flex justify-between items-center mb-2">
// // //           <span>{item.name} x {item.quantity}</span>
// // //           <span>₹{item.price * item.quantity}</span>
// // //         </div>
// // //       ))}
// // //     </div>
// // //   );
// // // }

// // // import React from 'react';
// // // import { useStore } from '../context/StoreContext';
// // // import { useHistory } from 'react-router-dom';

// // // export default function Cart() {
// // //   const { state, dispatch } = useStore();
// // //   const history = useHistory();

// // //   const increaseQuantity = (itemId) => {
// // //     dispatch({ type: 'INCREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const decreaseQuantity = (itemId) => {
// // //     dispatch({ type: 'DECREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const calculateSubtotal = () => {
// // //     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
// // //   };

// // //   const deliveryFee = 50; // Example delivery fee
// // //   const subtotal = calculateSubtotal();
// // //   const total = subtotal + deliveryFee;

// // //   return (
// // //     <div className="container mx-auto p-4">
// // //       <h2 className="text-2xl font-bold mb-4">Cart ({state.cart.length})</h2>
// // //       {state.cart.length > 0 ? (
// // //         <>
// // //           <table className="w-full text-left">
// // //             <thead>
// // //               <tr>
// // //                 <th className="border-b py-2">#</th>
// // //                 <th className="border-b py-2">Name</th>
// // //                 <th className="border-b py-2">Category</th>
// // //                 <th className="border-b py-2">Price</th>
// // //                 <th className="border-b py-2">Quantity</th>
// // //                 <th className="border-b py-2">Total</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {state.cart.map((item, index) => (
// // //                 <tr key={item.id}>
// // //                   <td className="border-b py-2">{index + 1}</td>
// // //                   <td className="border-b py-2">{item.name}</td>
// // //                   <td className="border-b py-2">{item.category}</td>
// // //                   <td className="border-b py-2">₹{item.price}</td>
// // //                   <td className="border-b py-2 flex items-center">
// // //                     <button
// // //                       onClick={() => decreaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-l"
// // //                     >
// // //                       -
// // //                     </button>
// // //                     <span className="px-2">{item.quantity}</span>
// // //                     <button
// // //                       onClick={() => increaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-r"
// // //                     >
// // //                       +
// // //                     </button>
// // //                   </td>
// // //                   <td className="border-b py-2">₹{item.price * item.quantity}</td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //           <div className="mt-4">
// // //             <div className="flex justify-between">
// // //               <span>Subtotal:</span>
// // //               <span>₹{subtotal}</span>
// // //             </div>
// // //             <div className="flex justify-between">
// // //               <span>Delivery Fee:</span>
// // //               <span>₹{deliveryFee}</span>
// // //             </div>
// // //             <div className="flex justify-between font-bold">
// // //               <span>Total:</span>
// // //               <span>₹{total}</span>
// // //             </div>
// // //             <button
// // //               onClick={() => history.push('/checkout')}
// // //               className="mt-4 w-full bg-primary text-white py-2 rounded-lg"
// // //             >
// // //               Proceed to Checkout
// // //             </button>
// // //           </div>
// // //         </>
// // //       ) : (
// // //         <p>Your cart is empty.</p>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // import React from 'react';
// // // import { useStore } from '../context/StoreContext';
// // // import { useNavigate } from 'react-router-dom';

// // // export default function Cart() {
// // //   const { state, dispatch } = useStore();
// // //   const navigate = useNavigate();

// // //   const increaseQuantity = (itemId) => {
// // //     dispatch({ type: 'INCREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const decreaseQuantity = (itemId) => {
// // //     dispatch({ type: 'DECREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const removeFromCart = (itemId) => {
// // //     dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
// // //   };

// // //   const calculateSubtotal = () => {
// // //     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
// // //   };

// // //   const deliveryFee = 50; // Example delivery fee
// // //   const subtotal = calculateSubtotal();
// // //   const total = subtotal + deliveryFee;

// // //   const handleCheckout = () => {
// // //     navigate('/checkout');
// // //   };

// // //   return (
// // //     <div className="container mx-auto p-4">
// // //       <h2 className="text-2xl font-bold mb-4">Cart ({state.cart.length})</h2>
// // //       {state.cart.length > 0 ? (
// // //         <>
// // //           <table className="w-full text-left">
// // //             <thead>
// // //               <tr>
// // //                 <th className="border-b py-2">#</th>
// // //                 <th className="border-b py-2">Name</th>
// // //                 <th className="border-b py-2">Category</th>
// // //                 <th className="border-b py-2">Price</th>
// // //                 <th className="border-b py-2">Quantity</th>
// // //                 <th className="border-b py-2">Total</th>
// // //                 <th className="border-b py-2">Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {state.cart.map((item, index) => (
// // //                 <tr key={item.id}>
// // //                   <td className="border-b py-2">{index + 1}</td>
// // //                   <td className="border-b py-2">{item.name}</td>
// // //                   <td className="border-b py-2">{item.category}</td>
// // //                   <td className="border-b py-2">₹{item.price}</td>
// // //                   <td className="border-b py-2 flex items-center">
// // //                     <button
// // //                       onClick={() => decreaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-l"
// // //                     >
// // //                       -
// // //                     </button>
// // //                     <span className="px-2">{item.quantity}</span>
// // //                     <button
// // //                       onClick={() => increaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-r"
// // //                     >
// // //                       +
// // //                     </button>
// // //                   </td>
// // //                   <td className="border-b py-2">₹{item.price * item.quantity}</td>
// // //                   <td className="border-b py-2">
// // //                     <button
// // //                       onClick={() => removeFromCart(item.id)}
// // //                       className="px-2 py-1 bg-red-500 text-white rounded"
// // //                     >
// // //                       Remove
// // //                     </button>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //           <div className="mt-4">
// // //             <div className="flex justify-between">
// // //               <span>Subtotal:</span>
// // //               <span>₹{subtotal}</span>
// // //             </div>
// // //             <div className="flex justify-between">
// // //               <span>Delivery Fee:</span>
// // //               <span>₹{deliveryFee}</span>
// // //             </div>
// // //             <div className="flex justify-between font-bold">
// // //               <span>Total:</span>
// // //               <span>₹{total}</span>
// // //             </div>
// // //             <button
// // //               onClick={handleCheckout}
// // //               className="mt-4 w-full bg-primary text-white py-2 rounded-lg"
// // //             >
// // //               Proceed to Checkout
// // //             </button>
// // //           </div>
// // //         </>
// // //       ) : (
// // //         <p>Your cart is empty.</p>
// // //       )}
// // //     </div>
// // //   );
// // // }






// // // import React from 'react';
// // // import { useStore } from '../context/StoreContext';
// // // import { useNavigate } from 'react-router-dom';
// // // import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

// // // export default function Cart() {
// // //   const { state, dispatch } = useStore();
// // //   const navigate = useNavigate();

// // //   const increaseQuantity = (itemId) => {
// // //     dispatch({ type: 'INCREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const decreaseQuantity = (itemId) => {
// // //     dispatch({ type: 'DECREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const removeFromCart = (itemId) => {
// // //     dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
// // //   };

// // //   const calculateSubtotal = () => {
// // //     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
// // //   };

// // //   const deliveryFee = 50; // Example delivery fee
// // //   const subtotal = calculateSubtotal();
// // //   const total = subtotal + deliveryFee;

// // //   const handleCheckout = () => {
// // //     navigate('/checkout');
// // //   };

// // //   return (
// // //     <div className="container mx-auto p-4">
// // //       <h2 className="text-2xl font-bold mb-4">Cart ({state.cart.length})</h2>
// // //       {state.cart.length > 0 ? (
// // //         <>
// // //           <table className="w-full text-left border-collapse">
// // //             <thead>
// // //               <tr>
// // //                 <th className="border-b py-2 px-4">#</th>
// // //                 <th className="border-b py-2 px-4">Name</th>
// // //                 <th className="border-b py-2 px-4">Category</th>
// // //                 <th className="border-b py-2 px-4">Price</th>
// // //                 <th className="border-b py-2 px-4">Quantity</th>
// // //                 <th className="border-b py-2 px-4">Total</th>
// // //                 <th className="border-b py-2 px-4">Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {state.cart.map((item, index) => (
// // //                 <tr key={item.id} className="hover:bg-gray-100">
// // //                   <td className="border-b py-2 px-4">{index + 1}</td>
// // //                   <td className="border-b py-2 px-4">{item.name}</td>
// // //                   <td className="border-b py-2 px-4">{item.category}</td>
// // //                   <td className="border-b py-2 px-4">₹{item.price}</td>
// // //                   <td className="border-b py-2 px-4 flex items-center">
// // //                     <button
// // //                       onClick={() => decreaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-l hover:bg-gray-300"
// // //                     >
// // //                       <FaMinus />
// // //                     </button>
// // //                     <span className="px-2">{item.quantity}</span>
// // //                     <button
// // //                       onClick={() => increaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-r hover:bg-gray-300"
// // //                     >
// // //                       <FaPlus />
// // //                     </button>
// // //                   </td>
// // //                   <td className="border-b py-2 px-4">₹{item.price * item.quantity}</td>
// // //                   <td className="border-b py-2 px-4">
// // //                     <button
// // //                       onClick={() => removeFromCart(item.id)}
// // //                       className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
// // //                     >
// // //                       <FaTrash />
// // //                     </button>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //           <div className="mt-4 p-4 bg-gray-100 rounded-lg">
// // //             <div className="flex justify-between mb-2">
// // //               <span>Subtotal:</span>
// // //               <span>₹{subtotal}</span>
// // //             </div>
// // //             <div className="flex justify-between mb-2">
// // //               <span>Delivery Fee:</span>
// // //               <span>₹{deliveryFee}</span>
// // //             </div>
// // //             <div className="flex justify-between font-bold mb-4">
// // //               <span>Total:</span>
// // //               <span>₹{total}</span>
// // //             </div>
// // //             <button
// // //               onClick={handleCheckout}
// // //               className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark"
// // //             >
// // //               Proceed to Checkout
// // //             </button>
// // //           </div>
// // //         </>
// // //       ) : (
// // //         <p>Your cart is empty.</p>
// // //       )}
// // //     </div>
// // //   );
// // // }


// // // import React from 'react';
// // // import { useStore } from '../context/StoreContext';
// // // import { useNavigate } from 'react-router-dom';
// // // import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

// // // export default function Cart() {
// // //   const { state, dispatch } = useStore();
// // //   const navigate = useNavigate();

// // //   const increaseQuantity = (itemId) => {
// // //     dispatch({ type: 'INCREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const decreaseQuantity = (itemId) => {
// // //     dispatch({ type: 'DECREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const removeFromCart = (itemId) => {
// // //     dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
// // //   };

// // //   const calculateSubtotal = () => {
// // //     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
// // //   };

// // //   const deliveryFee = 50; // Example delivery fee
// // //   const subtotal = calculateSubtotal();
// // //   const total = subtotal + deliveryFee;

// // //   const handleCheckout = () => {
// // //     navigate('/checkout');
// // //   };

// // //   return (
// // //     <div className="container mx-auto p-4 min-h-screen bg-pastel-blue">
// // //       <h2 className="text-3xl font-bold mb-6 text-pastel-purple">Cart ({state.cart.length})</h2>
// // //       {state.cart.length > 0 ? (
// // //         <>
// // //           <table className="w-full text-left border-collapse bg-white rounded-lg shadow-lg">
// // //             <thead>
// // //               <tr className="bg-pastel-yellow">
// // //                 <th className="border-b py-2 px-4">#</th>
// // //                 <th className="border-b py-2 px-4">Name</th>
// // //                 <th className="border-b py-2 px-4">Category</th>
// // //                 <th className="border-b py-2 px-4">Price</th>
// // //                 <th className="border-b py-2 px-4">Quantity</th>
// // //                 <th className="border-b py-2 px-4">Total</th>
// // //                 <th className="border-b py-2 px-4">Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {state.cart.map((item, index) => (
// // //                 <tr key={item.id} className="hover:bg-pastel-pink">
// // //                   <td className="border-b py-2 px-4">{index + 1}</td>
// // //                   <td className="border-b py-2 px-4">{item.name}</td>
// // //                   <td className="border-b py-2 px-4">{item.category}</td>
// // //                   <td className="border-b py-2 px-4">₹{item.price}</td>
// // //                   <td className="border-b py-2 px-4 flex items-center">
// // //                     <button
// // //                       onClick={() => decreaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-l hover:bg-gray-300"
// // //                     >
// // //                       <FaMinus />
// // //                     </button>
// // //                     <span className="px-2">{item.quantity}</span>
// // //                     <button
// // //                       onClick={() => increaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-r hover:bg-gray-300"
// // //                     >
// // //                       <FaPlus />
// // //                     </button>
// // //                   </td>
// // //                   <td className="border-b py-2 px-4">₹{item.price * item.quantity}</td>
// // //                   <td className="border-b py-2 px-4">
// // //                     <button
// // //                       onClick={() => removeFromCart(item.id)}
// // //                       className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
// // //                     >
// // //                       <FaTrash />
// // //                     </button>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //           <div className="mt-4 p-4 bg-pastel-green rounded-lg shadow-lg">
// // //             <div className="flex justify-between mb-2">
// // //               <span>Subtotal:</span>
// // //               <span>₹{subtotal}</span>
// // //             </div>
// // //             <div className="flex justify-between mb-2">
// // //               <span>Delivery Fee:</span>
// // //               <span>₹{deliveryFee}</span>
// // //             </div>
// // //             <div className="flex justify-between font-bold mb-4">
// // //               <span>Total:</span>
// // //               <span>₹{total}</span>
// // //             </div>
// // //             <button
// // //               onClick={handleCheckout}
// // //               className="w-full bg-pastel-purple text-white py-2 rounded-lg hover:bg-pastel-purple-dark"
// // //             >
// // //               Proceed to Checkout
// // //             </button>
// // //           </div>
// // //         </>
// // //       ) : (
// // //         <p className="text-pastel-purple">Your cart is empty.</p>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // import React from 'react';
// // // import { useStore } from '../context/StoreContext';
// // // import { useNavigate } from 'react-router-dom';
// // // import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

// // // export default function Cart() {
// // //   const { state, dispatch } = useStore();
// // //   const navigate = useNavigate();

// // //   const increaseQuantity = (itemId) => {
// // //     dispatch({ type: 'INCREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const decreaseQuantity = (itemId) => {
// // //     dispatch({ type: 'DECREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const removeFromCart = (itemId) => {
// // //     dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
// // //   };

// // //   const calculateSubtotal = () => {
// // //     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
// // //   };

// // //   const deliveryFee = 50; // Example delivery fee
// // //   const subtotal = calculateSubtotal();
// // //   const total = subtotal + deliveryFee;

// // //   const handleCheckout = () => {
// // //     navigate('/checkout');
// // //   };

// // //   return (
// // //     <div className="container mx-auto p-4 min-h-screen bg-pastel-blue">
// // //       <h2 className="text-3xl font-bold mb-6 text-pastel-purple">Cart ({state.cart.length})</h2>
// // //       {state.cart.length > 0 ? (
// // //         <>
// // //           <table className="w-full text-left border-collapse bg-white rounded-lg shadow-lg">
// // //             <thead>
// // //               <tr className="bg-pastel-yellow">
// // //                 <th className="border-b py-2 px-4">#</th>
// // //                 <th className="border-b py-2 px-4">Name</th>
// // //                 <th className="border-b py-2 px-4">Category</th>
// // //                 <th className="border-b py-2 px-4">Price</th>
// // //                 <th className="border-b py-2 px-4">Quantity</th>
// // //                 <th className="border-b py-2 px-4">Total</th>
// // //                 <th className="border-b py-2 px-4">Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {state.cart.map((item, index) => (
// // //                 <tr key={item.id} className="hover:bg-pastel-pink">
// // //                   <td className="border-b py-2 px-4">{index + 1}</td>
// // //                   <td className="border-b py-2 px-4">{item.name}</td>
// // //                   <td className="border-b py-2 px-4">{item.category}</td>
// // //                   <td className="border-b py-2 px-4">₹{item.price}</td>
// // //                   <td className="border-b py-2 px-4 flex items-center">
// // //                     <button
// // //                       onClick={() => decreaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-l hover:bg-gray-300"
// // //                     >
// // //                       <FaMinus />
// // //                     </button>
// // //                     <span className="px-2">{item.quantity}</span>
// // //                     <button
// // //                       onClick={() => increaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-r hover:bg-gray-300"
// // //                     >
// // //                       <FaPlus />
// // //                     </button>
// // //                   </td>
// // //                   <td className="border-b py-2 px-4">₹{item.price * item.quantity}</td>
// // //                   <td className="border-b py-2 px-4">
// // //                     <button
// // //                       onClick={() => removeFromCart(item.id)}
// // //                       className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
// // //                     >
// // //                       <FaTrash />
// // //                     </button>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //           <div className="mt-4 p-4 bg-pastel-green rounded-lg shadow-lg">
// // //             <div className="flex justify-between mb-2">
// // //               <span>Subtotal:</span>
// // //               <span>₹{subtotal}</span>
// // //             </div>
// // //             <div className="flex justify-between mb-2">
// // //               <span>Delivery Fee:</span>
// // //               <span>₹{deliveryFee}</span>
// // //             </div>
// // //             <div className="flex justify-between font-bold mb-4">
// // //               <span>Total:</span>
// // //               <span>₹{total}</span>
// // //             </div>
// // //             <button
// // //               onClick={handleCheckout}
// // //               className="w-full bg-pastel-purple text-white py-2 rounded-lg hover:bg-pastel-purple-dark"
// // //             >
// // //               Proceed to Checkout
// // //             </button>
// // //           </div>
// // //         </>
// // //       ) : (
// // //         <p className="text-pastel-purple">Your cart is empty.</p>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // // import React from 'react';
// // // import { useStore } from '../context/StoreContext';
// // // import { useNavigate } from 'react-router-dom';
// // // import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

// // // export default function Cart() {
// // //   const { state, dispatch } = useStore();
// // //   const navigate = useNavigate();

// // //   const increaseQuantity = (itemId) => {
// // //     dispatch({ type: 'INCREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const decreaseQuantity = (itemId) => {
// // //     dispatch({ type: 'DECREASE_QUANTITY', payload: itemId });
// // //   };

// // //   const removeFromCart = (itemId) => {
// // //     dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
// // //   };

// // //   const calculateSubtotal = () => {
// // //     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
// // //   };

// // //   const deliveryFee = 50; // Example delivery fee
// // //   const subtotal = calculateSubtotal();
// // //   const total = subtotal + deliveryFee;

// // //   const handleCheckout = () => {
// // //     navigate('/checkout');
// // //   };

// // //   return (
// // //     <div className="container mx-auto p-4 min-h-screen bg-pastel-blue">
// // //       <h2 className="text-3xl font-bold mb-6 text-pastel-purple">Cart ({state.cart.length})</h2>
// // //       {state.cart.length > 0 ? (
// // //         <>
// // //           <table className="w-full text-left border-collapse bg-white rounded-lg shadow-lg">
// // //             <thead>
// // //               <tr className="bg-pastel-yellow">
// // //                 <th className="border-b py-2 px-4">#</th>
// // //                 <th className="border-b py-2 px-4">Name</th>
// // //                 <th className="border-b py-2 px-4">Category</th>
// // //                 <th className="border-b py-2 px-4">Price</th>
// // //                 <th className="border-b py-2 px-4">Quantity</th>
// // //                 <th className="border-b py-2 px-4">Total</th>
// // //                 <th className="border-b py-2 px-4">Actions</th>
// // //               </tr>
// // //             </thead>
// // //             <tbody>
// // //               {state.cart.map((item, index) => (
// // //                 <tr key={item.id} className="hover:bg-pastel-pink">
// // //                   <td className="border-b py-2 px-4">{index + 1}</td>
// // //                   <td className="border-b py-2 px-4">{item.name}</td>
// // //                   <td className="border-b py-2 px-4">{item.category}</td>
// // //                   <td className="border-b py-2 px-4">₹{item.price}</td>
// // //                   <td className="border-b py-2 px-4 flex items-center">
// // //                     <button
// // //                       onClick={() => decreaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-l hover:bg-gray-300"
// // //                     >
// // //                       <FaMinus />
// // //                     </button>
// // //                     <span className="px-2">{item.quantity}</span>
// // //                     <button
// // //                       onClick={() => increaseQuantity(item.id)}
// // //                       className="px-2 py-1 bg-gray-200 rounded-r hover:bg-gray-300"
// // //                     >
// // //                       <FaPlus />
// // //                     </button>
// // //                   </td>
// // //                   <td className="border-b py-2 px-4">₹{item.price * item.quantity}</td>
// // //                   <td className="border-b py-2 px-4">
// // //                     <button
// // //                       onClick={() => removeFromCart(item.id)}
// // //                       className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
// // //                     >
// // //                       <FaTrash />
// // //                     </button>
// // //                   </td>
// // //                 </tr>
// // //               ))}
// // //             </tbody>
// // //           </table>
// // //           <div className="mt-4 p-4 bg-pastel-green rounded-lg shadow-lg">
// // //             <div className="flex justify-between mb-2">
// // //               <span>Subtotal:</span>
// // //               <span>₹{subtotal}</span>
// // //             </div>
// // //             <div className="flex justify-between mb-2">
// // //               <span>Delivery Fee:</span>
// // //               <span>₹{deliveryFee}</span>
// // //             </div>
// // //             <div className="flex justify-between font-bold mb-4">
// // //               <span>Total:</span>
// // //               <span>₹{total}</span>
// // //             </div>
// // //             <button
// // //               onClick={handleCheckout}
// // //               className="w-full bg-pastel-purple text-white py-2 rounded-lg hover:bg-pastel-purple-dark"
// // //             >
// // //               Proceed to Checkout
// // //             </button>
// // //           </div>
// // //         </>
// // //       ) : (
// // //         <p className="text-pastel-purple">Your cart is empty.</p>
// // //       )}
// // //     </div>
// // //   );
// // // }

// // import React from 'react';
// // import { useStore } from '../context/StoreContext';
// // import { useNavigate } from 'react-router-dom';
// // import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

// // export default function Cart() {
// //   const { state, dispatch } = useStore();
// //   const navigate = useNavigate();

// //   const increaseQuantity = (itemId) => {
// //     dispatch({ type: 'INCREASE_QUANTITY', payload: itemId });
// //   };

// //   const decreaseQuantity = (itemId) => {
// //     dispatch({ type: 'DECREASE_QUANTITY', payload: itemId });
// //   };

// //   const removeFromCart = (itemId) => {
// //     dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
// //   };

// //   const calculateSubtotal = () => {
// //     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
// //   };

// //   const deliveryFee = 50; // Example delivery fee
// //   const subtotal = calculateSubtotal();
// //   const total = subtotal + deliveryFee;

// //   const handleCheckout = () => {
// //     navigate('/checkout');
// //   };

// //   return (
// //     <div className="container mx-auto p-4 min-h-screen bg-pastel-blue">
// //       <h2 className="text-3xl font-bold mb-6 text-pastel-purple">Cart ({state.cart.length})</h2>
// //       {state.cart.length > 0 ? (
// //         <>
// //           <table className="w-full text-left border-collapse bg-white rounded-lg shadow-lg">
// //             <thead>
// //               <tr className="bg-pastel-yellow">
// //                 <th className="border-b py-2 px-4">#</th>
// //                 <th className="border-b py-2 px-4">Name</th>
// //                 <th className="border-b py-2 px-4">Category</th>
// //                 <th className="border-b py-2 px-4">Price</th>
// //                 <th className="border-b py-2 px-4">Quantity</th>
// //                 <th className="border-b py-2 px-4">Total</th>
// //                 <th className="border-b py-2 px-4">Actions</th>
// //               </tr>
// //             </thead>
// //             <tbody>
// //               {state.cart.map((item, index) => (
// //                 <tr key={item.id} className="hover:bg-pastel-pink">
// //                   <td className="border-b py-2 px-4">{index + 1}</td>
// //                   <td className="border-b py-2 px-4">{item.name}</td>
// //                   <td className="border-b py-2 px-4">{item.category}</td>
// //                   <td className="border-b py-2 px-4">₹{item.price}</td>
// //                   <td className="border-b py-2 px-4 flex items-center">
// //                     <button
// //                       onClick={() => decreaseQuantity(item.id)}
// //                       className="px-2 py-1 bg-gray-200 rounded-l hover:bg-gray-300"
// //                     >
// //                       <FaMinus />
// //                     </button>
// //                     <span className="px-2">{item.quantity}</span>
// //                     <button
// //                       onClick={() => increaseQuantity(item.id)}
// //                       className="px-2 py-1 bg-gray-200 rounded-r hover:bg-gray-300"
// //                     >
// //                       <FaPlus />
// //                     </button>
// //                   </td>
// //                   <td className="border-b py-2 px-4">₹{item.price * item.quantity}</td>
// //                   <td className="border-b py-2 px-4">
// //                     <button
// //                       onClick={() => removeFromCart(item.id)}
// //                       className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
// //                     >
// //                       <FaTrash />
// //                     </button>
// //                   </td>
// //                 </tr>
// //               ))}
// //             </tbody>
// //           </table>
// //           <div className="mt-4 p-4 bg-pastel-green rounded-lg shadow-lg">
// //             <div className="flex justify-between mb-2">
// //               <span>Subtotal:</span>
// //               <span>₹{subtotal}</span>
// //             </div>
// //             <div className="flex justify-between mb-2">
// //               <span>Delivery Fee:</span>
// //               <span>₹{deliveryFee}</span>
// //             </div>
// //             <div className="flex justify-between font-bold mb-4">
// //               <span>Total:</span>
// //               <span>₹{total}</span>
// //             </div>
// //             <button
// //               onClick={handleCheckout}
// //               className="w-full bg-pastel-purple text-white py-2 rounded-lg hover:bg-pastel-purple-dark"
// //             >
// //               Proceed to Checkout
// //             </button>
// //           </div>
// //         </>
// //       ) : (
// //         <p className="text-pastel-purple">Your cart is empty.</p>
// //       )}
// //     </div>
// //   );
// // }

// import React from 'react';
// import { useStore } from '../context/StoreContext';
// import { useNavigate } from 'react-router-dom';
// import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

// export default function Cart() {
//   const { state, dispatch } = useStore();
//   const navigate = useNavigate();

//   const increaseQuantity = (itemId) => {
//     dispatch({ type: 'INCREASE_QUANTITY', payload: itemId });
//   };

//   const decreaseQuantity = (itemId) => {
//     dispatch({ type: 'DECREASE_QUANTITY', payload: itemId });
//   };

//   const removeFromCart = (itemId) => {
//     dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
//   };

//   const calculateSubtotal = () => {
//     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
//   };

//   const deliveryFee = 50; // Example delivery fee
//   const subtotal = calculateSubtotal();
//   const total = subtotal + deliveryFee;

//   const handleCheckout = () => {
//     navigate('/checkout');
//   };

//   return (
//     <div className="container mx-auto p-4 min-h-screen bg-pastel-blue">
//       <h2 className="text-3xl font-bold mb-6 text-pastel-purple">Cart ({state.cart.length})</h2>
//       {state.cart.length > 0 ? (
//         <>
//           <table className="w-full text-left border-collapse bg-white rounded-lg shadow-lg">
//             <thead>
//               <tr className="bg-pastel-yellow">
//                 <th className="border-b py-2 px-4">#</th>
//                 <th className="border-b py-2 px-4">Name</th>
//                 <th className="border-b py-2 px-4">Category</th>
//                 <th className="border-b py-2 px-4">Price</th>
//                 <th className="border-b py-2 px-4">Quantity</th>
//                 <th className="border-b py-2 px-4">Total</th>
//                 <th className="border-b py-2 px-4">Actions</th>
//               </tr>
//             </thead>
//             <tbody>
//               {state.cart.map((item, index) => (
//                 <tr key={item.id} className="hover:bg-pastel-pink">
//                   <td className="border-b py-2 px-4">{index + 1}</td>
//                   <td className="border-b py-2 px-4">{item.name}</td>
//                   <td className="border-b py-2 px-4">{item.category}</td>
//                   <td className="border-b py-2 px-4">₹{item.price}</td>
//                   <td className="border-b py-2 px-4 flex items-center">
//                     <button
//                       onClick={() => decreaseQuantity(item.id)}
//                       className="px-2 py-1 bg-gray-200 rounded-l hover:bg-gray-300"
//                     >
//                       <FaMinus />
//                     </button>
//                     <span className="px-2">{item.quantity}</span>
//                     <button
//                       onClick={() => increaseQuantity(item.id)}
//                       className="px-2 py-1 bg-gray-200 rounded-r hover:bg-gray-300"
//                     >
//                       <FaPlus />
//                     </button>
//                   </td>
//                   <td className="border-b py-2 px-4">₹{item.price * item.quantity}</td>
//                   <td className="border-b py-2 px-4">
//                     <button
//                       onClick={() => removeFromCart(item.id)}
//                       className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
//                     >
//                       <FaTrash />
//                     </button>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//           <div className="mt-4 p-4 bg-pastel-green rounded-lg shadow-lg">
//             <div className="flex justify-between mb-2">
//               <span>Subtotal:</span>
//               <span>₹{subtotal}</span>
//             </div>
//             <div className="flex justify-between mb-2">
//               <span>Delivery Fee:</span>
//               <span>₹{deliveryFee}</span>
//             </div>
//             <div className="flex justify-between font-bold mb-4">
//               <span>Total:</span>
//               <span>₹{total}</span>
//             </div>
//             <button
//               onClick={handleCheckout}
//               className="w-full bg-pastel-purple text-white py-2 rounded-lg hover:bg-pastel-purple-dark"
//             >
//               Proceed to Checkout
//             </button>
//           </div>
//         </>
//       ) : (
//         <p className="text-pastel-purple">Your cart is empty.</p>
//       )}
//     </div>
//   );
// }
import React from 'react';
import { useStore } from '../context/StoreContext';
import { useNavigate } from 'react-router-dom';
import { FaPlus, FaMinus, FaTrash } from 'react-icons/fa';

export default function Cart() {
  const { state, dispatch } = useStore();
  const navigate = useNavigate();

  const increaseQuantity = (itemId) => {
    dispatch({ type: 'INCREASE_QUANTITY', payload: itemId });
  };

  const decreaseQuantity = (itemId) => {
    dispatch({ type: 'DECREASE_QUANTITY', payload: itemId });
  };

  const removeFromCart = (itemId) => {
    dispatch({ type: 'REMOVE_FROM_CART', payload: itemId });
  };

  const calculateSubtotal = () => {
    return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const deliveryFee = 50; // Example delivery fee
  const subtotal = calculateSubtotal();
  const total = subtotal + deliveryFee;

  const handleCheckout = () => {
    navigate('/checkout');
  };

  return (
    <div className="container mx-auto p-4 min-h-screen bg-gray-100">
      <h2 className="text-3xl font-bold mb-6 text-gray-800">Cart ({state.cart.length})</h2>
      {state.cart.length > 0 ? (
        <>
          <table className="w-full text-left border-collapse bg-white rounded-lg shadow-lg">
            <thead>
              <tr className="bg-gray-200">
                <th className="border-b py-2 px-4">#</th>
                <th className="border-b py-2 px-4">Name</th>
                <th className="border-b py-2 px-4">Category</th>
                <th className="border-b py-2 px-4">Price</th>
                <th className="border-b py-2 px-4">Quantity</th>
                <th className="border-b py-2 px-4">Total</th>
                <th className="border-b py-2 px-4">Actions</th>
              </tr>
            </thead>
            <tbody>
              {state.cart.map((item, index) => (
                <tr key={item.id} className="hover:bg-gray-100">
                  <td className="border-b py-2 px-4">{index + 1}</td>
                  <td className="border-b py-2 px-4">{item.name}</td>
                  <td className="border-b py-2 px-4">{item.category}</td>
                  <td className="border-b py-2 px-4">₹{item.price}</td>
                  <td className="border-b py-2 px-4 flex items-center">
                    <button
                      onClick={() => decreaseQuantity(item.id)}
                      className="px-2 py-1 bg-gray-300 rounded-l hover:bg-gray-400"
                    >
                      <FaMinus />
                    </button>
                    <span className="px-2">{item.quantity}</span>
                    <button
                      onClick={() => increaseQuantity(item.id)}
                      className="px-2 py-1 bg-gray-300 rounded-r hover:bg-gray-400"
                    >
                      <FaPlus />
                    </button>
                  </td>
                  <td className="border-b py-2 px-4">₹{item.price * item.quantity}</td>
                  <td className="border-b py-2 px-4">
                    <button
                      onClick={() => removeFromCart(item.id)}
                      className="px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      <FaTrash />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="mt-4 p-4 bg-gray-200 rounded-lg shadow-lg">
            <div className="flex justify-between mb-2">
              <span>Subtotal:</span>
              <span>₹{subtotal}</span>
            </div>
            <div className="flex justify-between mb-2">
              <span>Delivery Fee:</span>
              <span>₹{deliveryFee}</span>
            </div>
            <div className="flex justify-between font-bold mb-4">
              <span>Total:</span>
              <span>₹{total}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      ) : (
        <p className="text-gray-800">Your cart is empty.</p>
      )}
    </div>
  );
}