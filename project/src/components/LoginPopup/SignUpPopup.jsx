// // // // import React, { useState } from 'react';
// // // // import { motion } from 'framer-motion';

// // // // function SignUpPopup({ onClose }) {
// // // //   const [name, setName] = useState('');
// // // //   const [email, setEmail] = useState('');
// // // //   const [password, setPassword] = useState('');
// // // //   const [agree, setAgree] = useState(false);
// // // //   const [isLoginOpen, setIsLoginOpen] = useState(false);

// // // //   const handleSignUp = (e) => {
// // // //     e.preventDefault();
// // // //     // Handle sign-up logic here
// // // //     console.log('Name:', name);
// // // //     console.log('Email:', email);
// // // //     console.log('Password:', password);
// // // //     console.log('Agree to terms:', agree);
// // // //     onClose(); // Close the popup after sign-up
// // // //   };

// // // //   const openLogin = () => {
// // // //     setIsLoginOpen(true);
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
// // // //           <h2 className="text-2xl font-bold text-primary mb-4">Sign Up</h2>
// // // //           <form onSubmit={handleSignUp}>
// // // //             <div className="mb-4">
// // // //               <label htmlFor="name" className="block text-gray-700">Name</label>
// // // //               <input
// // // //                 type="text"
// // // //                 id="name"
// // // //                 value={name}
// // // //                 onChange={(e) => setName(e.target.value)}
// // // //                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// // // //                 required
// // // //               />
// // // //             </div>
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
// // // //             <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">Create Account</button>
// // // //           </form>
// // // //           <p className="mt-4 text-center text-gray-700">
// // // //             Already have an account? <span className="text-primary hover:underline cursor-pointer" onClick={openLogin}>Click here</span>
// // // //           </p>
// // // //         </motion.div>
// // // //       </div>
// // // //       {isLoginOpen && <LoginPopup onClose={() => setIsLoginOpen(false)} />}
// // // //     </>
// // // //   );
// // // // }

// // // // export default SignUpPopup;

// // // import React, { useState } from 'react';
// // // import { motion } from 'framer-motion';
// // // import LoginPopup from './LoginPopup';

// // // function SignUpPopup({ onClose }) {
// // //   const [name, setName] = useState('');
// // //   const [email, setEmail] = useState('');
// // //   const [password, setPassword] = useState('');
// // //   const [agree, setAgree] = useState(false);
// // //   const [isLoginOpen, setIsLoginOpen] = useState(false);

// // //   const handleSignUp = (e) => {
// // //     e.preventDefault();
// // //     // Handle sign-up logic here
// // //     console.log('Name:', name);
// // //     console.log('Email:', email);
// // //     console.log('Password:', password);
// // //     console.log('Agree to terms:', agree);
// // //     onClose(); // Close the popup after sign-up
// // //   };

// // //   const openLogin = () => {
// // //     setIsLoginOpen(true);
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
// // //           <h2 className="text-2xl font-bold text-primary mb-4">Sign Up</h2>
// // //           <form onSubmit={handleSignUp}>
// // //             <div className="mb-4">
// // //               <label htmlFor="name" className="block text-gray-700">Name</label>
// // //               <input
// // //                 type="text"
// // //                 id="name"
// // //                 value={name}
// // //                 onChange={(e) => setName(e.target.value)}
// // //                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// // //                 required
// // //               />
// // //             </div>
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
// // //             <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">Create Account</button>
// // //           </form>
// // //           <p className="mt-4 text-center text-gray-700">
// // //             Already have an account? <span className="text-primary hover:underline cursor-pointer" onClick={openLogin}>Click here</span>
// // //           </p>
// // //         </motion.div>
// // //       </div>
// // //       {isLoginOpen && <LoginPopup onClose={() => setIsLoginOpen(false)} />}
// // //     </>
// // //   );
// // // }

// // // export default SignUpPopup;

// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import LoginPopup from './LoginPopup';

// function SignUpPopup({ onClose, openLogin }) {
//   const [name, setName] = useState('');
//   const [email, setEmail] = useState('');
//   const [password, setPassword] = useState('');
//   const [agree, setAgree] = useState(false);

