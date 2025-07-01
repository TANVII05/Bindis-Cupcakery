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