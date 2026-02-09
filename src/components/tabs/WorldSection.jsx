import React from "react";
import { WORLD } from "../../data/storyData";

const WorldSection = () => {
  return (
    <section className="world w-full py-16 bg-black text-white">
      <div className="max-w-6xl mx-auto px-4">
        <h2 className='text-3xl md:text-4xl font-["FontSix"] mb-6'>
          The World of {WORLD.name}
        </h2>
        <p className="mb-10 text-sm md:text-base text-gray-300">
          {WORLD.summary}
        </p>

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {WORLD.regions.map((region) => (
            <div
              key={region.name}
              className="region-card bg-white/5 border border-white/10 rounded-xl overflow-hidden hover:-translate-y-1 transition-transform duration-300 relative"
            >
              {/* <img
                src={region.image}
                className="w-full h-40 object-cover"
                alt={region.name}
              /> */}

              <video src={region.video} autoPlay={false} muted={true} loop={true}></video>

              <div className="absolute bottom-0 p-4">
                <h3 className="text-xl font-['FontSix'] mb-2">{region.name}</h3>
                <p className="text-sm text-gray-300">{region.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WorldSection;