//   const handleSignUp = (e) => {
//     e.preventDefault();
//     // Handle sign-up logic here
//     console.log('Name:', name);
//     console.log('Email:', email);
//     console.log('Password:', password);
//     console.log('Agree to terms:', agree);
//     onClose(); // Close the popup after sign-up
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
//         <h2 className="text-2xl font-bold text-primary mb-4">Sign Up</h2>
//         <form onSubmit={handleSignUp}>
//           <div className="mb-4">
//             <label htmlFor="name" className="block text-gray-700">Name</label>
//             <input
//               type="text"
//               id="name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
//               required
//             />
//           </div>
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
//           <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">Create Account</button>
//         </form>
//         <p className="mt-4 text-center text-gray-700">
//           Already have an account? <span className="text-primary hover:underline cursor-pointer" onClick={openLogin}>Click here</span>
//         </p>
//       </motion.div>
//     </div>
//   );
// }

// export default SignUpPopup;





import React, { useState } from 'react';
import { motion } from 'framer-motion';
import LoginPopup from './LoginPopup';

function SignUpPopup({ onClose, openLogin }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [agree, setAgree] = useState(false);

  const handleSignUp = (e) => {
    e.preventDefault();
    //Handle sign-up logic here
    console.log('Name:', name);
    console.log('Email:', email);
    console.log('Password:', password);
    console.log('Agree to terms:', agree);
    onClose(); // Close the popup after sign-up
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
        <h2 className="text-2xl font-bold text-primary mb-4">Sign Up</h2>
        <form onSubmit={handleSignUp}>
          <div className="mb-4">
            <label htmlFor="name" className="block text-gray-700">Name</label>
            <input
              type="text"
              id="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
              required
            />
          </div>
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
          <button type="submit" className="w-full bg-primary text-white py-2 rounded-lg">Create Account</button>
        </form>
        <p className="mt-4 text-center text-gray-700">
          Already have an account? <span className="text-primary hover:underline cursor-pointer" onClick={openLogin}>Click here</span>
        </p>
      </motion.div>
    </div>
  );
}

export default SignUpPopup;

// // import React, { useState } from 'react';
// // import { motion } from 'framer-motion';
// // import firebase from 'firebase/app';
// // import 'firebase/auth';
// // import LoginPopup from './LoginPopup';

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

// // function SignUpPopup({ onClose, openLogin }) {
// //   const [name, setName] = useState('');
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

// //   const handleSignUp = (e) => {
// //     e.preventDefault();
// //     const credential = firebase.auth.PhoneAuthProvider.credential(verificationId, otp);
// //     firebase.auth().signInWithCredential(credential)
// //       .then((result) => {
// //         // Handle sign-up logic here
// //         console.log('Name:', name);
// //         console.log('Phone Number:', phoneNumber);
// //         console.log('OTP:', otp);
// //         console.log('Agree to terms:', agree);
// //         onClose(); // Close the popup after sign-up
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
// //         <h2 className="text-2xl font-bold text-primary mb-4">Sign Up</h2>
// //         <form onSubmit={isOtpSent ? handleSignUp : handleSendOtp}>
// //           <div className="mb-4">
// //             <label htmlFor="name" className="block text-gray-700">Name</label>
// //             <input
// //               type="text"
// //               id="name"
// //               value={name}
// //               onChange={(e) => setName(e.target.value)}
// //               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// //               required
// //             />
// //           </div>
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
// //           Already have an account? <span className="text-primary hover:underline cursor-pointer" onClick={openLogin}>Click here</span>
// //         </p>
// //       </motion.div>
// //     </div>
// //   );
// // }

// // export default SignUpPopup;

// // import React, { useState } from 'react';
// // import { motion } from 'framer-motion';
// // import firebase from 'firebase/app';
// // import 'firebase/auth';
// // import LoginPopup from './LoginPopup';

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

// // function SignUpPopup({ onClose, openLogin }) {
// //   const [name, setName] = useState('');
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

