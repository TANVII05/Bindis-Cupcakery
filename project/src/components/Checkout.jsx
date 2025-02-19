// import React from 'react';

// export default function Checkout() {
//   return (
//     <div className="container mx-auto p-4">
//       <h2 className="text-2xl font-bold mb-4">Checkout</h2>
//       <p>Checkout process goes here...</p>
//     </div>
//   );
// }

// import React, { useState } from 'react';
// import { useStore } from '../context/StoreContext';

// export default function Checkout() {
//   const { state } = useStore();
//   const [form, setForm] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     street: '',
//     city: '',
//     state: '',
//     zip: '',
//     country: '',
//     phone: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm({
//       ...form,
//       [name]: value,
//     });
//   };

//   const calculateSubtotal = () => {
//     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
//   };

//   const deliveryFee = 50; // Example delivery fee
//   const subtotal = calculateSubtotal();
//   const total = subtotal + deliveryFee;

//   const handleProceedToPayment = () => {
//     // Handle proceed to payment logic here
//     console.log('Proceed to payment');
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h2 className="text-2xl font-bold mb-4">Checkout</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         <div>
//           <h3 className="text-xl font-semibold mb-4">Delivery Information</h3>
//           <form>
//             <div className="mb-4">
//               <label htmlFor="firstName" className="block text-gray-700">First Name</label>
//               <input
//                 type="text"
//                 id="firstName"
//                 name="firstName"
//                 value={form.firstName}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="lastName" className="block text-gray-700">Last Name</label>
//               <input
//                 type="text"
//                 id="lastName"
//                 name="lastName"
//                 value={form.lastName}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="email" className="block text-gray-700">Email Address</label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="street" className="block text-gray-700">Street</label>
//               <input
//                 type="text"
//                 id="street"
//                 name="street"
//                 value={form.street}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="city" className="block text-gray-700">City</label>
//               <input
//                 type="text"
//                 id="city"
//                 name="city"
//                 value={form.city}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="state" className="block text-gray-700">State</label>
//               <input
//                 type="text"
//                 id="state"
//                 name="state"
//                 value={form.state}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="zip" className="block text-gray-700">Zip Code</label>
//               <input
//                 type="text"
//                 id="zip"
//                 name="zip"
//                 value={form.zip}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="country" className="block text-gray-700">Country</label>
//               <input
//                 type="text"
//                 id="country"
//                 name="country"
//                 value={form.country}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="phone" className="block text-gray-700">Phone</label>
//               <input
//                 type="text"
//                 id="phone"
//                 name="phone"
//                 value={form.phone}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//           </form>
//         </div>
//         <div>
//           <h3 className="text-xl font-semibold mb-4">Cart Totals</h3>
//           <div className="bg-gray-100 p-4 rounded-lg shadow-lg">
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
//               onClick={handleProceedToPayment}
//               className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark"
//             >
//               Proceed to Payment
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useState } from 'react';
// import { useStore } from '../context/StoreContext';

// export default function Checkout() {
//   const { state } = useStore();
//   const [form, setForm] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     street: '',
//     city: '',
//     state: '',
//     zip: '',
//     country: '',
//     phone: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm({
//       ...form,
//       [name]: value,
//     });
//   };

//   const calculateSubtotal = () => {
//     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
//   };

//   const deliveryFee = 50; // Example delivery fee
//   const subtotal = calculateSubtotal();
//   const total = subtotal + deliveryFee;

