import React, { useState } from 'react';

const items = [
  { id: 1, img: 'crib.jpg', label: 'Crib' },
  { id: 2, img: 'lamp.jpg', label: 'Lamp' },
  { id: 3, img: 'lotion.jpg', label: 'Skincare' },
];

export default function StackedCarousel() {
  const [index, setIndex] = useState(1); // start with the middle item focused

  return (
      // <div className=" bg-black p-8 rounded-3xl w-80">
    // <div className="flex flex-col items-center bg-black p-8 rounded-3xl w-80">
    <div className="flex flex-col items-center bg-black p-8 rounded-3xl w-80">
      <div className="relative h-48 w-full flex items-center justify-center overflow-hidden">
        {items.map((item, i) => {
          // calculate how far this item is from the center
          const offset = i - index;
          const isActive = i === index;

          return (
            <div
              key={item.id}
              onClick={() => setIndex(i)}
              className={`
                absolute transition-all duration-500 ease-in-out cursor-pointer
                bg-white rounded-xl shadow-xl flex items-center justify-center
                ${isActive ? 'z-30 w-32 h-32' : 'z-10 w-24 h-24 opacity-60'}
              `}
              style={{
                transform: `translateX(${offset * 100}px) scale(${isActive ? 1 : 0.8})`,
              }}
            >
              <img src={item.img} className="p-4 object-contain" alt={item.label} />
              
              {/* The Blue Checkmark Overlay */}
              {isActive && (
                <div className="absolute inset-0 bg-white/20 flex items-center justify-center">
                   <div className="bg-blue-500 rounded-full p-1">
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7" />
                      </svg>
                   </div>
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="text-center mt-6 text-white">
        <h3 className="text-lg font-semibold leading-tight">Spend a few minutes researching</h3>
        <p className="text-gray-400 text-sm mt-2 px-4">
          Have ChatGPT dig deep to find products that fit your needs...
        </p>
        <button className="mt-6 w-full bg-white text-black font-bold py-3 rounded-full hover:bg-gray-200 transition">
          Get started
        </button>
      </div>
    </div>
  );
}