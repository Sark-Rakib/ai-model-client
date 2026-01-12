import React from "react";

const Loading = () => {
  return (
    <div className="fixed inset-0 flex flex-col justify-center items-center bg-black/90 z-50">
      {/* Outer spinning neon rings */}
      <div className="relative w-24 h-24 mb-4">
        <div className="absolute inset-0 rounded-full border-4 border-purple-500 border-opacity-50 animate-spin-slow"></div>
        <div className="absolute inset-3 rounded-full border-4 border-pink-500 border-opacity-70 animate-spin-reverse"></div>
        <div className="absolute inset-6 rounded-full border-4 border-blue-500 border-opacity-70 animate-pulse"></div>
      </div>

      {/* Text */}
      <h2 className="text-white font-bold text-xl neon-text text-center">
        Loading AI Model Inventory Data...
      </h2>
      <p className="text-purple-300 text-sm mt-2 text-center">
        Please wait a moment
      </p>

      {/* Extra glowing dots */}
      <div className="flex space-x-2 mt-3">
        <span className="w-3 h-3 bg-purple-500 rounded-full animate-bounce"></span>
        <span className="w-3 h-3 bg-pink-500 rounded-full animate-bounce animation-delay-150"></span>
        <span className="w-3 h-3 bg-blue-500 rounded-full animate-bounce animation-delay-300"></span>
      </div>
    </div>
  );
};

export default Loading;
