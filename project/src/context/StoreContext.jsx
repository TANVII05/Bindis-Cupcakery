// // import { createContext, useContext, useReducer } from 'react';

// // // Initial state
// // const initialState = {
// //   items: [],
// //   cart: [],
// //   user: null,
// // };

// // // Reducer function to manage state updates
// // const reducer = (state, action) => {
// //   switch (action.type) {
// //     case 'SET_ITEMS':
// //       return { ...state, items: action.payload };
// //     case 'ADD_TO_CART':
// //       return { ...state, cart: [...state.cart, action.payload] };
// //     case 'REMOVE_FROM_CART':
// //       return { ...state, cart: state.cart.filter(item => item.id !== action.payload) };
// //     case 'SET_USER':
// //       return { ...state, user: action.payload };
// //     default:
// //       return state;
// //   }
// // };

// // // Create context
// // const StoreContext = createContext();

// // // Context provider component
// // export const StoreProvider = ({ children }) => {
// //   const [state, dispatch] = useReducer(reducer, initialState);

// //   return (
// //     <StoreContext.Provider value={{ state, dispatch }}>
// //       {children}
// //     </StoreContext.Provider>
// //   );
// // };

// // // Custom hook to use the store context
// // export const useStore = () => useContext(StoreContext);

// // 

// // import { createContext, useContext, useReducer } from 'react';

