import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { FiArrowRight } from 'react-icons/fi';

const WhoWeAre = () => {
     const [activeIndex, setActiveIndex] = useState(0);
     const [visibleCount, setVisibleCount] = useState(3);

     useEffect(() => {
          const mediaQuery = window.matchMedia('(min-width: 768px)');
          const updateVisibleCount = () => setVisibleCount(mediaQuery.matches ? 3 : 1);

          updateVisibleCount();
          mediaQuery.addEventListener('change', updateVisibleCount);
          return () => mediaQuery.removeEventListener('change', updateVisibleCount);
     }, []);

     // Content adapted into 3 pillars based on the new layout design
     const pillars = [
          {
               title: "Our Foundation",
               desc: "Transcription is our foundation—not an add-on. Other services exist seamlessly to support our transcription clients.",
               imgSrc: "/who-we-are.webp", // Replace with actual image path
          },
          {
               title: "Human Judgment",
               desc: "In a market rushing toward automation, we remain deliberately human. Human judgment remains central to everything we deliver.",
               imgSrc: "/who-we-are.webp", // Replace with actual image path
          },
          {
               title: "Accountability",
               desc: "Trust, discretion, and accountability define our culture, because transcription fundamentally demands responsibility.",
               imgSrc: "/who-we-are.webp", // Replace with actual image path
          },
          {
               title: "Human Judgment",
               desc: "In a market rushing toward automation, we remain deliberately human. Human judgment remains central to everything we deliver.",
               imgSrc: "/who-we-are.webp", // Replace with actual image path
          },
          {
               title: "Accountability",
               desc: "Trust, discretion, and accountability define our culture, because transcription fundamentally demands responsibility.",
               imgSrc: "/who-we-are.webp", // Replace with actual image path
          },
     ];

     useEffect(() => {
          if (activeIndex > Math.max(0, pillars.length - visibleCount)) {
               setActiveIndex(Math.max(0, pillars.length - visibleCount));
          }
     }, [visibleCount, pillars.length, activeIndex]);

     const maxIndex = Math.max(0, pillars.length - visibleCount);

     // Animation Variants
     const containerVariants = {
          hidden: { opacity: 0 },
          visible: {
               opacity: 1,
               transition: { staggerChildren: 0.2, delayChildren: 0.1 }
          }
     };

     const cardVariants = {
          hidden: { y: 30, opacity: 0 },
          visible: {
               y: 0,
               opacity: 1,
               transition: { type: 'spring', stiffness: 80, damping: 20 }
          }
     };

     return (
          <section className="bg-white text-[#2A2A2A] py-20 md:py-32 font-sans overflow-hidden">
               <div className="max-w-340 mx-auto px-6 md:px-10 lg:px-12">

                    {/* Header Section */}
                    <motion.div
                         initial={{ opacity: 0, y: 20 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         viewport={{ once: true, amount: 0.2 }}
                         transition={{ duration: 0.6 }}
                         className="mb-16 md:mb-10"
                    >
                         <p className="text-sm tracking-widest uppercase text-[#4A5A5A] mb-4 font-semibold">
                              Who Are We?
                         </p>
                         <h2 className="text-[32px] md:text-[42px] lg:text-[48px] font-bold text-[#105B5C] leading-tight max-w-4xl tracking-tight">
                              For over 26 years, Imperial Intelligence has built transcription as a core discipline.
                         </h2>
                    </motion.div>

                    {/* 3-Card Carousel Layout */}
                    <motion.div className="relative overflow-hidden" initial="hidden" whileInView="visible" viewport={{ once: true, amount: 0.1 }} variants={containerVariants}>
                         <div className="flex items-center justify-end mb-6 gap-3">
                              <button
                                   type="button"
                                   onClick={() => setActiveIndex(prev => Math.max(prev - 1, 0))}
                                   disabled={activeIndex === 0}
                                   className="rounded-full bg-[#E8C881] px-4 py-2 text-sm font-semibold text-[#2A2A2A] disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#dabc6d] transition-colors cursor-pointer"
                              >
                                   Prev
                              </button>
                              <button
                                   type="button"
                                   onClick={() => setActiveIndex(prev => Math.min(prev + 1, maxIndex))}
                                   disabled={activeIndex >= maxIndex}
                                   className="rounded-full bg-[#0D4B4E] px-4 py-2 text-sm font-semibold text-white disabled:opacity-40 disabled:cursor-not-allowed hover:bg-[#09393C] transition-colors cursor-pointer"
                              >
                                   Next
                              </button>
                         </div>

                         <div className="overflow-hidden">
                              <div
                                   className="flex transition-transform duration-700 ease-out"
                                   style={{ transform: `translateX(-${(activeIndex * 100) / visibleCount}%)` }}
                              >
                                   {pillars.map((pillar, index) => (
                                        <motion.div
                                             key={index}
                                             variants={cardVariants}
                                             className="flex-none group cursor-pointer w-full md:min-w-[calc(100%/3)] md:w-[calc(100%/3)]"
                                        >
                                             <div className="relative aspect-4/5 rounded-lg overflow-hidden mb-5 shadow-sm mx-3">
                                                  <motion.img
                                                       src={pillar.imgSrc}
                                                       alt={pillar.title}
                                                       className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                                                  />
                                             </div>

                                             <div className="px-3">
                                                  <h3 className="text-2xl font-semibold mb-4 text-[#1A1A1A]">
                                                       {pillar.title}
                                                  </h3>
                                                  <p className="text-[#5A5A5A] text-base leading-relaxed">
                                                       {pillar.desc}
                                                  </p>
                                             </div>
                                        </motion.div>
                                   ))}
                              </div>
                         </div>
                    </motion.div>

                    {/* Bottom Action & Scrollbar Progress */}
                    <motion.div
                         initial={{ opacity: 0, mt: 40 }}
                         whileInView={{ opacity: 1, mt: 0 }}
                         viewport={{ once: true }}
                         transition={{ delay: 0.6, duration: 0.8 }}
                         className="mt-5 pt-10"
                    >
                         <div className="w-full h-2 rounded-full bg-gray-200 overflow-hidden">
                              <div
                                   className="h-full bg-[#3B4D3C] transition-all duration-500"
                                   style={{ width: `${((activeIndex + 1) / (pillars.length - visibleCount + 1)) * 100}%` }}
                              />
                         </div>
                    </motion.div>

               </div>
          </section>
     );
};

export default WhoWeAre;