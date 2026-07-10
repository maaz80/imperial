'use client';

import React from 'react';
import { motion } from 'framer-motion';

const logoItems = [
     { src: '/linkedin-1.jpg', alt: 'LinkedIn' },
     { src: '/linton.webp', alt: 'Linton' },
     { src: '/norient.webp', alt: 'Norient' },
     { src: '/primafila.webp', alt: 'Primafila' },
     { src: '/sta.webp', alt: 'STA' },
     { src: '/umass.webp', alt: 'UMass' },
     { src: '/underdog-films.webp', alt: 'Underdog Films' },
     { src: '/uos.webp', alt: 'UOS' },
];

const LogoMarque = () => {
     return (
          <section className="py-12 sm:py-16 bg-white">
               <div className="mx-auto max-w-340 px-6 md:px-10">
                    <div className="mb-8 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                         <div>
                              <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.35em] text-[#105B5C]/80">
                                   Trusted by industry teams
                              </p>

                         </div>
                    </div>

                    <div className="relative overflow-hidden rounded-xl md:rounded-4xl border border-slate-200/80 bg-[#f8fafb] px-4 py-6 shadow-sm sm:px-6">
                         <motion.div
                              className="flex min-w-full items-center gap-1 md:gap-8"
                              animate={{ x: ['0%', '-50%'] }}
                              transition={{ duration: 7, repeat: Infinity, ease: 'linear' }}
                         >
                              {[...logoItems, ...logoItems].map((logo, idx) => (
                                   <div
                                        key={`${logo.alt}-${idx}`}
                                        className="flex min-w-30 items-center justify-center md:min-w-45 lg:min-w-55"
                                   >
                                        <img
                                             src={logo.src}
                                             alt={logo.alt}
                                             className="max-h-10 md:max-h-16 w-auto object-contain opacity-90 transition duration-300 hover:opacity-100"
                                        />
                                   </div>
                              ))}
                         </motion.div>
                    </div>
               </div>
          </section>
     );
};

export default LogoMarque;