// // // Initial state
// // const initialState = {
// //   items: [
// //     { id: 1, name: 'Belgium Chocolate Cake', description: 'Delicious Belgium chocolate cake', price: 500, oldPrice: 600, image: '/images/cakes/belgium.jpg' },
// //     { id: 2, name: 'Strawberry Cake', description: 'Fresh strawberry cake', price: 500, oldPrice: 600, image: '/images/cakes/strawb.jpg' },
// //     { id: 3, name: 'Butterscotch Cake', description: 'Rich butterscotch cake', price: 500, oldPrice: 600, image: '/images/cakes/butterscotch.jpg' },
// //     { id: 4, name: 'Black Forest Cake', description: 'Classic black forest cake', price: 500, oldPrice: 600, image: '/images/cakes/black.jpg' },
// //     { id: 5, name: 'Royal Chocolate Cake', description: 'Royal chocolate cake', price: 500, oldPrice: 600, image: '/images/cakes/royalcake (2).jpg' },
// //     { id: 6, name: 'Chocolate Mousse', description: 'Rich chocolate mousse', price: 180, oldPrice: 200, image: '/images/jars/choco.jpg' },
// //     { id: 7, name: 'Strawberry Mousse', description: 'Fresh strawberry mousse', price: 180, oldPrice: 200, image: '/images/jars/straw.jpg' },
// //     { id: 8, name: 'Chocomocha Mousse', description: 'Chocolate and mocha mousse', price: 180, oldPrice: 200, image: '/images/jars/mocha.jpg' },
// //     { id: 9, name: 'Royal Chocolate Mousse', description: 'Royal chocolate mousse', price: 180, oldPrice: 200, image: '/images/jars/royalchoco.jpg' },
// //     { id: 10, name: 'Tiramisu Jar', description: 'Classic tiramisu in a jar', price: 200, oldPrice: 220, image: '/images/jars/tiramisu.jpg' },
// //     { id: 11, name: 'Chocolate Cake Pops', description: 'Chocolate cake pops', price: 40, oldPrice: 50, image: '/images/pops/chocolate.jpg' },
// //     { id: 12, name: 'Red Velvet Cake Pops', description: 'Red velvet cake pops', price: 50, oldPrice: 60, image: '/images/pops/Red.jpg' },
// //     { id: 13, name: 'Brownie Cake Pops', description: 'Brownie cake pops', price: 50, oldPrice: 60, image: '/images/pops/Brownie.jpg' },
// //     { id: 14, name: 'Vanilla Cake Pops', description: 'Vanilla cake pops', price: 40, oldPrice: 50, image: '/images/pops/vanilla.jpg' },
// //     { id: 15, name: 'Royal Chocolate Cheesecake', description: 'Royal chocolate cheesecake', price: 900, oldPrice: 1000, image: '/images/cheesecakes/Royal.jpg' },
// //     { id: 16, name: 'Cookie and Cream', description: 'Cookie and cream cheesecake', price: 950, oldPrice: 1050, image: '/images/cheesecakes/Cookies.jpg' },
// //     { id: 17, name: 'Chocomint', description: 'Chocomint cheesecake', price: 80, oldPrice: 100, image: '/images/cheesecakes/mint.jpg' },
// //     { id: 18, name: 'Strawberry Cheesecake', description: 'Strawberry cheesecake', price: 950, oldPrice: 1050, image: '/images/cheesecakes/strawberry.jpg' },
// //     { id: 19, name: 'Blueberry', description: 'Blueberry cheesecake', price: 80, oldPrice: 100, image: '/images/cheesecakes/blueberry.jpg' },
// //     { id: 20, name: 'Strawberry Icecream', description: 'Strawberry ice cream', price: 120, oldPrice: 150, image: '/images/icecream/strawbe.jpg' },
// //     { id: 21, name: 'Chocolate Icecream', description: 'Chocolate ice cream', price: 120, oldPrice: 150, image: '/images/icecream/chocol.jpg' },
// //     { id: 22, name: 'Butterscotch Icecream', description: 'Butterscotch ice cream', price: 120, oldPrice: 150, image: '/images/icecream/butt.jpg' },
// //     { id: 23, name: 'Coffee Icecream', description: 'Coffee ice cream', price: 120, oldPrice: 150, image: '/images/icecream/coffee (2).jpg' },
// //     { id: 24, name: 'Orange Icecream', description: 'Orange ice cream', price: 120, oldPrice: 150, image: '/images/icecream/orange.jpg' },
// //     { id: 25, name: 'Milky Choco Donut', description: 'Milky choco donut', price: 60, oldPrice: 80, image: '/images/donut/milky.jpg' },
// //     { id: 26, name: 'Rainbow Suprise Donut', description: 'Rainbow surprise donut', price: 70, oldPrice: 90, image: '/images/donut/rainbow.jpg' },
// //     { id: 27, name: 'Salted Caramel Donut', description: 'Salted caramel donut', price: 80, oldPrice: 100, image: '/images/donut/caramel.jpg' },
// //     { id: 28, name: 'Rose Pistachio Donut', description: 'Rose pistachio donut', price: 60, oldPrice: 80, image: '/images/donut/rose.jpg' },
// //     { id: 29, name: 'Blueberry Donut', description: 'Blueberry donut', price: 60, oldPrice: 80, image: '/images/donut/blue.jpg' },
// //     { id: 30, name: 'Butter Cookies', description: 'Butter cookies', price: 30, oldPrice: 40, image: '/images/cookies/butter.jpg' },
// //     { id: 31, name: 'Chocolate Chip Cookies', description: 'Chocolate chip cookies', price: 30, oldPrice: 40, image: '/images/cookies/chip.jpg' },
// //     { id: 32, name: 'JimJam Cookies', description: 'JimJam cookies', price: 25, oldPrice: 35, image: '/images/cookies/jimjam.jpg' },
// //     { id: 33, name: 'Kitkat Cookies', description: 'Kitkat cookies', price: 35, oldPrice: 45, image: '/images/cookies/kitkat.jpg' },
// //     { id: 34, name: 'Red Velvet Cookies', description: 'Red velvet cookies', price: 30, oldPrice: 40, image: '/images/cookies/velv.jpg' },
// //     { id: 35, name: 'Paan Praline Truffle', description: 'Paan praline truffle', price: 40, oldPrice: 50, image: '/images/balls/paan.jpeg' },
// //     { id: 36, name: 'Cream Cheese Truffle', description: 'Cream cheese truffle', price: 40, oldPrice: 50, image: '/images/balls/creme.jpg' },
// //     { id: 37, name: 'Dark Chocolate Walnut Truffle', description: 'Dark chocolate walnut truffle', price: 45, oldPrice: 55, image: '/images/balls/dark.jpeg' },
// //     { id: 38, name: 'Pistachia Marzipan Truffle', description: 'Pistachia marzipan truffle', price: 50, oldPrice: 60, image: '/images/balls/mazripan.jpeg' },
// //     { id: 39, name: 'Rose Cranberry Truffle', description: 'Rose cranberry truffle', price: 40, oldPrice: 50, image: '/images/balls/rasberry.jpeg' },
// //     { id: 40, name: 'Rasmalai Fudge', description: 'Rasmalai fudge', price: 300, oldPrice: 350, image: '/images/fudge/rasmalai (2).jpg' },
// //     { id: 41, name: 'Biscoff Fudge', description: 'Biscoff fudge', price: 300, oldPrice: 350, image: '/images/fudge/biscoff.jpg' },
// //     { id: 42, name: 'Chocomint Fudge', description: 'Chocomint fudge', price: 300, oldPrice: 350, image: '/images/fudge/chochomint.jpg' },
// //     { id: 43, name: 'Cookies and Creme Fudge', description: 'Cookies and creme fudge', price: 350, oldPrice: 400, image: '/images/fudge/oreo.jpg' },
// //     { id: 44, name: 'Brazilian Fudge', description: 'Brazilian fudge', price: 300, oldPrice: 350, image: '/images/fudge/brazilian.jpg' },
// //     { id: 45, name: 'Classic Brownie', description: 'Classic brownie', price: 80, oldPrice: 100, image: '/images/brownie/plain.jpg' },
// //     { id: 46, name: 'Chocolate Walnut Brownie', description: 'Chocolate walnut brownie', price: 100, oldPrice: 120, image: '/images/brownie/walnut.jpg' },
// //     { id: 47, name: 'Chocolate Almond Brownie', description: 'Chocolate almond brownie', price: 90, oldPrice: 110, image: '/images/brownie/almond.jpg' },
// //     { id: 48, name: 'Mocha Brownie', description: 'Mocha brownie', price: 90, oldPrice: 110, image: '/images/brownie/mocha2.jpg' },
// //     { id: 49, name: 'Brondie Brownie', description: 'Brondie brownie', price: 90, oldPrice: 110, image: '/images/brownie/brondie.jpg' },
// //   ],
// //   cart: [],
// //   user: null,
// // };

