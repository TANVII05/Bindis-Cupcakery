// // // // // import React, { useState } from 'react';
// // // // // import { motion } from 'framer-motion';
// // // // // import './LoginPopup.css';

// // // // // function LoginPopup({ onClose }) {
// // // // //   const [email, setEmail] = useState('');
// // // // //   const [password, setPassword] = useState('');
// // // // //   const [agree, setAgree] = useState(false);

// // // // //   const handleLogin = (e) => {
// // // // //     e.preventDefault();
// // // // //     // Handle login logic here
// // // // //     console.log('Email:', email);
// // // // //     console.log('Password:', password);
// // // // //     console.log('Agree to terms:', agree);
// // // // //     onClose(); // Close the popup after login
// // // // //   };

// // // // //   return (
// // // // //     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
// // // // //       <motion.div
// // // // //         initial={{ opacity: 0, scale: 0.8 }}
// // // // //         animate={{ opacity: 1, scale: 1 }}
// // // // //         className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative"
// // // // //       >
// // // // //         <button
// // // // //           onClick={onClose}
// // // // //           className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center"
// // // // //         >
// // // // //           &times;
// // // // //         </button>
// // // // //         <h2 className="text-2xl font-bold text-primary mb-4">Sign In</h2>
// // // // //         <form onSubmit={handleLogin}>
// // // // //           <div className="mb-4">
// // // // //             <label htmlFor="email" className="block text-gray-700">Email</label>
// // // // //             <input
// // // // //               type="email"
// // // // //               id="email"
// // // // //               value={email}
// // // // //               onChange={(e) => setEmail(e.target.value)}
// // // // //               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// // // // //               required
// // // // //             />
// // // // //           </div>
// // // // //           <div className="mb-4">
// // // // //             <label htmlFor="password" className="block text-gray-700">Password</label>
// // // // //             <input
// // // // //               type="password"
// // // // //               id="password"
// // // // //               value={password}
// // // // //               onChange={(e) => setPassword(e.target.value)}
// // // // //               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// // // // //               required
// // // // //             />
// // // // //           </div>
// // // // //           <div className="mb-4 flex items-center">
// // // // //             <input
// // // // //               type="checkbox"
// // // // //               id="agree"
// // // // //               checked={agree}
// // // // //               onChange={(e) => setAgree(e.target.checked)}
// // // // //               className="mr-2"
// // // // //               required
// // // // //             />
// // // // //             <label htmlFor="agree" className="text-gray-700">I agree to the terms and conditions</label>
// // // // //           </div>
// // // // //           <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">Sign In</button>
// // // // //         </form>
// // // // //         <p className="mt-4 text-center text-gray-700">
// // // // //           Create a new account? <a href="/signup" className="text-primary hover:underline">click here</a>
// // // // //         </p>
// // // // //       </motion.div>
// // // // //     </div>
// // // // //   );
// // // // // }

// // // // // export default LoginPopup;

// // // // import React, { useState } from 'react';
// // // // import { motion } from 'framer-motion';
// // // // import SignUpPopup from './SignUpPopup';

// // // // function LoginPopup({ onClose }) {
// // // //   const [email, setEmail] = useState('');
// // // //   const [password, setPassword] = useState('');
// // // //   const [agree, setAgree] = useState(false);
// // // //   const [isSignUpOpen, setIsSignUpOpen] = useState(false);

// // // //   const handleLogin = (e) => {
// // // //     e.preventDefault();
// // // //     // Handle login logic here
// // // //     console.log('Email:', email);
// // // //     console.log('Password:', password);
// // // //     console.log('Agree to terms:', agree);
// // // //     onClose(); // Close the popup after login
// // // //   };

// // // //   const openSignUp = () => {
// // // //     setIsSignUpOpen(true);
// // // //   };