//   const handleProceedToPayment = () => {
//     // Handle proceed to payment logic here
//     console.log('Proceed to payment');
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h2 className="text-2xl font-bold mb-4">Checkout</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         <div>
//           <h3 className="text-xl font-semibold mb-4">Delivery Information</h3>
//           <form>
//             <div className="mb-4">
//               <label htmlFor="firstName" className="block text-gray-700">First Name</label>
//               <input
//                 type="text"
//                 id="firstName"
//                 name="firstName"
//                 value={form.firstName}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="lastName" className="block text-gray-700">Last Name</label>
//               <input
//                 type="text"
//                 id="lastName"
//                 name="lastName"
//                 value={form.lastName}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="email" className="block text-gray-700">Email Address</label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="street" className="block text-gray-700">Street</label>
//               <input
//                 type="text"
//                 id="street"
//                 name="street"
//                 value={form.street}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="city" className="block text-gray-700">City</label>
//               <input
//                 type="text"
//                 id="city"
//                 name="city"
//                 value={form.city}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="state" className="block text-gray-700">State</label>
//               <input
//                 type="text"
//                 id="state"
//                 name="state"
//                 value={form.state}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="zip" className="block text-gray-700">Zip Code</label>
//               <input
//                 type="text"
//                 id="zip"
//                 name="zip"
//                 value={form.zip}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="country" className="block text-gray-700">Country</label>
//               <input
//                 type="text"
//                 id="country"
//                 name="country"
//                 value={form.country}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div className="mb-4">
//               <label htmlFor="phone" className="block text-gray-700">Phone</label>
//               <input
//                 type="text"
//                 id="phone"
//                 name="phone"
//                 value={form.phone}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//           </form>
//         </div>
//         <div>
//           <h3 className="text-xl font-semibold mb-4">Cart Totals</h3>
//           <div className="bg-gray-100 p-4 rounded-lg shadow-lg">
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
//               onClick={handleProceedToPayment}
//               className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark"
//             >
//               Proceed to Payment
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useState } from 'react';
// import { useStore } from '../context/StoreContext';

// export default function Checkout() {
//   const { state } = useStore();
//   const [form, setForm] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     street: '',
//     city: '',
//     state: '',
//     zip: '',
//     country: '',
//     phone: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm({
//       ...form,
//       [name]: value,
//     });
//   };

//   const calculateSubtotal = () => {
//     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
//   };

//   const deliveryFee = 50; // Example delivery fee
//   const subtotal = calculateSubtotal();
//   const total = subtotal + deliveryFee;

//   const handleProceedToPayment = () => {
//     // Handle proceed to payment logic here
//     console.log('Proceed to payment');
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h2 className="text-2xl font-bold mb-4">Checkout</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         <div>
//           <h3 className="text-xl font-semibold mb-4">Delivery Information</h3>
//           <form className="space-y-4">
//             <div>
//               <label htmlFor="firstName" className="block text-gray-700">First Name</label>
//               <input
//                 type="text"
//                 id="firstName"
//                 name="firstName"
//                 value={form.firstName}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="lastName" className="block text-gray-700">Last Name</label>
//               <input
//                 type="text"
//                 id="lastName"
//                 name="lastName"
//                 value={form.lastName}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="email" className="block text-gray-700">Email Address</label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="street" className="block text-gray-700">Street</label>
//               <input
//                 type="text"
//                 id="street"
//                 name="street"
//                 value={form.street}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="city" className="block text-gray-700">City</label>
//               <input
//                 type="text"
//                 id="city"
//                 name="city"
//                 value={form.city}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="state" className="block text-gray-700">State</label>
//               <input
//                 type="text"
//                 id="state"
//                 name="state"
//                 value={form.state}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="zip" className="block text-gray-700">Zip Code</label>
//               <input
//                 type="text"
//                 id="zip"
//                 name="zip"
//                 value={form.zip}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="country" className="block text-gray-700">Country</label>
//               <input
//                 type="text"
//                 id="country"
//                 name="country"
//                 value={form.country}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="phone" className="block text-gray-700">Phone</label>
//               <input
//                 type="text"
//                 id="phone"
//                 name="phone"
//                 value={form.phone}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//           </form>
//         </div>
//         <div>
//           <h3 className="text-xl font-semibold mb-4">Cart Totals</h3>
//           <div className="bg-gray-100 p-4 rounded-lg shadow-lg">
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
//               onClick={handleProceedToPayment}
//               className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark"
//             >
//               Proceed to Payment
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useState } from 'react';
// import { useStore } from '../context/StoreContext';