// // // Reducer function to manage state updates
// // const reducer = (state, action) => {
// //   switch (action.type) {
// //     case 'SET_ITEMS':
// //       return { ...state, items: action.payload };
// //     case 'ADD_TO_CART':
// //       return { ...state, cart: [...state.cart, action.payload] };
// //     case 'REMOVE_FROM_CART':
// //       return { ...state, cart: state.cart.filter(item => item.id !== action.payload) };
// //     case 'SET_USER':
// //       return { ...state, user: action.payload };
// //     default:
// //       return state;
// //   }
// // };

// // // Create context
// // const StoreContext = createContext();

// // // Context provider component
// // export const StoreProvider = ({ children }) => {
// //   const [state, dispatch] = useReducer(reducer, initialState);

// //   return (
// //     <StoreContext.Provider value={{ state, dispatch }}>
// //       {children}
// //     </StoreContext.Provider>
// //   );
// // };

// // // Custom hook to use the store context
// // export const useStore = () => useContext(StoreContext);

// // import { createContext, useContext, useReducer } from 'react';

// // // Initial state
// // const initialState = {
// //   items: [
// //     { id: 1, name: 'Belgium Chocolate Cake', description: 'Delicious Belgium chocolate cake', price: 500, oldPrice: 600, image: '/images/cakes/belgium.jpg' },
// //     { id: 2, name: 'Strawberry Cake', description: 'Fresh strawberry cake', price: 500, oldPrice: 600, image: '/images/cakes/strawb.jpg' },
// //     { id: 3, name: 'Butterscotch Cake', description: 'Rich butterscotch cake', price: 500, oldPrice: 600, image: '/images/cakes/butterscotch.jpg' },
// //     { id: 4, name: 'Black Forest Cake', description: 'Classic black forest cake', price: 500, oldPrice: 600, image: '/images/cakes/black.jpg' },
// //     { id: 5, name: 'Royal Chocolate Cake', description: 'Royal chocolate cake', price: 500, oldPrice: 600, image: '/images/cakes/royalcake (2).jpg' },
// //     { id: 6, name: 'Chocolate Mousse', description: 'Rich chocolate mousse', price: 180, oldPrice: 200, image: '/images/jars/choco.jpg' },
// //     { id: 7, name: 'Strawberry Mousse', description: 'Fresh strawberry mousse', price: 180, oldPrice: 200, image: '/images/jars/straw.jpg' },
// //     { id: 8, name: 'Chocomocha Mousse', description: 'Chocolate and mocha mousse', price: 180, oldPrice: 200, image: '/images/jars/mocha.jpg' },
// //     { id: 9, name: 'Royal Chocolate Mousse', description: 'Royal chocolate mousse', price: 180, oldPrice: 200, image: '/images/jars/royalchoco.jpg' },
// //     { id: 10, name: 'Tiramisu Jar', description: 'Classic tiramisu in a jar', price: 200, oldPrice: 220, image: '/images/jars/tiramisu.jpg' },
// //     { id: 11, name: 'Chocolate Cake Pops', description: 'Chocolate cake pops', price: 40, oldPrice: 50, image: '/images/pops/chocolate.jpg' },
// //     { id: 12, name: 'Red Velvet Cake Pops', description: 'Red velvet cake pops', price: 50, oldPrice: 60, image: '/images/pops/Red.jpg' },
// //     { id: 13, name: 'Brownie Cake Pops', description: 'Brownie cake pops', price: 50, oldPrice: 60, image: '/images/pops/Brownie.jpg' },
// //     { id: 14, name: 'Vanilla Cake Pops', description: 'Vanilla cake pops', price: 40, oldPrice: 50, image: '/images/pops/vanilla.jpg' },
// //     { id: 15, name: 'Royal Chocolate Cheesecake', description: 'Royal chocolate cheesecake', price: 900, oldPrice: 1000, image: '/images/cheesecakes/Royal.jpg' },
// //     { id: 16, name: 'Cookie and Cream', description: 'Cookie and cream cheesecake', price: 950, oldPrice: 1050, image: '/images/cheesecakes/Cookies.jpg' },
// //     { id: 17, name: 'Chocomint', description: 'Chocomint cheesecake', price: 80, oldPrice: 100, image: '/images/cheesecakes/mint.jpg' },
// //     { id: 18, name: 'Strawberry Cheesecake', description: 'Strawberry cheesecake', price: 950, oldPrice: 1050, image: '/images/cheesecakes/strawberry.jpg' },
// //     { id: 19, name: 'Blueberry', description: 'Blueberry cheesecake', price: 80, oldPrice: 100, image: '/images/cheesecakes/blueberry.jpg' },
// //     { id: 20, name: 'Strawberry Icecream', description: 'Strawberry ice cream', price: 120, oldPrice: 150, image: '/images/icecream/strawbe.jpg' },
// //     { id: 21, name: 'Chocolate Icecream', description: 'Chocolate ice cream', price: 120, oldPrice: 150, image: '/images/icecream/chocol.jpg' },
// //     { id: 22, name: 'Butterscotch Icecream', description: 'Butterscotch ice cream', price: 120, oldPrice: 150, image: '/images/icecream/butt.jpg' },
// //     { id: 23, name: 'Coffee Icecream', description: 'Coffee ice cream', price: 120, oldPrice: 150, image: '/images/icecream/coffee (2).jpg' },
// //     { id: 24, name: 'Orange Icecream', description: 'Orange ice cream', price: 120, oldPrice: 150, image: '/images/icecream/orange.jpg' },
// //     { id: 25, name: 'Milky Choco Donut', description: 'Milky choco donut', price: 60, oldPrice: 80, image: '/images/donut/milky.jpg' },
// //     { id: 26, name: 'Rainbow Suprise Donut', description: 'Rainbow surprise donut', price: 70, oldPrice: 90, image: '/images/donut/rainbow.jpg' },
// //     { id: 27, name: 'Salted Caramel Donut', description: 'Salted caramel donut', price: 80, oldPrice: 100, image: '/images/donut/caramel.jpg' },
// //     { id: 28, name: 'Rose Pistachio Donut', description: 'Rose pistachio donut', price: 60, oldPrice: 80, image: '/images/donut/rose.jpg' },
// //     { id: 29, name: 'Blueberry Donut', description: 'Blueberry donut', price: 60, oldPrice: 80, image: '/images/donut/blue.jpg' },
// //     { id: 30, name: 'Butter Cookies', description: 'Butter cookies', price: 30, oldPrice: 40, image: '/images/cookies/butter.jpg' },
// //     { id: 31, name: 'Chocolate Chip Cookies', description: 'Chocolate chip cookies', price: 30, oldPrice: 40, image: '/images/cookies/chip.jpg' },
// //     { id: 32, name: 'JimJam Cookies', description: 'JimJam cookies', price: 25, oldPrice: 35, image: '/images/cookies/jimjam.jpg' },
// //     { id: 33, name: 'Kitkat Cookies', description: 'Kitkat cookies', price: 35, oldPrice: 45, image: '/images/cookies/kitkat.jpg' },
// //     { id: 34, name: 'Red Velvet Cookies', description: 'Red velvet cookies', price: 30, oldPrice: 40, image: '/images/cookies/velv.jpg' },
// //     { id: 35, name: 'Paan Praline Truffle', description: 'Paan praline truffle', price: 40, oldPrice: 50, image: '/images/balls/paan.jpeg' },
// //     { id: 36, name: 'Cream Cheese Truffle', description: 'Cream cheese truffle', price: 40, oldPrice: 50, image: '/images/balls/creme.jpg' },
// //     { id: 37, name: 'Dark Chocolate Walnut Truffle', description: 'Dark chocolate walnut truffle', price: 45, oldPrice: 55, image: '/images/balls/dark.jpeg' },
// //     { id: 38, name: 'Pistachia Marzipan Truffle', description: 'Pistachia marzipan truffle', price: 50, oldPrice: 60, image: '/images/balls/mazripan.jpeg' },
// //     { id: 39, name: 'Rose Cranberry Truffle', description: 'Rose cranberry truffle', price: 40, oldPrice: 50, image: '/images/balls/rasberry.jpeg' },
// //     { id: 40, name: 'Rasmalai Fudge', description: 'Rasmalai fudge', price: 300, oldPrice: 350, image: '/images/fudge/rasmalai (2).jpg' },
// //     { id: 41, name: 'Biscoff Fudge', description: 'Biscoff fudge', price: 300, oldPrice: 350, image: '/images/fudge/biscoff.jpg' },
// //     { id: 42, name: 'Chocomint Fudge', description: 'Chocomint fudge', price: 300, oldPrice: 350, image: '/images/fudge/chochomint.jpg' },
// //     { id: 43, name: 'Cookies and Creme Fudge', description: 'Cookies and creme fudge', price: 350, oldPrice: 400, image: '/images/fudge/oreo.jpg' },
// //     { id: 44, name: 'Brazilian Fudge', description: 'Brazilian fudge', price: 300, oldPrice: 350, image: '/images/fudge/brazilian.jpg' },
// //     { id: 45, name: 'Classic Brownie', description: 'Classic brownie', price: 80, oldPrice: 100, image: '/images/brownie/plain.jpg' },
// //     { id: 46, name: 'Chocolate Walnut Brownie', description: 'Chocolate walnut brownie', price: 100, oldPrice: 120, image: '/images/brownie/walnut.jpg' },
// //     { id: 47, name: 'Chocolate Almond Brownie', description: 'Chocolate almond brownie', price: 90, oldPrice: 110, image: '/images/brownie/almond.jpg' },
// //     { id: 48, name: 'Mocha Brownie', description: 'Mocha brownie', price: 90, oldPrice: 110, image: '/images/brownie/mocha2.jpg' },
// //     { id: 49, name: 'Brondie Brownie', description: 'Brondie brownie', price: 90, oldPrice: 110, image: '/images/brownie/brondie.jpg' },
// //   ],
// //   cart: [],
// //   user: null,
// // };

