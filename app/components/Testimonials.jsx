"use client";

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FiChevronLeft, FiChevronRight } from 'react-icons/fi';

const Testimonials = () => {
     // Content exactly from your 1st image
     const initialTestimonials = [
          {
               id: 1,
               name: "Jonathan Sims",
               role: "",
               text: "I learned about imperial from a recommendation from a colleague. I chose imperial because of their affordable prices, but in the end it wasn’t the prices that were the main draw? the transcriptions were high-quality and delivered very quickly! Imperial allows me to speed up my qualitative research process significantly. Thank you for your time, and thanks again for your business.",
          },
          {
               id: 2,
               name: "DPhil Viviane Egli",
               role: "",
               text: "Reliability and quickness (also for short-term inquiries). Quick and very good transcriptions. We never had to wait for the transcriptions… Imperial is very reliable and alert. They understand what we need. Very important for us for our relationship with our clients.",
          },
          {
               id: 3,
               name: "Dr ZHOU",
               role: "Babson College",
               text: "Best so far in all of transcription companies I have used. It provides fast turnover (within 24 hours) and relatively accurate transcriptions. The company takes physician comments or feedback seriously. Money-saving and fast transcription.",
          },
          {
               id: 4,
               name: "Dr Maqsoud",
               role: "",
               text: "This is to confirm how grateful I am for all your help and support for the excellent typing of my clinic letters and my academic work.",
          },
          {
               id: 5,
               name: "Dr Young",
               role: "Babson College",
               text: "Company responds to questions/concerns very quickly and corrects errors without delay. Quality of work product is excellent.My reports are accepted as among the best in my field.I have to do a little editing, but basically, the transcriptions are exactly what was dictated with few errors.Questions and possible errors are always communicated back and forth accurately and timely.",
          },
     ];

     const [cards, setCards] = useState(initialTestimonials);
     const [currentIndex, setCurrentIndex] = useState(0);
     const [direction, setDirection] = useState(0);

     const cardCount = cards.length;
     const leftIndex = (currentIndex - 1 + cardCount) % cardCount;
     const rightIndex = (currentIndex + 1) % cardCount;

     const handleNext = () => {
          setDirection(1);
          setCurrentIndex((prev) => (prev + 1) % cardCount);
     };

     const handlePrev = () => {
          setDirection(-1);
          setCurrentIndex((prev) => (prev - 1 + cardCount) % cardCount);
     };

     const cardVariants = {
          left: {
               x: -180,
               y: 20,
               scale: 0.88,
               opacity: 0.72,
               rotate: -3,
               zIndex: 10,
          },
          center: {
               x: 0,
               y: 0,
               scale: 1,
               opacity: 1,
               rotate: 0,
               zIndex: 20,
          },
          right: {
               x: 180,
               y: 10,
               scale: 0.92,
               opacity: 0.78,
               rotate: 3,
               zIndex: 15,
          },
     };

     const transition = {
          type: 'spring',
          stiffness: 190,
          damping: 18,
     };

     return (
          <section className="bg-[#dcf4e8] py-8 md:py-24 px-4 md:px-8 overflow-hidden font-sans">

               {/* Header Section */}
               <div className="mx-auto mb-10 flex max-w-5xl flex-col gap-3 text-center">
                    <p className="text-sm uppercase tracking-[0.35em] text-[#0f5f3e]/80">
                         Testimonials
                    </p>
                    <h2 className="text-4xl font-semibold tracking-tight text-slate-900 sm:text-5xl">
                         A polished three-card testimonial carousel.
                    </h2>
                    <p className="mx-auto mt-2 max-w-2xl text-base leading-6 mdLleading-8 text-slate-600 sm:text-lg">
                         Three cards are visible: a left preview, a strong center hero, and a subtle right card. Use the arrows to shift the carousel with smooth motion.
                    </p>
               </div>

               {/* Card layout */}
               <div className="relative mx-auto flex w-full max-w-245 items-center justify-center px-4 md:px-0">
                    <div className="relative w-full min-h-90 md:min-h-140">
                         {/* <motion.div
                              className="absolute inset-0 rounded-[40px] bg-[#eaf9ee] opacity-90"
                              initial={{ opacity: 0 }}
                              animate={{ opacity: 1 }}
                              transition={{ duration: 0.8 }}
                         /> */}

                         <motion.button
                              onClick={handlePrev}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.96 }}
                              className="absolute -left-6 md:left-0 top-40 md:top-1/2 z-30 -translate-y-1/2 inline-flex h-10 md:h-14 w-10 md:w-14 items-center justify-center rounded-full bg-white/90 text-[#0f5f3e] shadow-[0_18px_50px_rgba(15,97,63,0.15)] transition cursor-pointer"
                         >
                              <FiChevronLeft className="text-2xl" />
                         </motion.button>

                         <motion.div
                              key={cards[leftIndex].id}
                              custom="left"
                              variants={cardVariants}
                              animate="left"
                              transition={transition}
                              className="hidden md:block absolute top-12 left-1/2 z-10 w-[44%] -translate-x-full rounded-4xl border border-[#1f6d4f]/20 bg-[#b9ead6] p-8 shadow-[0_25px_80px_rgba(37,108,61,0.18)]"
                         >
                              <div className="flex items-center gap-3">
                                   <div className="rounded-full bg-white/90 p-4 text-3xl text-[#0f513f] shadow-sm">“</div>
                                   <div>
                                        <p className="text-lg font-semibold text-slate-950">{cards[leftIndex].name}</p>
                                        <p className="text-sm uppercase tracking-[0.25em] text-slate-700/80">
                                             {cards[leftIndex].role || 'Business Leader'}
                                        </p>
                                   </div>
                              </div>
                              <p className="mt-6 text-base leading-7 text-slate-950/90">
                                   {cards[leftIndex].text}
                              </p>
                         </motion.div>

                         <motion.div
                              key={cards[currentIndex].id}
                              custom="center"
                              variants={cardVariants}
                              animate="center"
                              transition={transition}
                              className="absolute top-0 left-1/2 z-20 w-full max-w-180 -translate-x-1/2 rounded-[40px] border border-white bg-white p-6 md:p-10 text-slate-900 shadow-[0_45px_140px_rgba(15,23,42,0.14)] md:w-[58%]"
                         >
                              <div className="flex flex-col gap-1 md:gap-4 sm:flex-row sm:items-center sm:justify-between">
                                   <div>
                                        <p className="text-lg font-semibold">{cards[currentIndex].name}</p>
                                        <p className="text-sm uppercase tracking-[0.25em] text-[#4b5563]/80">January 12, 2025</p>
                                   </div>
                                   <div className="flex items-center gap-1 text-[#f59e0b]">
                                        {[...Array(5)].map((_, i) => (
                                             <span key={i} className="text-xl">★</span>
                                        ))}
                                   </div>
                              </div>
                              <p className="mt-3 md:mt-6 text-sm md:text-base leading-5 md:leading-8 text-slate-700">
                                   {cards[currentIndex].text}
                              </p>
                              {/* <div className="mt-8 flex items-center gap-4 rounded-3xl bg-[#f8faf7] px-5 py-4 text-sm text-slate-600 shadow-sm">
                                   <span className="h-10 w-10 rounded-full bg-[#0f5f3e] text-center leading-10 text-white">A</span>
                                   <span>Recommended by users for speed, accuracy, and quality.</span>
                              </div> */}
                         </motion.div>

                         <motion.div
                              key={cards[rightIndex].id}
                              custom="right"
                              variants={cardVariants}
                              animate="right"
                              transition={transition}
                              className="hidden md:block absolute top-16 left-1/2 z-15 w-[44%] translate-x-[-10%] rounded-4xl border border-white/80 bg-white/95 p-8 shadow-[0_25px_80px_rgba(15,23,42,0.08)] md:w-[42%]"
                         >
                              <div className="flex items-center gap-3">
                                   <div className="rounded-full bg-[#ecf9ed] p-4 text-3xl text-[#0f513f]">“</div>
                                   <div>
                                        <p className="text-lg font-semibold text-slate-900">{cards[rightIndex].name}</p>
                                        <p className="text-sm uppercase tracking-[0.25em] text-slate-600/80">
                                             {cards[rightIndex].role || 'Verified Client'}
                                        </p>
                                   </div>
                              </div>
                              <p className="mt-6 text-xs md:text-base leading-4 md:leading-7 text-slate-700/90">
                                   {cards[rightIndex].text}
                              </p>
                         </motion.div>

                         <motion.button
                              onClick={handleNext}
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.96 }}
                              className="absolute -right-6 md:right-4 top-40 md:top-1/2 z-30 -translate-y-1/2 inline-flex h-10 md:h-14 w-10 md:w-14 items-center justify-center rounded-full bg-[#0f5f3e] text-white shadow-[0_18px_50px_rgba(15,97,63,0.25)] transition"
                         >
                              <FiChevronRight className="text-2xl" />
                         </motion.button>
                    </div>
               </div>
          </section>
     );
};

export default Testimonials;