// export default function Checkout() {
//   const { state } = useStore();
//   const [form, setForm] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     street: '',
//     city: '',
//     state: '',
//     zip: '',
//     country: '',
//     phone: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm({
//       ...form,
//       [name]: value,
//     });
//   };

//   const calculateSubtotal = () => {
//     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
//   };

//   const deliveryFee = 50; // Example delivery fee
//   const subtotal = calculateSubtotal();
//   const total = subtotal + deliveryFee;

//   const handleProceedToPayment = () => {
//     // Handle proceed to payment logic here
//     console.log('Proceed to payment');
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h2 className="text-2xl font-bold mb-4">Checkout</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         <div>
//           <h3 className="text-xl font-semibold mb-4">Delivery Information</h3>
//           <form className="space-y-4">
//             <div>
//               <label htmlFor="firstName" className="block text-gray-700">First Name</label>
//               <input
//                 type="text"
//                 id="firstName"
//                 name="firstName"
//                 value={form.firstName}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="lastName" className="block text-gray-700">Last Name</label>
//               <input
//                 type="text"
//                 id="lastName"
//                 name="lastName"
//                 value={form.lastName}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="email" className="block text-gray-700">Email Address</label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="street" className="block text-gray-700">Street</label>
//               <input
//                 type="text"
//                 id="street"
//                 name="street"
//                 value={form.street}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="city" className="block text-gray-700">City</label>
//               <input
//                 type="text"
//                 id="city"
//                 name="city"
//                 value={form.city}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="state" className="block text-gray-700">State</label>
//               <input
//                 type="text"
//                 id="state"
//                 name="state"
//                 value={form.state}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="zip" className="block text-gray-700">Zip Code</label>
//               <input
//                 type="text"
//                 id="zip"
//                 name="zip"
//                 value={form.zip}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="country" className="block text-gray-700">Country</label>
//               <input
//                 type="text"
//                 id="country"
//                 name="country"
//                 value={form.country}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="phone" className="block text-gray-700">Phone</label>
//               <input
//                 type="text"
//                 id="phone"
//                 name="phone"
//                 value={form.phone}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//           </form>
//         </div>
//         <div>
//           <h3 className="text-xl font-semibold mb-4">Cart Totals</h3>
//           <div className="bg-gray-100 p-4 rounded-lg shadow-lg">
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
//               onClick={handleProceedToPayment}
//               className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark"
//             >
//               Proceed to Payment
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

// import React, { useState } from 'react';
// import { useStore } from '../context/StoreContext';

// export default function Checkout() {
//   const { state } = useStore();
//   const [form, setForm] = useState({
//     firstName: '',
//     lastName: '',
//     email: '',
//     street: '',
//     city: '',
//     state: '',
//     zip: '',
//     country: '',
//     phone: '',
//   });

//   const handleChange = (e) => {
//     const { name, value } = e.target;
//     setForm({
//       ...form,
//       [name]: value,
//     });
//   };

//   const calculateSubtotal = () => {
//     return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
//   };

//   const deliveryFee = 50; // Example delivery fee
//   const subtotal = calculateSubtotal();
//   const total = subtotal + deliveryFee;

//   const handleProceedToPayment = () => {
//     // Handle proceed to payment logic here
//     console.log('Proceed to payment');
//   };