// // // //   return (
// // // //     <>
// // // //       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
// // // //         <motion.div
// // // //           initial={{ opacity: 0, scale: 0.8 }}
// // // //           animate={{ opacity: 1, scale: 1 }}
// // // //           className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative"
// // // //         >
// // // //           <button
// // // //             onClick={onClose}
// // // //             className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center"
// // // //           >
// // // //             &times;
// // // //           </button>
// // // //           <h2 className="text-2xl font-bold text-primary mb-4">Sign In</h2>
// // // //           <form onSubmit={handleLogin}>
// // // //             <div className="mb-4">
// // // //               <label htmlFor="email" className="block text-gray-700">Email</label>
// // // //               <input
// // // //                 type="email"
// // // //                 id="email"
// // // //                 value={email}
// // // //                 onChange={(e) => setEmail(e.target.value)}
// // // //                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// // // //                 required
// // // //               />
// // // //             </div>
// // // //             <div className="mb-4">
// // // //               <label htmlFor="password" className="block text-gray-700">Password</label>
// // // //               <input
// // // //                 type="password"
// // // //                 id="password"
// // // //                 value={password}
// // // //                 onChange={(e) => setPassword(e.target.value)}
// // // //                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// // // //                 required
// // // //               />
// // // //             </div>
// // // //             <div className="mb-4 flex items-center">
// // // //               <input
// // // //                 type="checkbox"
// // // //                 id="agree"
// // // //                 checked={agree}
// // // //                 onChange={(e) => setAgree(e.target.checked)}
// // // //                 className="mr-2"
// // // //                 required
// // // //               />
// // // //               <label htmlFor="agree" className="text-gray-700">I agree to the terms and conditions</label>
// // // //             </div>
// // // //             <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">Sign In</button>
// // // //           </form>
// // // //           <p className="mt-4 text-center text-gray-700">
// // // //             Create a new account? <span className="text-primary hover:underline cursor-pointer" onClick={openSignUp}>click here</span>
// // // //           </p>
// // // //         </motion.div>
// // // //       </div>
// // // //       {isSignUpOpen && <SignUpPopup onClose={() => setIsSignUpOpen(false)} />}
// // // //     </>
// // // //   );
// // // // }

// // // // export default LoginPopup;

// // // import React, { useState } from 'react';
// // // import { motion } from 'framer-motion';
// // // import SignUpPopup from './SignUpPopup';

// // // function LoginPopup({ onClose }) {
// // //   const [email, setEmail] = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const [agree, setAgree] = useState(false);
// // //   const [isSignUpOpen, setIsSignUpOpen] = useState(false);

// // //   const handleLogin = (e) => {
// // //     e.preventDefault();
// // //     // Handle login logic here
// // //     console.log('Email:', email);
// // //     console.log('Password:', password);
// // //     console.log('Agree to terms:', agree);
// // //     onClose(); // Close the popup after login
// // //   };

// // //   const openSignUp = () => {
// // //     setIsSignUpOpen(true);
// // //     onClose(); // Close the current popup
// // //   };

// // //   return (
// // //     <>
// // //       <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
// // //         <motion.div
// // //           initial={{ opacity: 0, scale: 0.8 }}
// // //           animate={{ opacity: 1, scale: 1 }}
// // //           className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative"
// // //         >
// // //           <button
// // //             onClick={onClose}
// // //             className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center"
// // //           >
// // //             &times;
// // //           </button>
// // //           <h2 className="text-2xl font-bold text-primary mb-4">Sign In</h2>
// // //           <form onSubmit={handleLogin}>
// // //             <div className="mb-4">
// // //               <label htmlFor="email" className="block text-gray-700">Email</label>
// // //               <input
// // //                 type="email"
// // //                 id="email"
// // //                 value={email}
// // //                 onChange={(e) => setEmail(e.target.value)}
// // //                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// // //                 required
// // //               />
// // //             </div>
// // //             <div className="mb-4">
// // //               <label htmlFor="password" className="block text-gray-700">Password</label>
// // //               <input
// // //                 type="password"
// // //                 id="password"
// // //                 value={password}
// // //                 onChange={(e) => setPassword(e.target.value)}
// // //                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// // //                 required
// // //               />
// // //             </div>
// // //             <div className="mb-4 flex items-center">
// // //               <input
// // //                 type="checkbox"
// // //                 id="agree"
// // //                 checked={agree}
// // //                 onChange={(e) => setAgree(e.target.checked)}
// // //                 className="mr-2"
// // //                 required
// // //               />
// // //               <label htmlFor="agree" className="text-gray-700">I agree to the terms and conditions</label>
// // //             </div>
// // //             <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">Sign In</button>
// // //           </form>
// // //           <p className="mt-4 text-center text-gray-700">
// // //             Create a new account, <span className="text-primary hover:underline cursor-pointer" onClick={openSignUp}>click here</span>
// // //           </p>
// // //         </motion.div>
// // //       </div>
// // //       {isSignUpOpen && <SignUpPopup onClose={() => setIsSignUpOpen(false)} />}
// // //     </>
// // //   );
// // // }

