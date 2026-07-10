"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FiUploadCloud, FiSettings, FiCheckSquare, FiFileText } from 'react-icons/fi';

const FourStepProcess = () => {
     // Content derived from the image
     const steps = [
          {
               id: "01",
               title: "Upload Recordings",
               desc: "Your dictations are securely uploaded to our encrypted cloud-based platform.",
               icon: FiUploadCloud,
          },
          {
               id: "02",
               title: "Testing Phase", // Adjusted from the typo in original image
               desc: "A qualified transcriber, assigned by a Team Lead, begins processing your file with full confidentiality.",
               icon: FiSettings,
          },
          {
               id: "03",
               title: "Quality Check",
               desc: "Our Quality Analyst reviews each file line by line to ensure 100% accuracy.",
               icon: FiCheckSquare,
          },
          {
               id: "04",
               title: "Get Transcripts",
               desc: "Your final transcript is delivered overnight - fast, polished, and ready to use.",
               icon: FiFileText,
          }
     ];

     // Animation Variants
     const containerVariants = {
          hidden: { opacity: 0 },
          visible: {
               opacity: 1,
               transition: { staggerChildren: 0.2, delayChildren: 0.1 }
          }
     };

     const cardVariants = {
          hidden: { opacity: 0, y: 30 },
          visible: {
               opacity: 1,
               y: 0,
               transition: { type: 'spring', stiffness: 80, damping: 20 }
          }
     };

     const lineVariants = {
          hidden: { scaleX: 0, opacity: 0 },
          visible: {
               scaleX: 1,
               opacity: 1,
               transition: { duration: 1.5, ease: "easeInOut", delay: 0.5 }
          }
     };

     return (
          <section className="relative bg-[#F7F9F9] py-10 md:py-20 font-sans overflow-hidden">
               <div className="pointer-events-none absolute left-1/2 top-6 h-56 w-56 -translate-x-1/2 rounded-full bg-[#105B5C]/20 blur-3xl" />
               <div className="pointer-events-none absolute right-8 top-20 h-48 w-48 rounded-full bg-[#105B5C]/15 blur-2xl" />
               <div className="pointer-events-none absolute left-10 bottom-10 h-56 w-56 rounded-full bg-[#105B5C]/10 blur-2xl" />
               <div className="pointer-events-none absolute right-1/4 bottom-20 h-40 w-40 rounded-full bg-[#105B5C]/10 blur-3xl" />

               <div className="relative max-w-340 mx-auto px-6 md:px-10 lg:px-12">

                    {/* Header Section */}
                    <div className="text-center max-w-3xl mx-auto mb-6 md:mb-14">
                         <motion.h2
                              initial={{ opacity: 0, y: -20 }}
                              whileInView={{ opacity: 1, y: 0 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.6 }}
                              className="text-[32px] md:text-[62px] font-bold text-[#105B5C] mb-1 tracking-tight"
                         >
                              Our Four Step Process
                         </motion.h2>

                         <motion.p
                              initial={{ opacity: 0 }}
                              whileInView={{ opacity: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.6, delay: 0.2 }}
                              className="text-[17px] md:text-lg text-[#4A5A5A] leading-relaxed mb-5 md:mb-10"
                         >
                              We provide premium transcription & Translation to businesses worldwide, helping you focus on what matters most.
                         </motion.p>

                         {/* Modernized Toggle/Tab Button */}
                         <motion.div
                              initial={{ opacity: 0, scale: 0.9 }}
                              whileInView={{ opacity: 1, scale: 1 }}
                              viewport={{ once: true }}
                              transition={{ duration: 0.5, delay: 0.3 }}
                              className="inline-flex items-center justify-center p-1.5 bg-white rounded-full border border-gray-200 shadow-sm"
                         >
                              <div className="bg-[#0D4B4E] text-white px-8 py-2.5 rounded-full text-sm font-semibold tracking-wide shadow-md">
                                   Transcription / Translation
                              </div>
                         </motion.div>
                    </div>

                    {/* Process Steps Grid */}
                    <div className="relative">

                         {/* Continuous Progress Line (Desktop Only) */}
                         <motion.div
                              className="hidden lg:block absolute top-11.25 left-[12%] right-[12%] h-0.5 bg-[#E2E8F0] origin-left z-0"
                              initial="hidden"
                              whileInView="visible"
                              viewport={{ once: true, amount: 0.5 }}
                         >
                              <motion.div
                                   className="h-full bg-[#105B5C] w-full origin-left"
                                   variants={lineVariants}
                              />
                         </motion.div>

                         <motion.div
                              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 relative z-10"
                              initial="hidden"
                              whileInView="visible"
                              viewport={{ once: true, amount: 0.2 }}
                              variants={containerVariants}
                         >
                              {steps.map((step, index) => (
                                   <motion.div
                                        key={step.id}
                                        variants={cardVariants}
                                        className="group relative bg-white p-8 rounded-2xl shadow-lg shadow-black/5 border border-gray-100 hover:shadow-xl transition-all duration-300 hover:-translate-y-2 flex flex-col items-center text-center"
                                   >
                                        {/* Giant Watermark Number */}
                                        <div className="absolute top-2 right-4 text-7xl font-bold text-gray-50 opacity-80 select-none transition-transform group-hover:scale-110 group-hover:text-gray-200 z-0">
                                             {step.id}
                                        </div>

                                        {/* Icon Container */}
                                        <div className="relative z-10 w-20 h-20 rounded-full bg-[#F4F9F9] border-4 border-white shadow-sm flex items-center justify-center mb-6 group-hover:bg-[#105B5C] transition-colors duration-300">
                                             <step.icon className="text-[32px] text-[#105B5C] group-hover:text-white transition-colors duration-300" />
                                        </div>

                                        {/* Text Content */}
                                        <div className="relative z-10">
                                             <h4 className="text-xl font-bold text-[#1A1A1A] mb-4 group-hover:text-[#105B5C] transition-colors">
                                                  {step.title}
                                             </h4>
                                             <p className="text-[15px] text-[#5A5A5A] leading-relaxed">
                                                  {step.desc}
                                             </p>
                                        </div>

                                        {/* Bottom Accent Line */}
                                        <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-1 bg-[#105B5C] rounded-t-full transition-all duration-300 group-hover:w-1/2"></div>
                                   </motion.div>
                              ))}
                         </motion.div>
                    </div>

               </div>
          </section>
     );
};

export default FourStepProcess;