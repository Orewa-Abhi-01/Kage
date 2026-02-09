import React from 'react'

const AboutSection = () => {
  return (
    <div className="about-section w-full h-screen bg-gradient-to-b from-black to-red-900 flex items-center justify-center relative overflow-hidden">
      {/* Background Video or Image */}
      <div className="absolute inset-0">
        <img
          src="/images/world/moonvale.jpg"
          alt="Samurai World"
          className="w-full h-full object-cover opacity-30"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/50"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 text-center text-white px-8 max-w-4xl">
        <h2 className="font-['FontThree'] text-4xl md:text-6xl mb-6 text-red-400">
          The Legend Awakens
        </h2>
        <p className="font-['FontSix'] text-lg md:text-xl leading-relaxed mb-8">
          In a world shrouded by eternal night, where ancient curses bind the land,
          a lone warrior rises. KAGE, the shadow samurai, wields the forbidden Blood-Katana
          to shatter the chains of darkness and restore honor to the fallen realms.
        </p>
        <div className="flex flex-col md:flex-row gap-4 justify-center">
          <button className="bg-red-600 hover:bg-red-700 px-8 py-3 rounded-lg font-['FontFour'] text-lg transition-all duration-300 transform hover:scale-105">
            Explore the World
          </button>
          <button className="border-2 border-red-400 hover:bg-red-400 hover:text-black px-8 py-3 rounded-lg font-['FontFour'] text-lg transition-all duration-300">
            Meet the Characters
          </button>
        </div>
      </div>

      {/* Floating Elements */}
      <div className="absolute top-10 left-10 opacity-20">
        <img src="/images/katana.png" alt="Katana" className="w-16 h-16 rotate-45" />
      </div>
      <div className="absolute bottom-10 right-10 opacity-20">
        <img src="/images/katana.png" alt="Katana" className="w-16 h-16 -rotate-45" />
      </div>
    </div>
  )
}

export default AboutSection