// // // export default LoginPopup;
import React, { useState } from 'react';
import { motion } from 'framer-motion';
import SignUpPopup from './SignUpPopup';

function LoginPopup({ onClose, openSignUp }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);

  const handleLogin = (e) => {
    e.preventDefault();
    // Handle login logic here
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('Agree to terms:', agree);
    onClose(); // Close the popup after login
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
        <h2 className="text-2xl font-bold text-primary mb-4">Sign In</h2>
        <form onSubmit={handleLogin}>
          <div className="mb-4">
            <label htmlFor="email" className="block text-gray-700">Email</label>
            <input
              type="email"
              id="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              required
            />
          </div>
          <div className="mb-4">
            <label htmlFor="password" className="block text-gray-700">Password</label>
            <input
              type="password"
              id="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              required
            />
          </div>
          <div className="mb-4 flex items-center">
            <input
              type="checkbox"
              id="agree"
              checked={agree}
              onChange={(e) => setAgree(e.target.checked)}
              className="mr-2"
              required
            />
            <label htmlFor="agree" className="text-gray-700">I agree to the terms and conditions</label>
          </div>
          <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">Sign In</button>
        </form>
        <p className="mt-4 text-center text-gray-700">
          Create a new account, <span className="text-primary hover:underline cursor-pointer" onClick={openSignUp}>click here</span>
        </p>
      </motion.div>
    </div>
  );
}

export default LoginPopup;







// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import SignUpPopup from './SignUpPopup';

// function LoginPopup({ onClose, openSignUp }) {
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [agree, setAgree] = useState(false);

//   const handleLogin = (e) => {
//     e.preventDefault();
//     // Handle login logic here
//     console.log('Email:', email);
//     console.log('Password:', password);
//     console.log('Agree to terms:', agree);
//     onClose(); // Close the popup after login
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.8 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative"
//       >
//         <button
//           onClick={onClose}
//           className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center"
//         >
//           &times;
//         </button>
//         <h2 className="text-2xl font-bold text-primary mb-4">Sign In</h2>
//         <form onSubmit={handleLogin}>
//           <div className="mb-4">
//             <label htmlFor="email" className="block text-gray-700">Email</label>
//             <input
//               type="email"
//               id="email"
//               value={email}
//               onChange={(e) => setEmail(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
//               required
//             />
//           </div>
//           <div className="mb-4">
//             <label htmlFor="password" className="block text-gray-700">Password</label>
//             <input
//               type="password"
//               id="password"
//               value={password}
//               onChange={(e) => setPassword(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
//               required
//             />
//           </div>
//           <div className="mb-4 flex items-center">
//             <input
//               type="checkbox"
//               id="agree"
//               checked={agree}
//               onChange={(e) => setAgree(e.target.checked)}
//               className="mr-2"
//               required
//             />
//             <label htmlFor="agree" className="text-gray-700">I agree to the terms and conditions</label>
//           </div>
//           <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">Sign In</button>
//         </form>
//         <p className="mt-4 text-center text-gray-700">
//           Create a new account? <span className="text-primary hover:underline cursor-pointer" onClick={openSignUp}>Click here</span>
//         </p>
//       </motion.div>
//     </div>
//   );
// }

// export default LoginPopup;









// // import React, { useState } from 'react';
// // import { motion } from 'framer-motion';
// // import firebase from 'firebase/app';
// // import 'firebase/auth';
// // import SignUpPopup from './SignUpPopup';

// // // Firebase configuration
// // const firebaseConfig = {
// //   apiKey: "AIzaSyAzq15T6FFdCqfpj_wo2D9uXEL-HlcNlgY",
// //   authDomain: "bindi-s-cupcakery.firebaseapp.com",
// //   projectId: "bindi-s-cupcakery",
// //   storageBucket: "bindi-s-cupcakery.firebasestorage.app",
// //   messagingSenderId: "897937264284",
// //   appId: "1:897937264284:web:77971bdce600ec413c6759",
// //   measurementId: "G-HKPB05NXH0"
// // };


