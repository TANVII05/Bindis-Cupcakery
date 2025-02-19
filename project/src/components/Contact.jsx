// import React from 'react';
// import { motion } from 'framer-motion';

// function Contact() {
//   return (
//     <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
//       <motion.div
//         initial={{ opacity: 0, y: 20 }}
//         animate={{ opacity: 1, y: 0 }}
//         transition={{ duration: 0.8 }}
//         className="text-center mb-16"
//       >
//         <h1 className="text-4xl font-bold text-primary mb-6">
//           Contact Us
//         </h1>
//         <p className="text-xl text-gray-600 max-w-3xl mx-auto">
//           Have a question or special order? We'd love to hear from you!
//         </p>
//       </motion.div>

//       <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
//         <motion.div
//           initial={{ opacity: 0, x: -50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8, delay: 0.2 }}
//           className="bg-white p-8 rounded-lg shadow-lg"
//         >
//           <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
//           <form className="space-y-6">
//             <div>
//               <label className="block text-gray-700 mb-2" htmlFor="name">
//                 Name
//               </label>
//               <input
//                 type="text"
//                 id="name"
//                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-gray-700 mb-2" htmlFor="email">
//                 Email
//               </label>
//               <input
//                 type="email"
//                 id="email"
//                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
//                 required
//               />
//             </div>
//             <div>
//               <label className="block text-gray-700 mb-2" htmlFor="message">
//                 Message
//               </label>
//               <textarea
//                 id="message"
//                 rows="4"
//                 className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
//                 required
//               ></textarea>
//             </div>
//             <button
//               type="submit"
//               className="w-full bg-primary text-white py-2 rounded-lg hover:bg-secondary transition-colors"
//             >
//               Send Message
//             </button>
//           </form>
//         </motion.div>

//         <motion.div
//           initial={{ opacity: 0, x: 50 }}
//           animate={{ opacity: 1, x: 0 }}
//           transition={{ duration: 0.8, delay: 0.4 }}
//           className="space-y-8"
//         >
//           <div>
//             <h2 className="text-2xl font-bold text-primary mb-4">Visit Us</h2>
//             <p className="text-gray-600">
//               123 Bakery Street<br />
//               Sweetville, CA 90210
//             </p>
//           </div>

//           <div>
//             <h2 className="text-2xl font-bold text-primary mb-4">Hours</h2>
//             <div className="space-y-2 text-gray-600">
//               <p>Monday - Friday: 7:00 AM - 7:00 PM</p>
//               <p>Saturday: 8:00 AM - 6:00 PM</p>
//               <p>Sunday: 8:00 AM - 3:00 PM</p>
//             </div>
//           </div>

//           <div>
//             <h2 className="text-2xl font-bold text-primary mb-4">Contact</h2>
//             <div className="space-y-2 text-gray-600">
//               <p>Phone: (555) 123-4567</p>
//               <p>Email: hello@sweetdelights.com</p>
//             </div>
//           </div>
//         </motion.div>
//       </div>
//     </div>
//   );
// }

// export default Contact;
import React from 'react';
import { motion } from 'framer-motion';

function Contact() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl font-bold text-primary mb-6">
          Contact Us
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Have a question or special order? We'd love to hear from you!
        </p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
        <motion.div
          initial={{ opacity: 0, x: -50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="bg-white p-8 rounded-lg shadow-lg"
        >
          <h2 className="text-2xl font-bold text-primary mb-6">Send us a Message</h2>
          <form className="space-y-6">
            <div>
              <label className="block text-gray-700 mb-2" htmlFor="name">
                Name
              </label>
              <input
                type="text"
                id="name"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2" htmlFor="email">
                Email
              </label>
              <input
                type="email"
                id="email"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                required
              />
            </div>
            <div>
              <label className="block text-gray-700 mb-2" htmlFor="message">
                Message
              </label>
              <textarea
                id="message"
                rows="4"
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:border-primary"
                required
              ></textarea>
            </div>
            <button
              type="submit"
              className="w-full bg-primary text-white py-2 rounded-lg hover:bg-secondary transition-colors"
            >
              Send Message
            </button>
          </form>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="space-y-8"
        >
          <div>
            <h2 className="text-2xl font-bold text-primary mb-4">Order & Delivery</h2>
            <p className="text-gray-600">
            📍 Serving: Surat & Nearby Areas 
            </p>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary mb-4">Hours</h2>
            <div className="space-y-2 text-gray-600">
              <p>🕒 Monday - Friday: 7:00 AM - 7:00 PM</p>
              <p>🕒 Saturday: 8:00 AM - 6:00 PM</p>
              <p>🕒 Sunday: 8:00 AM - 3:00 PM</p>
            </div>
          </div>

          <div>
            <h2 className="text-2xl font-bold text-primary mb-4">Contact</h2>
            <div className="space-y-2 text-gray-600">
              <p>📞 Phone: (+91) 88491 30189 , (+91) 99786 77790</p>
              <p>📧 Email: hello@sweetdelights.com</p>
            </div>
          </div>

          {/* Google Maps Embed */}
          <div className="overflow-hidden rounded-lg shadow-lg">
            <iframe
              title="Our Location"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.1100554861516!2d-122.41941558468194!3d37.77492957975943!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x808f7e1a3e4d3bfb%3A0x3e7a71f3d72eb8b0!2sBindis%20Cupcakery!5e0!3m2!1sen!2sus!4v1645551445467"
              width="100%"
              height="300"
              style={{ border: "0" }}
              allowFullScreen=""
              loading="lazy"
            ></iframe>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

export default Contact;