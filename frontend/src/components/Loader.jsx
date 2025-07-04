// import React from 'react';

// const Loader = () => {
//   return (
//     <div className="flex items-center justify-center min-h-[200px]">
//       <div className="relative w-24 h-24">
//         <div className="absolute top-0 left-0 w-full h-full">
//           <div className="w-8 h-8 absolute rounded-full bg-[#ABD1D1] animate-bounce delay-0"></div>
//           <div className="w-8 h-8 absolute left-8 rounded-full bg-[#F7E6CA] animate-bounce delay-150"></div>
//           <div className="w-8 h-8 absolute left-16 rounded-full bg-[#ABD1D1] animate-bounce delay-300"></div>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Loader;

import React from 'react';

const Loader = () => {
  // Escalade Loader by Yoav Kadosh (https://codepen.io/yoavik/pen/abvKXyq)
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="escalade-loader">
        <span />
        <span />
        <span />
        <span />
        <span />
      </div>
      <style>{`
        .escalade-loader {
          display: flex;
          align-items: flex-end;
          height: 48px;
          gap: 6px;
        }
        .escalade-loader span {
          display: block;
          width: 12px;
          height: 12px;
          background: #8E8DBE;
          border-radius: 6px;
          animation: escalade-bounce 1s infinite;
        }
        .escalade-loader span:nth-child(2) {
          animation-delay: 0.1s;
          background: #ABD1D1;
        }
        .escalade-loader span:nth-child(3) {
          animation-delay: 0.2s;
          background: #F7E6CA;
        }
        .escalade-loader span:nth-child(4) {
          animation-delay: 0.3s;
          background: #ABD1D1;
        }
        .escalade-loader span:nth-child(5) {
          animation-delay: 0.4s;
          background: #8E8DBE;
        }
        @keyframes escalade-bounce {
          0%, 100% { transform: scaleY(1); }
          50% { transform: scaleY(2.2); }
        }
      `}</style>
    </div>
  );
};

export default Loader;