// // // Initialize Firebase
// // if (!firebase.apps.length) {
// //   firebase.initializeApp(firebaseConfig);
// // }

// // function LoginPopup({ onClose, openSignUp }) {
// //   const [phoneNumber, setPhoneNumber] = useState('');
// //   const [otp, setOtp] = useState('');
// //   const [agree, setAgree] = useState(false);
// //   const [verificationId, setVerificationId] = useState(null);
// //   const [isOtpSent, setIsOtpSent] = useState(false);

// //   const handleSendOtp = (e) => {
// //     e.preventDefault();
// //     const appVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container');
// //     firebase.auth().signInWithPhoneNumber(phoneNumber, appVerifier)
// //       .then((confirmationResult) => {
// //         setVerificationId(confirmationResult.verificationId);
// //         setIsOtpSent(true);
// //       })
// //       .catch((error) => {
// //         console.error("Error during signInWithPhoneNumber", error);
// //       });
// //   };

// //   const handleLogin = (e) => {
// //     e.preventDefault();
// //     const credential = firebase.auth.PhoneAuthProvider.credential(verificationId, otp);
// //     firebase.auth().signInWithCredential(credential)
// //       .then((result) => {
// //         // Handle login logic here
// //         console.log('Phone Number:', phoneNumber);
// //         console.log('OTP:', otp);
// //         console.log('Agree to terms:', agree);
// //         onClose(); // Close the popup after login
// //       })
// //       .catch((error) => {
// //         console.error("Error during signInWithCredential", error);
// //       });
// //   };

// //   return (
// //     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
// //       <motion.div
// //         initial={{ opacity: 0, scale: 0.8 }}
// //         animate={{ opacity: 1, scale: 1 }}
// //         className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative"
// //       >
// //         <button
// //           onClick={onClose}
// //           className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center"
// //         >
// //           &times;
// //         </button>
// //         <h2 className="text-2xl font-bold text-primary mb-4">Sign In</h2>
// //         <form onSubmit={isOtpSent ? handleLogin : handleSendOtp}>
// //           <div className="mb-4">
// //             <label htmlFor="phoneNumber" className="block text-gray-700">Phone Number</label>
// //             <input
// //               type="text"
// //               id="phoneNumber"
// //               value={phoneNumber}
// //               onChange={(e) => setPhoneNumber(e.target.value)}
// //               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// //               required
// //             />
// //           </div>
// //           {isOtpSent && (
// //             <div className="mb-4">
// //               <label htmlFor="otp" className="block text-gray-700">OTP</label>
// //               <input
// //                 type="text"
// //                 id="otp"
// //                 value={otp}
// //                 onChange={(e) => setOtp(e.target.value)}
// //                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// //                 required
// //               />
// //             </div>
// //           )}
// //           <div id="recaptcha-container"></div>
// //           <div className="mb-4 flex items-center">
// //             <input
// //               type="checkbox"
// //               id="agree"
// //               checked={agree}
// //               onChange={(e) => setAgree(e.target.checked)}
// //               className="mr-2"
// //               required
// //             />
// //             <label htmlFor="agree" className="text-gray-700">I agree to the terms and conditions</label>
// //           </div>
// //           <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">
// //             {isOtpSent ? 'Verify OTP' : 'Send OTP'}
// //           </button>
// //         </form>
// //         <p className="mt-4 text-center text-gray-700">
// //           Create a new account? <span className="text-primary hover:underline cursor-pointer" onClick={openSignUp}>Click here</span>
// //         </p>
// //       </motion.div>
// //     </div>
// //   );
// // }

// // export default LoginPopup;

// // import React, { useState } from 'react';
// // import { motion } from 'framer-motion';
// // import firebase from 'firebase/app';
// // import 'firebase/auth';
// // import SignUpPopup from './SignUpPopup';

// // // Firebase configuration
// // const firebaseConfig = {
// //   apiKey: "AIzaSyAzq15T6FFdCqfpj_wo2D9uXEL-HlcNlgY",
// //   authDomain: "bindi-s-cupcakery.firebaseapp.com",
// //   projectId: "bindi-s-cupcakery",
// //   storageBucket: "bindi-s-cupcakery.firebasestorage.app",
// //   messagingSenderId: "897937264284",
// //   appId: "1:897937264284:web:77971bdce600ec413c6759",
// //   measurementId: "G-HKPB05NXH0"
// // };

