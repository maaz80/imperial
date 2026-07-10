"use client";

import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useMemo, useState } from "react";

const DIGITS = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

const Digit = ({ number, play, delay }) => {

     return (
          <div className="relative h-16 w-8.25 overflow-hidden">

               <motion.div
                    initial={{ y: 0 }}
                    animate={play ? { y: `${-number * 64}px` } : { y: 0 }}
                    transition={{
                         duration: 1.8,
                         delay,
                         ease: [0.22, 1, 0.36, 1]
                    }}
               >

                    {[...DIGITS, ...DIGITS, ...DIGITS].map((digit, index) => (
                         <div
                              key={index}
                              className="h-16 flex items-center justify-center text-[54px] font-light leading-none text-white"
                         >
                              {digit}
                         </div>
                    ))}

               </motion.div>

          </div>
     );
};

const RollingNumber = ({ value, suffix = "" }) => {

     const { ref, inView } = useInView({
          threshold: 0.5,
          triggerOnce: true,
     });

     const [play, setPlay] = useState(false);

     useEffect(() => {
          if (inView) {
               setTimeout(() => setPlay(true), 300);
          }
     }, [inView]);

     const chars = useMemo(() => value.toString().split(""), [value]);

     return (
          <div ref={ref} className="flex items-end flex-wrap">

               <div className="flex">

                    {chars.map((char, index) => {

                         if (char === ".") {
                              return (
                                   <span
                                        key={index}
                                        className="text-[54px] font-light leading-none text-white"
                                   >
                                        .
                                   </span>
                              );
                         }

                         return (
                              <Digit
                                   key={index}
                                   number={Number(char)}
                                   play={play}
                                   delay={index * .15}
                              />
                         );

                    })}

               </div>

               <span className="text-[54px] font-light leading-none text-white ml-2">
                    {suffix}
               </span>

          </div>
     );
};

export default RollingNumber;