// // // Reducer function to manage state updates
// // const reducer = (state, action) => {
// //   switch (action.type) {
// //     case 'SET_ITEMS':
// //       return { ...state, items: action.payload };
// //     case 'ADD_TO_CART':
// //       return { ...state, cart: [...state.cart, action.payload] };
// //     case 'REMOVE_FROM_CART':
// //       return { ...state, cart: state.cart.filter(item => item.id !== action.payload) };
// //     case 'SET_USER':
// //       return { ...state, user: action.payload };
// //     default:
// //       return state;
// //   }
// // };

// // // Create context
// // const StoreContext = createContext();

// // // Context provider component
// // export const StoreProvider = ({ children }) => {
// //   const [state, dispatch] = useReducer(reducer, initialState);

// //   return (
// //     <StoreContext.Provider value={{ state, dispatch }}>
// //       {children}
// //     </StoreContext.Provider>
// //   );
// // };

// // // Custom hook to use the store context
// // export const useStore = () => useContext(StoreContext);


import { createContext, useContext, useReducer } from 'react';

// Initial state
const initialState = {
  items: [
    { id: 1, name: 'Belgium Chocolate Cake', description: 'Delicious Belgium chocolate cake', price: 500, oldPrice: 600, image: '/images/cakes/belgium.jpg' },
    { id: 2, name: 'Strawberry Cake', description: 'Fresh strawberry cake', price: 500, oldPrice: 600, image: '/images/cakes/strawb.jpg' },
    { id: 3, name: 'Butterscotch Cake', description: 'Rich butterscotch cake', price: 500, oldPrice: 600, image: '/images/cakes/butterscotch.jpg' },
    { id: 4, name: 'Black Forest Cake', description: 'Classic black forest cake', price: 500, oldPrice: 600, image: '/images/cakes/black.jpg' },
    { id: 5, name: 'Royal Chocolate Cake', description: 'Royal chocolate cake', price: 500, oldPrice: 600, image: '/images/cakes/royalcake (2).jpg' },
    { id: 6, name: 'Chocolate Mousse', description: 'Rich chocolate mousse', price: 180, oldPrice: 200, image: '/images/jars/choco.jpg' },
    { id: 7, name: 'Strawberry Mousse', description: 'Fresh strawberry mousse', price: 180, oldPrice: 200, image: '/images/jars/straw.jpg' },
    { id: 8, name: 'Chocomocha Mousse', description: 'Chocolate and mocha mousse', price: 180, oldPrice: 200, image: '/images/jars/mocha.jpg' },
    { id: 9, name: 'Royal Chocolate Mousse', description: 'Royal chocolate mousse', price: 180, oldPrice: 200, image: '/images/jars/royalchoco.jpg' },
    { id: 10, name: 'Tiramisu Jar', description: 'Classic tiramisu in a jar', price: 200, oldPrice: 220, image: '/images/jars/tiramisu.jpg' },
    { id: 11, name: 'Chocolate Cake Pops', description: 'Chocolate cake pops', price: 40, oldPrice: 50, image: '/images/pops/chocolate.jpg' },
    { id: 12, name: 'Red Velvet Cake Pops', description: 'Red velvet cake pops', price: 50, oldPrice: 60, image: '/images/pops/Red.jpg' },
    { id: 13, name: 'Brownie Cake Pops', description: 'Brownie cake pops', price: 50, oldPrice: 60, image: '/images/pops/Brownie.jpg' },
    { id: 14, name: 'Vanilla Cake Pops', description: 'Vanilla cake pops', price: 40, oldPrice: 50, image: '/images/pops/vanilla.jpg' },
    { id: 15, name: 'Royal Chocolate Cheesecake', description: 'Royal chocolate cheesecake', price: 900, oldPrice: 1000, image: '/images/cheesecakes/Royal.jpg' },
    { id: 16, name: 'Cookie and Cream', description: 'Cookie and cream cheesecake', price: 950, oldPrice: 1050, image: '/images/cheesecakes/Cookies.jpg' },
    { id: 17, name: 'Chocomint', description: 'Chocomint cheesecake', price: 80, oldPrice: 100, image: '/images/cheesecakes/mint.jpg' },
    { id: 18, name: 'Strawberry Cheesecake', description: 'Strawberry cheesecake', price: 950, oldPrice: 1050, image: '/images/cheesecakes/strawberry.jpg' },
    { id: 19, name: 'Blueberry', description: 'Blueberry cheesecake', price: 80, oldPrice: 100, image: '/images/cheesecakes/blueberry.jpg' },
    { id: 20, name: 'Strawberry Icecream', description: 'Strawberry ice cream', price: 120, oldPrice: 150, image: '/images/icecream/strawbe.jpg' },
    { id: 21, name: 'Chocolate Icecream', description: 'Chocolate ice cream', price: 120, oldPrice: 150, image: '/images/icecream/chocol.jpg' },
    { id: 22, name: 'Butterscotch Icecream', description: 'Butterscotch ice cream', price: 120, oldPrice: 150, image: '/images/icecream/butt.jpg' },
    { id: 23, name: 'Coffee Icecream', description: 'Coffee ice cream', price: 120, oldPrice: 150, image: '/images/icecream/coffee (2).jpg' },
    { id: 24, name: 'Orange Icecream', description: 'Orange ice cream', price: 120, oldPrice: 150, image: '/images/icecream/orange.jpg' },
    { id: 25, name: 'Milky Choco Donut', description: 'Milky choco donut', price: 60, oldPrice: 80, image: '/images/donut/milky.jpg' },
    { id: 26, name: 'Rainbow Suprise Donut', description: 'Rainbow surprise donut', price: 70, oldPrice: 90, image: '/images/donut/rainbow.jpg' },
    { id: 27, name: 'Salted Caramel Donut', description: 'Salted caramel donut', price: 80, oldPrice: 100, image: '/images/donut/caramel.jpg' },
    { id: 28, name: 'Rose Pistachio Donut', description: 'Rose pistachio donut', price: 60, oldPrice: 80, image: '/images/donut/rose.jpg' },
    { id: 29, name: 'Blueberry Donut', description: 'Blueberry donut', price: 60, oldPrice: 80, image: '/images/donut/blue.jpg' },
    { id: 30, name: 'Butter Cookies', description: 'Butter cookies', price: 30, oldPrice: 40, image: '/images/cookies/butter.jpg' },
    { id: 31, name: 'Chocolate Chip Cookies', description: 'Chocolate chip cookies', price: 30, oldPrice: 40, image: '/images/cookies/chip.jpg' },
    { id: 32, name: 'JimJam Cookies', description: 'JimJam cookies', price: 25, oldPrice: 35, image: '/images/cookies/jimjam.jpg' },
    { id: 33, name: 'Kitkat Cookies', description: 'Kitkat cookies', price: 35, oldPrice: 45, image: '/images/cookies/kitkat.jpg' },
    { id: 34, name: 'Red Velvet Cookies', description: 'Red velvet cookies', price: 30, oldPrice: 40, image: '/images/cookies/velv.jpg' },
    { id: 35, name: 'Paan Praline Truffle', description: 'Paan praline truffle', price: 40, oldPrice: 50, image: '/images/balls/paan.jpeg' },
    { id: 36, name: 'Cream Cheese Truffle', description: 'Cream cheese truffle', price: 40, oldPrice: 50, image: '/images/balls/creme.jpg' },
    { id: 37, name: 'Dark Chocolate Walnut Truffle', description: 'Dark chocolate walnut truffle', price: 45, oldPrice: 55, image: '/images/balls/dark.jpeg' },
    { id: 38, name: 'Pistachia Marzipan Truffle', description: 'Pistachia marzipan truffle', price: 50, oldPrice: 60, image: '/images/balls/mazripan.jpeg' },
    { id: 39, name: 'Rose Cranberry Truffle', description: 'Rose cranberry truffle', price: 40, oldPrice: 50, image: '/images/balls/rasberry.jpeg' },
    { id: 40, name: 'Rasmalai Fudge', description: 'Rasmalai fudge', price: 300, oldPrice: 350, image: '/images/fudge/rasmalai (2).jpg' },
    { id: 41, name: 'Biscoff Fudge', description: 'Biscoff fudge', price: 300, oldPrice: 350, image: '/images/fudge/biscoff.jpg' },
    { id: 42, name: 'Chocomint Fudge', description: 'Chocomint fudge', price: 300, oldPrice: 350, image: '/images/fudge/chochomint.jpg' },
    { id: 43, name: 'Cookies and Creme Fudge', description: 'Cookies and creme fudge', price: 350, oldPrice: 400, image: '/images/fudge/oreo.jpg' },
    { id: 44, name: 'Brazilian Fudge', description: 'Brazilian fudge', price: 300, oldPrice: 350, image: '/images/fudge/brazilian.jpg' },
    { id: 45, name: 'Classic Brownie', description: 'Classic brownie', price: 80, oldPrice: 100, image: '/images/brownie/plain.jpg' },
    { id: 46, name: 'Chocolate Walnut Brownie', description: 'Chocolate walnut brownie', price: 100, oldPrice: 120, image: '/images/brownie/walnut.jpg' },
    { id: 47, name: 'Chocolate Almond Brownie', description: 'Chocolate almond brownie', price: 90, oldPrice: 110, image: '/images/brownie/almond.jpg' },
    { id: 48, name: 'Mocha Brownie', description: 'Mocha brownie', price: 90, oldPrice: 110, image: '/images/brownie/mocha2.jpg' },
    { id: 49, name: 'Brondie Brownie', description: 'Brondie brownie', price: 90, oldPrice: 110, image: '/images/brownie/brondie.jpg' },
  ],
  cart: [],
  user: null,
};