// // // Initialize Firebase
// // if (!firebase.apps.length) {
// //   firebase.initializeApp(firebaseConfig);
// // }

// // function LoginPopup({ onClose, openSignUp }) {
// //   const [phoneNumber, setPhoneNumber] = useState('');
// //   const [otp, setOtp] = useState('');
// //   const [agree, setAgree] = useState(false);
// //   const [verificationId, setVerificationId] = useState(null);
// //   const [isOtpSent, setIsOtpSent] = useState(false);

// //   const handleSendOtp = (e) => {
// //     e.preventDefault();
// //     const appVerifier = new firebase.auth.RecaptchaVerifier('recaptcha-container');
// //     firebase.auth().signInWithPhoneNumber(phoneNumber, appVerifier)
// //       .then((confirmationResult) => {
// //         setVerificationId(confirmationResult.verificationId);
// //         setIsOtpSent(true);
// //       })
// //       .catch((error) => {
// //         console.error("Error during signInWithPhoneNumber", error);
// //       });
// //   };

// //   const handleLogin = (e) => {
// //     e.preventDefault();
// //     const credential = firebase.auth.PhoneAuthProvider.credential(verificationId, otp);
// //     firebase.auth().signInWithCredential(credential)
// //       .then((result) => {
// //         result.user.getIdToken().then((idToken) => {
// //           // Send the ID token and phone number to the backend
// //           fetch('/api/login', {
// //             method: 'POST',
// //             headers: {
// //               'Content-Type': 'application/json'
// //             },
// //             body: JSON.stringify({
// //               phoneNumber: phoneNumber,
// //               uid: idToken
// //             })
// //           })
// //           .then(response => response.json())
// //           .then(data => {
// //             console.log(data);
// //             onClose(); // Close the popup after login
// //           })
// //           .catch(error => console.error('Error:', error));
// //         });
// //       })
// //       .catch((error) => {
// //         console.error("Error during signInWithCredential", error);
// //       });
// //   };

// //   return (
// //     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
// //       <motion.div
// //         initial={{ opacity: 0, scale: 0.8 }}
// //         animate={{ opacity: 1, scale: 1 }}
// //         className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative"
// //       >
// //         <button
// //           onClick={onClose}
// //           className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center"
// //         >
// //           &times;
// //         </button>
// //         <h2 className="text-2xl font-bold text-primary mb-4">Sign In</h2>
// //         <form onSubmit={isOtpSent ? handleLogin : handleSendOtp}>
// //           <div className="mb-4">
// //             <label htmlFor="phoneNumber" className="block text-gray-700">Phone Number</label>
// //             <input
// //               type="text"
// //               id="phoneNumber"
// //               value={phoneNumber}
// //               onChange={(e) => setPhoneNumber(e.target.value)}
// //               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// //               required
// //             />
// //           </div>
// //           {isOtpSent && (
// //             <div className="mb-4">
// //               <label htmlFor="otp" className="block text-gray-700">OTP</label>
// //               <input
// //                 type="text"
// //                 id="otp"
// //                 value={otp}
// //                 onChange={(e) => setOtp(e.target.value)}
// //                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// //                 required
// //               />
// //             </div>
// //           )}
// //           <div id="recaptcha-container"></div>
// //           <div className="mb-4 flex items-center">
// //             <input
// //               type="checkbox"
// //               id="agree"
// //               checked={agree}
// //               onChange={(e) => setAgree(e.target.checked)}
// //               className="mr-2"
// //               required
// //             />
// //             <label htmlFor="agree" className="text-gray-700">I agree to the terms and conditions</label>
// //           </div>
// //           <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">
// //             {isOtpSent ? 'Verify OTP' : 'Send OTP'}
// //           </button>
// //         </form>
// //         <p className="mt-4 text-center text-gray-700">
// //           Create a new account? <span className="text-primary hover:underline cursor-pointer" onClick={openSignUp}>Click here</span>
// //         </p>
// //       </motion.div>
// //     </div>
// //   );
// // }

