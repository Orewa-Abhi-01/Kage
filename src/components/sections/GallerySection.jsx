// src/components/sections/GallerySection.jsx
import React, { useState } from 'react';

const GallerySection = () => {
  const [selectedImg, setSelectedImg] = useState(null);

  const images = [
    "https://i.pinimg.com/736x/8c/45/b2/8c45b21a2fa2baff00bb73fa9d46e466.jpg",
    "https://i.pinimg.com/1200x/83/f7/3e/83f73e5b4fb631461485a594595b6418.jpg",
    "https://i.pinimg.com/1200x/a2/63/b7/a263b70ba9bb52b2f5c28e52e52a6dfc.jpg",
    "https://i.pinimg.com/736x/ad/ea/48/adea48385443a92de91d742fbae0f9cb.jpg",
  ];

  return (
    <div className="gallery-section w-full min-h-screen bg-gradient-to-b from-red-900 to-black text-white py-20 px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="font-['FontThree'] text-4xl md:text-6xl text-center mb-16">
          Behold the Art
        </h2>
        <div className="grid md:grid-cols-2 gap-4">
          {images.map((img, idx) => (
            <img
            style={{ transform: "rotate(90deg)"}}
              key={idx}
              src={img}
              alt={`Gallery ${idx + 1}`}
              className="w-full h-72 object-cover rounded-4xl cursor-pointer hover:scale-105 transition-transform duration-300"
              onClick={() => setSelectedImg(img)}
              loading="lazy"
            />
          ))}
        </div>
        {selectedImg && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50" onClick={() => setSelectedImg(null)}>
            <img src={selectedImg} alt="Full size" className="max-w-full max-h-full rounded-2xl"
            style={{transform: "rotate(90deg)"}}
            />
          </div>
        )}
      </div>
    </div>
  );
};

export default GallerySection;