// Reducer function to manage state updates
const reducer = (state, action) => {
  switch (action.type) {
    case 'SET_ITEMS':
      return { ...state, items: action.payload };
    case 'ADD_TO_CART':
      const existingItem = state.cart.find(item => item.id === action.payload.id);
      if (existingItem) {
        return {
          ...state,
          cart: state.cart.map(item =>
            item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
          ),
        };
      } else {
        return {
          ...state,
          cart: [...state.cart, { ...action.payload, quantity: 1 }],
        };
      }
    case 'INCREASE_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
        ),
      };
    case 'DECREASE_QUANTITY':
      return {
        ...state,
        cart: state.cart.map(item =>
          item.id === action.payload && item.quantity > 1
            ? { ...item, quantity: item.quantity - 1 }
            : item
        ),
      };
    case 'REMOVE_FROM_CART':
      return {
        ...state,
        cart: state.cart.filter(item => item.id !== action.payload),
      };
    case 'SET_USER':
      return { ...state, user: action.payload };
    default:
      return state;
  }
};

// Create context
const StoreContext = createContext();

// Context provider component
export const StoreProvider = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <StoreContext.Provider value={{ state, dispatch }}>
      {children}
    </StoreContext.Provider>
  );
};

// Custom hook to use the store context
export const useStore = () => useContext(StoreContext);
// import { createContext, useContext, useReducer } from 'react';

