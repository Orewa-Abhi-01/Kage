import React, { memo } from 'react'

const Marquee = memo(() => {
  return (
     <div className="marquee absolute top-1/2 left-[40%] w-[90%]">
            <div className="row -translate-x-1/2 -translate-y-1/2 w-full py-5 flex items-center gap-4 whitespace-nowrap">
              {[
                "Moonvale Falls",
                "Ash-Born Warriors",
                "Forbidden Scroll",
                "Jashin’s Curse",
                "Blood-Katana",
                "Divine Priestess",
              ].map((text, idx) => (
                <div
                  key={idx}
                  className="elem flex items-center gap-5 whitespace-nowrap"
                >
                  <h1 className="font-bold font-['FontTwo'] text-5xl text-white drop-shadow-lg">
                    {text}
                  </h1>

                  <div className="imgdiv size-12 rounded-full bg-red-600 overflow-hidden shadow-lg shadow-red-900/60">
                    <img
                      className="w-full h-full object-cover"
                      src="/images/katana.png"
                      alt="Symbol"
                      loading="lazy"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
  )
})

export default Marquee