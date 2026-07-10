'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

const OurApproachSection = () => {
     const deliverables = [
          "Clarity in complex, multi-speaker audio",
          "Accurate capture of tone, terminology, and intent",
          "Consistent, professional formatting",
          "Direct accountability to a real individual"
     ];

     // Animation Variants
     const containerVariants = {
          hidden: { opacity: 0 },
          visible: {
               opacity: 1,
               transition: {
                    staggerChildren: 0.15,
                    delayChildren: 0.2
               }
          }
     };

     const itemVariants = {
          hidden: { y: 20, opacity: 0 },
          visible: {
               y: 0,
               opacity: 1,
               transition: { type: 'spring', stiffness: 80, damping: 20 }
          }
     };

     return (
          <section className="relative overflow-hidden bg-[#f7fafc] text-[#111827] py-24 font-sans">
               <div className="pointer-events-none absolute right-0 top-10 -z-10 h-72 w-72 rounded-full bg-[#105B5C]/15 blur-3xl" />
               <div className="pointer-events-none absolute left-0 bottom-0 -z-10 h-56 w-56 rounded-full bg-[#E8C881]/20 blur-3xl" />

               <div className="mx-auto flex w-full max-w-340 flex-col gap-14 px-6 md:px-10 lg:grid lg:grid-cols-[1.1fr_0.9fr] lg:items-center lg:gap-12">
                    <motion.div
                         initial="hidden"
                         whileInView="visible"
                         viewport={{ once: true, amount: 0.2 }}
                         variants={containerVariants}
                         className="max-w-2xl"
                    >
                         <motion.span
                              variants={itemVariants}
                              className="inline-flex rounded-full border border-[#105B5C]/20 bg-[#E8F2F1] px-4 py-2 text-sm font-semibold uppercase tracking-[0.25em] text-[#105B5C]"
                         >
                              Our Approach
                         </motion.span>

                         <motion.h2
                              variants={itemVariants}
                              className="mt-8 text-4xl font-semibold leading-tight tracking-tight text-[#0f172a] sm:text-5xl"
                         >
                              A modern transcription process built for speed, clarity, and trustworthy handoff.
                         </motion.h2>

                         <motion.p
                              variants={itemVariants}
                              className="mt-6 text-base leading-8 text-[#475569] sm:text-lg"
                         >
                              We combine experienced human review with a structured workflow so every transcript is precise, context-aware, and ready to use without revision.
                         </motion.p>

                         <motion.div variants={itemVariants} className="mt-10 grid gap-4 sm:grid-cols-2">
                              {deliverables.map((item, idx) => (
                                   <div key={idx} className="rounded-3xl border border-white/80 bg-white/90 px-5 py-5 shadow-[0_20px_45px_rgba(15,23,42,0.08)] backdrop-blur-sm transition duration-300 hover:-translate-y-1 hover:shadow-[0_24px_70px_rgba(15,23,42,0.12)]">
                                        <div className="flex items-center gap-3 text-[#0f172a]">
                                             <div className="flex h-10 w-10 items-center justify-center rounded-2xl bg-[#105B5C] text-white shadow-sm">
                                                  <FiCheck className="h-5 w-5" strokeWidth={3} />
                                             </div>
                                             <p className="text-sm font-semibold leading-snug">{item}</p>
                                        </div>
                                   </div>
                              ))}
                         </motion.div>

                         <motion.div variants={itemVariants} className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
                              <button className="inline-flex items-center justify-center rounded-full bg-[#105B5C] px-8 py-4 text-sm font-semibold text-white transition duration-300 hover:bg-[#0f4b4f] cursor-pointer">
                                   Book a consultation
                              </button>
                              <button className="inline-flex items-center justify-center rounded-full border border-[#105B5C] bg-white px-8 py-4 text-sm font-semibold text-[#105B5C] transition duration-300 hover:bg-[#eff6f6] cursor-pointer">
                                   Learn about our process
                              </button>
                         </motion.div>
                    </motion.div>

                    <motion.div
                         initial={{ opacity: 0, y: 30 }}
                         whileInView={{ opacity: 1, y: 0 }}
                         transition={{ duration: 0.8, ease: 'easeOut' }}
                         viewport={{ once: true }}
                         className="relative overflow-hidden rounded-[34px]"
                    >
                         <div className="absolute inset-x-0 top-0 h-20 " />
                         <img
                              src="/approach.webp"
                              alt="Transcription professional working with 26+ years of excellence"
                              className="h-full min-h-105 w-full object-cover"
                         />
                         <div className="absolute left-6 bottom-6 right-6 rounded-3xl bg-white/95 p-6 shadow-2xl backdrop-blur-md">
                              <p className="text-xs md:text-sm font-semibold uppercase tracking-[0.25em] text-[#105B5C]">Verified human-first transcription</p>
                              <h3 className="mt-3 text-[16px] md:text-2xl font-semibold text-[#0f172a] leading-5 md:leading-7">26+ years of specialist support, with every transcript reviewed by a trained expert.</h3>
                              <p className="mt-4 text-xs md:text-sm leading-4 md:leading-6 text-[#475569]">
                                   Our process ensures every file is delivered clean, accurate, and structured for the next step in your workflow.
                              </p>
                         </div>
                    </motion.div>
               </div>
          </section>
     );
};

export default OurApproachSection;