// // Initial state
// const initialState = {
//   items: [
//     { id: 1, name: 'Belgium Chocolate Cake', description: 'Delicious Belgium chocolate cake', price: 500, oldPrice: 600, image: '/images/cakes/belgium.jpg' },
//     { id: 2, name: 'Strawberry Cake', description: 'Fresh strawberry cake', price: 500, oldPrice: 600, image: '/images/cakes/strawb.jpg' },
//     { id: 3, name: 'Butterscotch Cake', description: 'Rich butterscotch cake', price: 500, oldPrice: 600, image: '/images/cakes/butterscotch.jpg' },
//     { id: 4, name: 'Black Forest Cake', description: 'Classic black forest cake', price: 500, oldPrice: 600, image: '/images/cakes/black.jpg' },
//     { id: 5, name: 'Royal Chocolate Cake', description: 'Royal chocolate cake', price: 500, oldPrice: 600, image: '/images/cakes/royalcake (2).jpg' },
//     { id: 6, name: 'Chocolate Mousse', description: 'Rich chocolate mousse', price: 180, oldPrice: 200, image: '/images/jars/choco.jpg' },
//     { id: 7, name: 'Strawberry Mousse', description: 'Fresh strawberry mousse', price: 180, oldPrice: 200, image: '/images/jars/straw.jpg' },
//     { id: 8, name: 'Chocomocha Mousse', description: 'Chocolate and mocha mousse', price: 180, oldPrice: 200, image: '/images/jars/mocha.jpg' },
//     { id: 9, name: 'Royal Chocolate Mousse', description: 'Royal chocolate mousse', price: 180, oldPrice: 200, image: '/images/jars/royalchoco.jpg' },
//     { id: 10, name: 'Tiramisu Jar', description: 'Classic tiramisu in a jar', price: 200, oldPrice: 220, image: '/images/jars/tiramisu.jpg' },
//     { id: 11, name: 'Chocolate Cake Pops', description: 'Chocolate cake pops', price: 40, oldPrice: 50, image: '/images/pops/chocolate.jpg' },
//     { id: 12, name: 'Red Velvet Cake Pops', description: 'Red velvet cake pops', price: 50, oldPrice: 60, image: '/images/pops/Red.jpg' },
//     { id: 13, name: 'Brownie Cake Pops', description: 'Brownie cake pops', price: 50, oldPrice: 60, image: '/images/pops/Brownie.jpg' },
//     { id: 14, name: 'Vanilla Cake Pops', description: 'Vanilla cake pops', price: 40, oldPrice: 50, image: '/images/pops/vanilla.jpg' },
//     { id: 15, name: 'Royal Chocolate Cheesecake', description: 'Royal chocolate cheesecake', price: 900, oldPrice: 1000, image: '/images/cheesecakes/Royal.jpg' },
//     { id: 16, name: 'Cookie and Cream', description: 'Cookie and cream cheesecake', price: 950, oldPrice: 1050, image: '/images/cheesecakes/Cookies.jpg' },
//     { id: 17, name: 'Chocomint', description: 'Chocomint cheesecake', price: 80, oldPrice: 100, image: '/images/cheesecakes/mint.jpg' },
//     { id: 18, name: 'Strawberry Cheesecake', description: 'Strawberry cheesecake', price: 950, oldPrice: 1050, image: '/images/cheesecakes/strawberry.jpg' },
//     { id: 19, name: 'Blueberry', description: 'Blueberry cheesecake', price: 80, oldPrice: 100, image: '/images/cheesecakes/blueberry.jpg' },
//     { id: 20, name: 'Strawberry Icecream', description: 'Strawberry ice cream', price: 120, oldPrice: 150, image: '/images/icecream/strawbe.jpg' },
//     { id: 21, name: 'Chocolate Icecream', description: 'Chocolate ice cream', price: 120, oldPrice: 150, image: '/images/icecream/chocol.jpg' },
//     { id: 22, name: 'Butterscotch Icecream', description: 'Butterscotch ice cream', price: 120, oldPrice: 150, image: '/images/icecream/butt.jpg' },
//     { id: 23, name: 'Coffee Icecream', description: 'Coffee ice cream', price: 120, oldPrice: 150, image: '/images/icecream/coffee (2).jpg' },
//     { id: 24, name: 'Orange Icecream', description: 'Orange ice cream', price: 120, oldPrice: 150, image: '/images/icecream/orange.jpg' },
//     { id: 25, name: 'Milky Choco Donut', description: 'Milky choco donut', price: 60, oldPrice: 80, image: '/images/donut/milky.jpg' },
//     { id: 26, name: 'Rainbow Suprise Donut', description: 'Rainbow surprise donut', price: 70, oldPrice: 90, image: '/images/donut/rainbow.jpg' },
//     { id: 27, name: 'Salted Caramel Donut', description: 'Salted caramel donut', price: 80, oldPrice: 100, image: '/images/donut/caramel.jpg' },
//     { id: 28, name: 'Rose Pistachio Donut', description: 'Rose pistachio donut', price: 60, oldPrice: 80, image: '/images/donut/rose.jpg' },
//     { id: 29, name: 'Blueberry Donut', description: 'Blueberry donut', price: 60, oldPrice: 80, image: '/images/donut/blue.jpg' },
//     { id: 30, name: 'Butter Cookies', description: 'Butter cookies', price: 30, oldPrice: 40, image: '/images/cookies/butter.jpg' },
//     { id: 31, name: 'Chocolate Chip Cookies', description: 'Chocolate chip cookies', price: 30, oldPrice: 40, image: '/images/cookies/chip.jpg' },
//     { id: 32, name: 'JimJam Cookies', description: 'JimJam cookies', price: 25, oldPrice: 35, image: '/images/cookies/jimjam.jpg' },
//     { id: 33, name: 'Kitkat Cookies', description: 'Kitkat cookies', price: 35, oldPrice: 45, image: '/images/cookies/kitkat.jpg' },
//     { id: 34, name: 'Red Velvet Cookies', description: 'Red velvet cookies', price: 30, oldPrice: 40, image: '/images/cookies/velv.jpg' },
//     { id: 35, name: 'Paan Praline Truffle', description: 'Paan praline truffle', price: 40, oldPrice: 50, image: '/images/balls/paan.jpeg' },
//     { id: 36, name: 'Cream Cheese Truffle', description: 'Cream cheese truffle', price: 40, oldPrice: 50, image: '/images/balls/creme.jpg' },
//     { id: 37, name: 'Dark Chocolate Walnut Truffle', description: 'Dark chocolate walnut truffle', price: 45, oldPrice: 55, image: '/images/balls/dark.jpeg' },
//     { id: 38, name: 'Pistachia Marzipan Truffle', description: 'Pistachia marzipan truffle', price: 50, oldPrice: 60, image: '/images/balls/mazripan.jpeg' },
//     { id: 39, name: 'Rose Cranberry Truffle', description: 'Rose cranberry truffle', price: 40, oldPrice: 50, image: '/images/balls/rasberry.jpeg' },
//     { id: 40, name: 'Rasmalai Fudge', description: 'Rasmalai fudge', price: 300, oldPrice: 350, image: '/images/fudge/rasmalai (2).jpg' },
//     { id: 41, name: 'Biscoff Fudge', description: 'Biscoff fudge', price: 300, oldPrice: 350, image: '/images/fudge/biscoff.jpg' },
//     { id: 42, name: 'Chocomint Fudge', description: 'Chocomint fudge', price: 300, oldPrice: 350, image: '/images/fudge/chochomint.jpg' },
//     { id: 43, name: 'Cookies and Creme Fudge', description: 'Cookies and creme fudge', price: 350, oldPrice: 400, image: '/images/fudge/oreo.jpg' },
//     { id: 44, name: 'Brazilian Fudge', description: 'Brazilian fudge', price: 300, oldPrice: 350, image: '/images/fudge/brazilian.jpg' },
//     { id: 45, name: 'Classic Brownie', description: 'Classic brownie', price: 80, oldPrice: 100, image: '/images/brownie/plain.jpg' },
//     { id: 46, name: 'Chocolate Walnut Brownie', description: 'Chocolate walnut brownie', price: 100, oldPrice: 120, image: '/images/brownie/walnut.jpg' },
//     { id: 47, name: 'Chocolate Almond Brownie', description: 'Chocolate almond brownie', price: 90, oldPrice: 110, image: '/images/brownie/almond.jpg' },
//     { id: 48, name: 'Mocha Brownie', description: 'Mocha brownie', price: 90, oldPrice: 110, image: '/images/brownie/mocha2.jpg' },
//     { id: 49, name: 'Brondie Brownie', description: 'Brondie brownie', price: 90, oldPrice: 110, image: '/images/brownie/brondie.jpg' },
//   ],
//   cart: [],
//   user: null,
// };