// // export default LoginPopup;
// import React, { useState } from 'react';
// import axios from 'axios';

// const SigninPage = ({ handleSwitchForm }) => {
//   const [phoneNumber, setPhoneNumber] = useState('');
//   const [verificationCode, setVerificationCode] = useState('');

//   const signin = async () => {
//     try {
//       await axios.post('http://localhost:5000/signin', { phoneNumber, verificationCode });
//       alert('Phone number verified and signed in!');
//     } catch (error) {
//       console.error('Error:', error);
//       alert('Failed to sign in.');
//     }
//   };

//   return (
//     <div>
//       <input
//         type="text"
//         value={phoneNumber}
//         onChange={(e) => setPhoneNumber(e.target.value)}
//         placeholder="Enter phone number"
//       />
//       <input
//         type="text"
//         value={verificationCode}
//         onChange={(e) => setVerificationCode(e.target.value)}
//         placeholder="Enter verification code"
//       />
//       <button onClick={signin}>Sign In</button>
//     </div>
//   );
// };

// export default SigninPage;
// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import { Client, Account } from 'appwrite';

// function LoginPopup({ onClose, openSignUp }) {
//   const [phoneNumber, setPhoneNumber] = useState('');
//   const [verificationCode, setVerificationCode] = useState('');
//   const [agree, setAgree] = useState(false);
//   const [isCodeSent, setIsCodeSent] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);

//   // Initialize Appwrite client and account
//   const client = new Client();
//   const account = new Account(client);

//   client.setEndpoint('https://[YOUR_APPWRITE_ENDPOINT]/v1') // Replace with your Appwrite endpoint
//         .setProject('[YOUR_PROJECT_ID]');  // Replace with your Appwrite project ID

//   // Function to send phone number verification code
//   const sendVerificationCode = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       await account.createVerification('phone', phoneNumber); // Sends verification code to the phone number
//       setIsCodeSent(true);
//       alert('Verification code sent!');
//     } catch (error) {
//       console.error('Error sending verification code:', error);
//       alert('Failed to send verification code');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Function to verify the phone number and sign in
//   const handleLogin = async (e) => {
//     e.preventDefault();
//     if (!isCodeSent) {
//       alert('Please send the verification code first!');
//       return;
//     }

//     setIsLoading(true);

//     try {
//       await account.createSession(phoneNumber, verificationCode); // Creates session with phone number and verification code
//       alert('Logged in successfully!');
//       onClose(); // Close the popup after successful login
//     } catch (error) {
//       console.error('Error during login:', error);
//       alert('Failed to log in');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.8 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative"
//       >
//         <button
//           onClick={onClose}
//           className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center"
//         >
//           &times;
//         </button>
//         <h2 className="text-2xl font-bold text-primary mb-4">Sign In</h2>

//         <form onSubmit={isCodeSent ? handleLogin : sendVerificationCode}>
//           <div className="mb-4">
//             <label htmlFor="phoneNumber" className="block text-gray-700">Phone Number</label>
//             <input
//               type="text"
//               id="phoneNumber"
//               value={phoneNumber}
//               onChange={(e) => setPhoneNumber(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
//               required
//               placeholder="Enter your phone number"
//             />
//           </div>

//           {isCodeSent && (
//             <div className="mb-4">
//               <label htmlFor="verificationCode" className="block text-gray-700">Verification Code</label>
//               <input
//                 type="text"
//                 id="verificationCode"
//                 value={verificationCode}
//                 onChange={(e) => setVerificationCode(e.target.value)}
//                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
//                 required
//                 placeholder="Enter verification code"
//               />
//             </div>
//           )}

//           {!isCodeSent ? (
//             <button
//               type="submit"
//               className="w-full bg-primary text-white py-2 rounded-lg"
//               disabled={isLoading}
//             >
//               {isLoading ? 'Sending...' : 'Send Verification Code'}
//             </button>
//           ) : (
//             <button
//               type="submit"
//               className="w-full bg-primary text-white py-2 rounded-lg"
//               disabled={isLoading}
//             >
//               {isLoading ? 'Logging In...' : 'Sign In'}
//             </button>
//           )}
//         </form>

