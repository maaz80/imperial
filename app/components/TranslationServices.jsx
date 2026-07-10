'use client';

import Image from 'next/image';
import { motion } from 'framer-motion';
import { FiCheck, FiArrowRight } from 'react-icons/fi';

const TranslationServices = () => {
     // Content data for easy management
     const highlights = [
          "No machine translation.",
          "No diluted meaning.",
          "Just professional human accuracy."
     ];

     // Animation variants
     const containerVariants = {
          hidden: { opacity: 0 },
          visible: {
               opacity: 1,
               transition: {
                    staggerChildren: 0.15,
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

     const imageMainVariants = {
          hidden: { scale: 0.95, opacity: 0, x: -20 },
          visible: {
               scale: 1,
               opacity: 1,
               x: 0,
               transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] }
          }
     };

     const imageOverlayVariants = {
          hidden: { scale: 0.8, opacity: 0, y: 30 },
          visible: {
               scale: 1,
               opacity: 1,
               y: 0,
               transition: { duration: 0.6, delay: 0.4, ease: "easeOut" }
          }
     };

     return (
          <section className="relative overflow-hidden bg-[#0D4B4E] py-20 md:py-32 text-white">
               <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.16),transparent_35%),radial-gradient(circle_at_bottom_right,rgba(197,160,101,0.18),transparent_30%)]"></div>
               <motion.div
                    className="relative mx-auto grid max-w-340 grid-cols-1 gap-12 px-6 md:px-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16 lg:px-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.2 }}
                    variants={containerVariants}
               >
                    <div className="relative mx-auto w-full max-w-md lg:mx-0 lg:max-w-none">
                         {/* <motion.div
                              className="absolute -inset-4 -rotate-3 rounded-[2.2rem] border border-white/10 bg-white/10"
                              variants={imageMainVariants}
                         /> */}
                         <motion.div
                              className="relative aspect-5/5 overflow-hidden"
                              // style={{ clipPath: "polygon(0 0, 100% 0, 100% 84%, 88% 100%, 0 100%)" }}
                              variants={imageMainVariants}
                         >
                              <Image
                                   src="/translation-service.png"
                                   alt="A professional translation support scene"
                                   fill
                                   className="object-contain"
                                   priority
                              />
                              {/* <div className="absolute inset-0 bg-gradient-to-t from-[#0F172A]/70 via-transparent to-transparent"></div>
                              <div className="absolute bottom-5 left-5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium uppercase tracking-[0.25em] text-white/90 backdrop-blur">
                                   Editorial Series
                              </div> */}
                         </motion.div>
                    </div>

                    <motion.div className="flex flex-col justify-center space-y-7 pt-6 lg:pt-0" variants={containerVariants}>
                         <motion.div className="space-y-4" variants={itemVariants}>
                              <div className="inline-flex w-fit rounded-full border border-[#C5A065]/40 bg-[#C5A065]/10 px-4 py-2 text-sm font-semibold uppercase tracking-[0.24em] text-[#F7D79B]">
                                   Translation Studio
                              </div>
                              <h2 className="max-w-xl text-[36px] font-semibold leading-[1.02] tracking-[-0.03em] text-white sm:text-[44px] lg:text-[50px]">
                                   Translation that feels as refined as the message itself.
                              </h2>
                              <p className="max-w-2xl text-lg leading-8 text-slate-300">
                                   Human specialists preserve tone, nuance, and intent across every document, conversation, and cultural context.
                              </p>
                         </motion.div>

                         <motion.div className="space-y-3 py-2" variants={containerVariants}>
                              {highlights.map((item, idx) => (
                                   <motion.div
                                        key={idx}
                                        className="flex items-start gap-4 rounded-2xl border border-[#C5A065]/30 bg-linear-to-br from-[#C5A065]/15 to-[#C5A065]/5 p-5 shadow-lg shadow-[#C5A065]/10 transition-all duration-300 hover:border-[#C5A065]/50 hover:shadow-lg hover:shadow-[#C5A065]/20"
                                        variants={itemVariants}
                                   >
                                        <div className="mt-1 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#C5A065]/30 text-[#F7D79B]">
                                             <FiCheck className="text-base font-bold" />
                                        </div>
                                        <p className="text-base font-medium leading-6 text-white">{item}</p>
                                   </motion.div>
                              ))}
                         </motion.div>

                         {/* <motion.div className="rounded-[1.5rem] border border-white/10 bg-[#0D4B4E] p-6 shadow-2xl shadow-black/20" variants={itemVariants}>
                              <p className="text-lg leading-8 text-slate-300">
                                   We combine linguistic expertise with strict confidentiality, helping brands and professionals communicate with confidence worldwide.
                              </p> */}
                              <motion.button
                                   className="mt-6 w-55 inline-flex items-center gap-3 rounded-full bg-white px-7 py-3.5 text-base font-semibold text-[#111827] transition-all duration-300 hover:-translate-y-1 hover:bg-white/90 cursor-pointer"
                                   whileHover={{ y: -2, scale: 1.01 }}
                                   whileTap={{ scale: 0.98 }}
                              >
                                   LET'S CONNECT
                                   <FiArrowRight className="text-lg" />
                              </motion.button>
                         {/* </motion.div> */}
                    </motion.div>
               </motion.div>
          </section>
     );
};

export default TranslationServices;