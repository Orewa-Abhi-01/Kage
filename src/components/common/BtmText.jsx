// import React, { memo } from "react";

// const BtmText = memo(({ text, position }) => {
//   return (
//     <div className={`btmtext absolute bottom-20 lg:bottom-[3%] lg:${position}-[5%] left-[50%] -translate-x-1/2  `}>
//       <h1 className="font-['FontTen'] text-xl lg:text-4xl leading-snug ">
//         {text.map((line, idx) => (
//           <span key={idx}>
//             {line} <br />
//           </span>
//         ))}
//       </h1>
//     </div>
//   );
// });

// export default BtmText;

import React, { memo } from "react";

const positionClasses = {
  left: "lg:left-[15%]",
  right: "lg:right-[15%]",
};

const BtmText = memo(({ text, position }) => {
  return (
    <div
      className={`btmtext absolute bottom-28 lg:bottom-[3%] 
      left-[50%] -translate-x-1/2
      ${positionClasses[position] || ""}`}
    >
      <h1 className="font-['FontFive'] text-md opacity-70 lg:text-4xl leading-snug ">
        {text.map((line, idx) => (
          <span key={idx}>
            {line}
            <br />
          </span>
        ))}
      </h1>
    </div>
  );
});

export default BtmText;

// tim timati ratoon mein saath hai hum dono yun
// rimjhm aati baarish mein bheeg jaate hai hum dono yun