//         <p className="mt-4 text-center text-gray-700">
//           Don't have an account?{' '}
//           <span
//             className="text-primary hover:underline cursor-pointer"
//             onClick={openSignUp}
//           >
//             Create one
//           </span>
//         </p>
//       </motion.div>
//     </div>
//   );
// }

// export default LoginPopup;



// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import axios from 'axios'; // To make HTTP requests to the backend

// function LoginPopup({ onClose, openSignUp }) {
//   const [phoneNumber, setPhoneNumber] = useState('');
//   const [name, setName] = useState('');
//   const [verificationCode, setVerificationCode] = useState('');
//   const [isCodeSent, setIsCodeSent] = useState(false);
//   const [isLoading, setIsLoading] = useState(false);
//   const [isSignUp, setIsSignUp] = useState(true); // Toggle between SignUp and SignIn

//   // Function to send phone number and initiate sign-up
//   const sendVerificationCode = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       // Send request to backend to send verification code
//       const response = await axios.post('http://localhost:4000/signup', {
//         phoneNumber,
//         name
//       });

//       if (response.status === 200) {
//         setIsCodeSent(true);
//         alert('Verification code sent!');
//       }
//     } catch (error) {
//       console.error('Error sending verification code:', error);
//       alert('Failed to send verification code');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Function to handle sign-in (verify the phone number with the code)
//   const handleSignIn = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       // Send request to backend to verify phone number
//       const response = await axios.post('http://localhost:4000/signin', {
//         phoneNumber,
//         verificationCode
//       });

//       if (response.status === 200) {
//         alert('Successfully signed in!');
//         onClose(); // Close the popup on successful sign-in
//       }
//     } catch (error) {
//       console.error('Error during sign-in:', error);
//       alert('Failed to verify phone number');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   return (
//     <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
//       <motion.div
//         initial={{ opacity: 0, scale: 0.8 }}
//         animate={{ opacity: 1, scale: 1 }}
//         className="bg-white rounded-lg shadow-lg p-6 w-full max-w-md relative"
//       >
//         <button
//           onClick={onClose}
//           className="absolute top-2 right-2 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center"
//         >
//           &times;
//         </button>

//         <h2 className="text-2xl font-bold text-primary mb-4">
//           {isSignUp ? 'Sign Up' : 'Sign In'}
//         </h2>

//         <form onSubmit={isCodeSent ? handleSignIn : sendVerificationCode}>
//           <div className="mb-4">
//             <label htmlFor="phoneNumber" className="block text-gray-700">Phone Number</label>
//             <input
//               type="text"
//               id="phoneNumber"
//               value={phoneNumber}
//               onChange={(e) => setPhoneNumber(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
//               required
//               placeholder="Enter your phone number"
//             />
//           </div>

//           {isSignUp && (
//             <div className="mb-4">
//               <label htmlFor="name" className="block text-gray-700">Full Name</label>
//               <input
//                 type="text"
//                 id="name"
//                 value={name}
//                 onChange={(e) => setName(e.target.value)}
//                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
//                 required
//                 placeholder="Enter your name"
//               />
//             </div>
//           )}

//           {isCodeSent && (
//             <div className="mb-4">
//               <label htmlFor="verificationCode" className="block text-gray-700">Verification Code</label>
//               <input
//                 type="text"
//                 id="verificationCode"
//                 value={verificationCode}
//                 onChange={(e) => setVerificationCode(e.target.value)}
//                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
//                 required
//                 placeholder="Enter verification code"
//               />
//             </div>
//           )}

//           <button
//             type="submit"
//             className="w-full bg-primary text-white py-2 rounded-lg"
//             disabled={isLoading}
//           >
//             {isLoading ? (isCodeSent ? 'Verifying...' : 'Sending...') : isCodeSent ? 'Sign In' : 'Send Verification Code'}
//           </button>
//         </form>

//         <p className="mt-4 text-center text-gray-700">
//           {isSignUp ? 'Already have an account?' : "Don't have an account?"}{' '}
//           <span
//             className="text-primary hover:underline cursor-pointer"
//             onClick={() => setIsSignUp(!isSignUp)}
//           >
//             {isSignUp ? 'Sign In' : 'Sign Up'}
//           </span>
//         </p>
//       </motion.div>
//     </div>
//   );
// }

// export default LoginPopup;



