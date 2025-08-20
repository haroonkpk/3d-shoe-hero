import React from "react";
import ModelCanvas from "./compo/ModelCanvas";

export default function App() {
  return (
    <section className="w-full h-auto min-h-screen overflow-hidden bg-gradient-to-b md:bg-gradient-to-r from-black via-gray-900 to-gray-800 flex flex-col md:flex-row items-center justify-between px-6 md:px-12 py-8">
      {/* Left Side Info */}
      <div className="flex flex-col gap-6 max-w-lg text-center md:text-left mb-8 md:mb-0">
        <h1 className="text-3xl md:text-5xl font-extrabold text-white leading-tight">
          Stylish <span className="text-gray-300">Sneakers</span>
        </h1>
        <p className="text-base md:text-lg text-gray-400">
          Experience comfort and style with our latest black & gray edition
          sneakers. Perfect for casual wear and sports.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center md:justify-start">
          <button className="px-6 py-3 rounded-2xl bg-blue-600 text-white font-semibold hover:bg-blue-700 transition">
            Buy Now
          </button>
          <button className="px-6 py-3 rounded-2xl bg-gray-700 text-gray-200 hover:bg-gray-600 transition">
            Learn More
          </button>
        </div>
      </div>

      {/* Right Side 3D Shoe */}
      <div className="w-full md:w-1/2 h-[300px] md:h-[500px]">
        <ModelCanvas />
      </div>
    </section>
  );
}