// //   const handleSignUp = (e) => {
// //     e.preventDefault();
// //     const credential = firebase.auth.PhoneAuthProvider.credential(verificationId, otp);
// //     firebase.auth().signInWithCredential(credential)
// //       .then((result) => {
// //         result.user.getIdToken().then((idToken) => {
// //           // Send the ID token and phone number to the backend
// //           fetch('/api/register', {
// //             method: 'POST',
// //             headers: {
// //               'Content-Type': 'application/json'
// //             },
// //             body: JSON.stringify({
// //               name: name,
// //               phoneNumber: phoneNumber,
// //               uid: idToken
// //             })
// //           })
// //           .then(response => response.json())
// //           .then(data => {
// //             console.log(data);
// //             onClose(); // Close the popup after sign-up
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
// //         <h2 className="text-2xl font-bold text-primary mb-4">Sign Up</h2>
// //         <form onSubmit={isOtpSent ? handleSignUp : handleSendOtp}>
// //           <div className="mb-4">
// //             <label htmlFor="name" className="block text-gray-700">Name</label>
// //             <input
// //               type="text"
// //               id="name"
// //               value={name}
// //               onChange={(e) => setName(e.target.value)}
// //               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
// //               required
// //             />
// //           </div>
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
// //           Already have an account? <span className="text-primary hover:underline cursor-pointer" onClick={openLogin}>Click here</span>
// //         </p>
// //       </motion.div>
// //     </div>
// //   );
// // }

// // export default SignUpPopup;
// import React, { useState } from 'react';
// import axios from 'axios';

// const SignupPage = ({ handleSwitchForm }) => {
//   const [phoneNumber, setPhoneNumber] = useState('');
//   const [name, setName] = useState('');
//   const [verificationCode, setVerificationCode] = useState('');
//   const [isCodeSent, setIsCodeSent] = useState(false);

//   const sendVerificationCode = async () => {
//     try {
//       await axios.post('http://localhost:5000/signup', { phoneNumber, name });
//       setIsCodeSent(true);
//       alert('Verification code sent.');
//     } catch (error) {
//       console.error('Error:', error);
//       alert('Failed to send verification code.');
//     }
//   };

//   const verifyPhone = async () => {
//     try {
//       await axios.post('http://localhost:5000/signin', { phoneNumber, verificationCode });
//       alert('Phone verified, you are now signed up!');
//     } catch (error) {
//       console.error('Error:', error);
//       alert('Failed to verify phone number.');
//     }
//   };

//   return (
//     <div>
//       <input
//         type="text"
//         value={name}
//         onChange={(e) => setName(e.target.value)}
//         placeholder="Enter your name"
//       />
//       <input
//         type="text"
//         value={phoneNumber}
//         onChange={(e) => setPhoneNumber(e.target.value)}
//         placeholder="Enter phone number"
//       />
//       {!isCodeSent ? (
//         <button onClick={sendVerificationCode}>Send Code</button>
//       ) : (
//         <div>
//           <input
//             type="text"
//             value={verificationCode}
//             onChange={(e) => setVerificationCode(e.target.value)}
//             placeholder="Enter verification code"
//           />
//           <button onClick={verifyPhone}>Verify Phone</button>
//         </div>
//       )}
//     </div>
//   );
// };

// export default SignupPage;

// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import axios from 'axios'; // For making HTTP requests

// function SignUpPopup({ onClose, openLogin }) {
//   const [phoneNumber, setPhoneNumber] = useState('');
//   const [name, setName] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [isCodeSent, setIsCodeSent] = useState(false);
//   const [verificationCode, setVerificationCode] = useState('');

//   // Handle phone number sign-up
//   const handleSignUp = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const response = await axios.post('http://localhost:4000/signup', {
//         phoneNumber,
//         name,
//       });

//       if (response.status === 200) {
//         setIsCodeSent(true);  // Enable the verification code field
//         alert('Verification code sent to your phone!');
//       }
//     } catch (error) {
//       console.error('Error during sign-up:', error);
//       alert('Failed to sign up, please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Handle phone number verification
//   const handleVerification = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const response = await axios.post('http://localhost:4000/signin', {
//         phoneNumber,
//         verificationCode,
//       });

