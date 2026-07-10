'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

const TranscriptionServices = () => {
     // Content data for easy management
     const services = [
          "Legal Transcription", "Medical Transcription", "Academic Transcription",
          "Interview Transcription", "Audio Transcription", "Professional Transcription",
          "GP Transcription", "Spanish Transcription"
     ];

     const highlights = [
          { title: "100% Human verified Transcription", desc: "Interpreted, not predicted" },
          { title: "Subject Expertise", desc: "Legal and medical specialists" },
          { title: "Ready-to-Use Transcripts", desc: "No rework, no correction cycles" },
          { title: "Secure by Design", desc: "GDPR-aligned, fully confidential" }
     ];

     // Animation variants
     const containerVariants = {
          hidden: { opacity: 0 },
          visible: {
               opacity: 1,
               transition: {
                    staggerChildren: 0.15, // Smooth sequential animation
                    delayChildren: 0.1
               }
          }
     };

     const itemVariants = {
          hidden: { y: 20, opacity: 0 },
          visible: {
               y: 0,
               opacity: 1,
               transition: { type: 'spring', stiffness: 100, damping: 15 }
          }
     };

     const imageVariants = {
          hidden: { scale: 0.95, opacity: 0 },
          visible: {
               scale: 1,
               opacity: 1,
               transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] }
          }
     };

     return (
          <section className="bg-[#FAF8F3] py-16 md:py-24 font-sans overflow-hidden">
               <motion.div
                    className="max-w-340 mx-auto px-6 md:px-10 lg:px-12 grid grid-cols-1 lg:grid-cols-[1.05fr_0.95fr] gap-10 lg:gap-16 items-start"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={containerVariants}
               >
                    <motion.div className="space-y-7" variants={containerVariants}>
                         <motion.div className="inline-flex items-center rounded-full border border-[#0D4B4E]/15 bg-white/70 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-[#0D4B4E] shadow-sm" variants={itemVariants}>
                              Human-led transcription
                         </motion.div>

                         <motion.h1
                              className="text-[36px] sm:text-[44px] lg:text-[52px] font-semibold leading-[1.05] tracking-[-0.03em] text-[#0D4B4E]"
                              variants={itemVariants}
                         >
                              Transcription services with clarity, accuracy, and trust.
                         </motion.h1>

                         <motion.p
                              className="max-w-2xl text-lg sm:text-xl leading-8 text-[#4A5A5A]"
                              variants={itemVariants}
                         >
                              From legal and medical records to interviews and academic work, we deliver polished transcripts that are precise, secure, and ready to use.
                         </motion.p>

                         <motion.div
                              className="rounded-3xl border border-[#0D4B4E]/10 bg-white/80 p-6 shadow-[0_18px_45px_-22px_rgba(13,75,78,0.35)]"
                              variants={itemVariants}
                         >
                              <p className="text-[17px] leading-8 text-[#4A5A5A]">
                                   Every transcript is handled by a trained specialist, not an automated draft. That means better context, stronger terminology accuracy, and a final result you can trust.
                              </p>
                         </motion.div>

                         <motion.ul
                              className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2"
                              variants={containerVariants}
                         >
                              {services.map((item, idx) => (
                                   <motion.li
                                        key={idx}
                                        className="flex items-center gap-2 rounded-2xl border border-[#0D4B4E]/10 bg-[#F8F5EC] px-3 py-3 text-sm font-medium text-[#2E4A4A] shadow-sm"
                                        variants={itemVariants}
                                   >
                                        <span className="h-2.5 w-2.5 rounded-full bg-[#0D4B4E]"></span>
                                        {item}
                                   </motion.li>
                              ))}
                         </motion.ul>

                         <motion.div className="space-y-3 pt-2" variants={containerVariants}>
                              {highlights.map((item, idx) => (
                                   <motion.div
                                        key={idx}
                                        className="flex items-start gap-3 rounded-2xl border border-[#0D4B4E]/10 bg-white/70 p-4 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-md"
                                        variants={itemVariants}
                                   >
                                        <div className="mt-0.5 rounded-full bg-[#EAF2F1] p-2 text-[#0D4B4E]">
                                             <FiCheck className="text-lg" />
                                        </div>
                                        <div>
                                             <h4 className="text-[16px] font-semibold text-[#0D4B4E]">{item.title}</h4>
                                             <p className="mt-1 text-[15px] leading-7 text-[#4A5A5A]">{item.desc}</p>
                                        </div>
                                   </motion.div>
                              ))}
                         </motion.div>

                         <motion.div className="pt-2" variants={itemVariants}>
                              <motion.button
                                   className="inline-flex items-center gap-2 rounded-full bg-[#0D4B4E] px-7 py-3.5 text-base font-semibold text-white shadow-lg shadow-[#0D4B4E]/20 transition-all duration-300 hover:-translate-y-1 hover:bg-[#09393C] cursor-pointer"
                                   whileHover={{ y: -2, scale: 1.01 }}
                                   whileTap={{ scale: 0.98 }}
                              >
                                   LET'S CONNECT
                                   <FiArrowRight className="text-lg" />
                              </motion.button>
                         </motion.div>
                    </motion.div>

                    <motion.div className="relative" variants={containerVariants}>
                         <div className="absolute inset-0 rounded-4xl  "></div>
                         <motion.div
                              className="relative aspect-4/5 overflow-hidden rounded-4xl"
                              variants={imageVariants}
                         >
                              {/* <div className="absolute inset-0 bg-linear-to-br from-white/20 via-transparent to-[#0D4B4E]/10 z-10"></div> */}
                              <Image
                                   src="/transcription-services-ics-1-1.png"
                                   alt="Transcription services illustration"
                                   fill
                                   className="object-cover hover:scale-103 transition-all duration-500 ease-in-out"
                                   priority
                              />
                         </motion.div>
                    </motion.div>
               </motion.div>
          </section>
     );
};

export default TranscriptionServices;