// // Reducer function to manage state updates
// const reducer = (state, action) => {
//   switch (action.type) {
//     case 'SET_ITEMS':
//       return { ...state, items: action.payload };
//     case 'ADD_TO_CART':
//       const existingItem = state.cart.find(item => item.id === action.payload.id);
//       if (existingItem) {
//         return {
//           ...state,
//           cart: state.cart.map(item =>
//             item.id === action.payload.id ? { ...item, quantity: item.quantity + 1 } : item
//           ),
//         };
//       } else {
//         return {
//           ...state,
//           cart: [...state.cart, { ...action.payload, quantity: 1 }],
//         };
//       }
//     case 'INCREASE_QUANTITY':
//       return {
//         ...state,
//         cart: state.cart.map(item =>
//           item.id === action.payload ? { ...item, quantity: item.quantity + 1 } : item
//         ),
//       };
//     case 'DECREASE_QUANTITY':
//       return {
//         ...state,
//         cart: state.cart.map(item =>
//           item.id === action.payload && item.quantity > 1
//             ? { ...item, quantity: item.quantity - 1 }
//             : item
//         ),
//       };
//     case 'REMOVE_FROM_CART':
//       return {
//         ...state,
//         cart: state.cart.filter(item => item.id !== action.payload),
//       };
//     case 'SET_USER':
//       return { ...state, user: action.payload };
//     default:
//       return state;
//   }
// };

// // Create context
// const StoreContext = createContext();

// // Context provider component
// export const StoreProvider = ({ children }) => {
//   const [state, dispatch] = useReducer(reducer, initialState);

//   return (
//     <StoreContext.Provider value={{ state, dispatch }}>
//       {children}
//     </StoreContext.Provider>
//   );
// };

// // Custom hook to use the store context
// export const useStore = () => useContext(StoreContext);