//       if (response.status === 200) {
//         alert('Phone number successfully verified and signed in!');
//         onClose(); // Close the popup after successful sign-in
//       }
//     } catch (error) {
//       console.error('Verification Error:', error);
//       alert('Failed to verify phone number, please check the code.');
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
//         <h2 className="text-2xl font-bold text-primary mb-4">Sign Up</h2>
//         <form onSubmit={isCodeSent ? handleVerification : handleSignUp}>
//           <div className="mb-4">
//             <label htmlFor="name" className="block text-gray-700">Full Name</label>
//             <input
//               type="text"
//               id="name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
//               required
//             />
//           </div>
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

//           <button
//             type="submit"
//             className="w-full bg-primary text-white py-2 rounded-lg"
//             disabled={isLoading}
//           >
//             {isLoading ? (isCodeSent ? 'Verifying...' : 'Sending...') : isCodeSent ? 'Verify Phone' : 'Send Verification Code'}
//           </button>
//         </form>

//         <p className="mt-4 text-center text-gray-700">
//           Already have an account?{' '}
//           <span
//             className="text-primary hover:underline cursor-pointer"
//             onClick={openLogin}
//           >
//             Sign In
//           </span>
//         </p>
//       </motion.div>
//     </div>
//   );
// }

// export default SignUpPopup;

// import React, { useState } from 'react';
// import { motion } from 'framer-motion';
// import axios from 'axios'; // For making HTTP requests

// function SignUpPopup({ onClose, openLogin }) {
//   const [phoneNumber, setPhoneNumber] = useState('');
//   const [name, setName] = useState('');
//   const [isLoading, setIsLoading] = useState(false);
//   const [isCodeSent, setIsCodeSent] = useState(false);
//   const [verificationCode, setVerificationCode] = useState('');

//   // Handle phone number sign-up
//   const handleSignUp = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const response = await axios.post('http://localhost:4000/signup', {
//         phoneNumber,
//         name,
//       });

//       if (response.status === 200) {
//         setIsCodeSent(true);  // Enable the verification code field
//         alert('Verification code sent to your phone!');
//       }
//     } catch (error) {
//       console.error('Error during sign-up:', error);
//       alert('Failed to sign up, please try again.');
//     } finally {
//       setIsLoading(false);
//     }
//   };

//   // Handle phone number verification
//   const handleVerification = async (e) => {
//     e.preventDefault();
//     setIsLoading(true);

//     try {
//       const response = await axios.post('http://localhost:4000/signin', {
//         phoneNumber,
//         verificationCode,
//       });

//       if (response.status === 200) {
//         alert('Phone number successfully verified and signed in!');
//         onClose(); // Close the popup after successful sign-in
//       }
//     } catch (error) {
//       console.error('Verification Error:', error);
//       alert('Failed to verify phone number, please check the code.');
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
//         <h2 className="text-2xl font-bold text-primary mb-4">Sign Up</h2>
//         <form onSubmit={isCodeSent ? handleVerification : handleSignUp}>
//           <div className="mb-4">
//             <label htmlFor="name" className="block text-gray-700">Full Name</label>
//             <input
//               type="text"
//               id="name"
//               value={name}
//               onChange={(e) => setName(e.target.value)}
//               className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-secondary"
//               required
//             />
//           </div>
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

//           <button
//             type="submit"
//             className="w-full bg-primary text-white py-2 rounded-lg"
//             disabled={isLoading}
//           >
//             {isLoading ? (isCodeSent ? 'Verifying...' : 'Sending...') : isCodeSent ? 'Verify Phone' : 'Send Verification Code'}
//           </button>
//         </form>

//         <p className="mt-4 text-center text-gray-700">
//           Already have an account?{' '}
//           <span
//             className="text-primary hover:underline cursor-pointer"
//             onClick={openLogin}
//           >
//             Sign In
//           </span>
//         </p>
//       </motion.div>
//     </div>
//   );
// }

// export default SignUpPopup;