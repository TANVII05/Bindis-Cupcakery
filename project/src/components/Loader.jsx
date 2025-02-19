import React from 'react';

const Loader = () => {
  return (
    <div className="flex items-center justify-center min-h-[200px]">
      <div className="relative w-24 h-24">
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="w-8 h-8 absolute rounded-full bg-[#ABD1D1] animate-bounce delay-0"></div>
          <div className="w-8 h-8 absolute left-8 rounded-full bg-[#F7E6CA] animate-bounce delay-150"></div>
          <div className="w-8 h-8 absolute left-16 rounded-full bg-[#ABD1D1] animate-bounce delay-300"></div>
        </div>
      </div>
    </div>
  );
};

export default Loader;