//   return (
//     <div className="container mx-auto p-4">
//       <h2 className="text-2xl font-bold mb-4">Checkout</h2>
//       <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
//         <div>
//           <h3 className="text-xl font-semibold mb-4">Delivery Information</h3>
//           <form className="space-y-4">
//             <div>
//               <label htmlFor="firstName" className="block text-gray-700">First Name</label>
//               <input
//                 type="text"
//                 id="firstName"
//                 name="firstName"
//                 value={form.firstName}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="lastName" className="block text-gray-700">Last Name</label>
//               <input
//                 type="text"
//                 id="lastName"
//                 name="lastName"
//                 value={form.lastName}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="email" className="block text-gray-700">Email Address</label>
//               <input
//                 type="email"
//                 id="email"
//                 name="email"
//                 value={form.email}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="street" className="block text-gray-700">Street</label>
//               <input
//                 type="text"
//                 id="street"
//                 name="street"
//                 value={form.street}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="city" className="block text-gray-700">City</label>
//               <input
//                 type="text"
//                 id="city"
//                 name="city"
//                 value={form.city}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="state" className="block text-gray-700">State</label>
//               <input
//                 type="text"
//                 id="state"
//                 name="state"
//                 value={form.state}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="zip" className="block text-gray-700">Zip Code</label>
//               <input
//                 type="text"
//                 id="zip"
//                 name="zip"
//                 value={form.zip}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="country" className="block text-gray-700">Country</label>
//               <input
//                 type="text"
//                 id="country"
//                 name="country"
//                 value={form.country}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//             <div>
//               <label htmlFor="phone" className="block text-gray-700">Phone</label>
//               <input
//                 type="text"
//                 id="phone"
//                 name="phone"
//                 value={form.phone}
//                 onChange={handleChange}
//                 className="border rounded-lg p-2 w-full"
//               />
//             </div>
//           </form>
//         </div>
//         <div>
//           <h3 className="text-xl font-semibold mb-4">Cart Totals</h3>
//           <div className="bg-gray-100 p-4 rounded-lg shadow-lg">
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
//               onClick={handleProceedToPayment}
//               className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark"
//             >
//               Proceed to Payment
//             </button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }

import React, { useState } from 'react';
import { useStore } from '../context/StoreContext';

export default function Checkout() {
  const { state } = useStore();
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    street: '',
    city: '',
    state: '',
    zip: '',
    country: '',
    phone: '',
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm({
      ...form,
      [name]: value,
    });
  };

  const calculateSubtotal = () => {
    return state.cart.reduce((total, item) => total + item.price * item.quantity, 0);
  };

  const deliveryFee = 50; // Example delivery fee
  const subtotal = calculateSubtotal();
  const total = subtotal + deliveryFee;

  const handleProceedToPayment = () => {
    // Handle proceed to payment logic here
    console.log('Proceed to payment');
  };

  return (
    <div className="container mx-auto p-4">
      <h2 className="text-2xl font-bold mb-4">Checkout</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div>
          <h3 className="text-xl font-semibold mb-4">Delivery Information</h3>
          <form className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label htmlFor="firstName" className="block text-gray-700">First Name</label>
              <input
                type="text"
                id="firstName"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-gray-700">Last Name</label>
              <input
                type="text"
                id="lastName"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
            </div>
            <div>
              <label htmlFor="email" className="block text-gray-700">Email Address</label>
              <input
                type="email"
                id="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
            </div>
            <div>
              <label htmlFor="street" className="block text-gray-700">Street</label>
              <input
                type="text"
                id="street"
                name="street"
                value={form.street}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
            </div>
            <div>
              <label htmlFor="city" className="block text-gray-700">City</label>
              <input
                type="text"
                id="city"
                name="city"
                value={form.city}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
            </div>
            <div>
              <label htmlFor="state" className="block text-gray-700">State</label>
              <input
                type="text"
                id="state"
                name="state"
                value={form.state}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
            </div>
            <div>
              <label htmlFor="zip" className="block text-gray-700">Zip Code</label>
              <input
                type="text"
                id="zip"
                name="zip"
                value={form.zip}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
            </div>
            <div>
              <label htmlFor="country" className="block text-gray-700">Country</label>
              <input
                type="text"
                id="country"
                name="country"
                value={form.country}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
            </div>
            <div>
              <label htmlFor="phone" className="block text-gray-700">Phone</label>
              <input
                type="text"
                id="phone"
                name="phone"
                value={form.phone}
                onChange={handleChange}
                className="border rounded-lg p-2 w-full"
              />
            </div>
          </form>
        </div>
        <div>
          <h3 className="text-xl font-semibold mb-4">Cart Totals</h3>
          <div className="bg-gray-100 p-4 rounded-lg shadow-lg">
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
              onClick={handleProceedToPayment}
              className="w-full bg-primary text-white py-2 rounded-lg hover:bg-primary-dark"
            >
              Proceed to Payment
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}