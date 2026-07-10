import React from 'react';
import { motion } from 'framer-motion';
import { FiShield, FiAward } from 'react-icons/fi';

const GlobalOperationsBanner = () => {
     // Animation variants
     const containerVariants = {
          hidden: { opacity: 0 },
          visible: {
               opacity: 1,
               transition: {
                    staggerChildren: 0.2,
                    delayChildren: 0.1
               }
          }
     };

     const textVariants = {
          hidden: { opacity: 0, x: -30 },
          visible: {
               opacity: 1,
               x: 0,
               transition: { type: 'spring', stiffness: 80, damping: 20 }
          }
     };

     const cardVariants = {
          hidden: { opacity: 0, y: 30 },
          visible: {
               opacity: 1,
               y: 0,
               transition: { type: 'spring', stiffness: 100, damping: 15 }
          }
     };

     return (
          <section className="relative overflow-hidden py-20 md:py-24 font-sans">

               {/* Liquid background shapes */}
               <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#0D4B4E]/80 via-[#174d56]/40 to-[#ffffff00]" />
               <div className="pointer-events-none absolute -top-24 left-1/2 h-72 w-72 -translate-x-1/2 rounded-full bg-[#36a29f]/20 blur-3xl" />
               <div className="pointer-events-none absolute bottom-0 right-0 h-80 w-80 rounded-full bg-[#f4d98d]/20 blur-3xl" />
               <div className="pointer-events-none absolute top-16 left-6 h-56 w-56 rounded-full bg-[#ffffff]/10 blur-2xl" />

               <motion.div
                    className="relative z-10 mx-auto flex w-full max-w-340 flex-col gap-10 px-3 md:px-10 lg:px-12"
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.25 }}
                    variants={containerVariants}
               >
                    <div className="mx-auto flex w-full max-w-4xl flex-col gap-6 rounded-[40px] bg-white/80 p-5 shadow-[0_40px_120px_rgba(15,23,42,0.18)] backdrop-blur-xl border border-white/80 md:p-12">
                         <motion.div variants={textVariants} className="space-y-5 text-center md:text-left">
                              <p className="text-sm uppercase tracking-[0.35em] text-[#106163]/80">
                                   Global Operations
                              </p>
                              <p className="max-w-3xl text-base leading-6 md:leading-8 text-slate-600 sm:text-lg">
                                   We operate from New York and London with a liquid, human-first process that blends data security, responsive support, and premium quality control.
                              </p>
                         </motion.div>

                         <div className="grid gap-6 lg:grid-cols-[1.35fr_0.9fr] items-center">
                              <motion.div variants={textVariants} className="space-y-6 rounded-4xl bg-[#0e4d56]/95 p-4 md:p-8 text-white shadow-[0_30px_80px_rgba(14,75,78,0.22)] border border-white/10">
                                   <div className="rounded-[28px] bg-[#1f656a]/10 p-1 md:p-6 shadow-inner shadow-[#0e4d56]/10">
                                        <p className="text-sm uppercase tracking-[0.35em] text-[#9ee0da]">
                                             Trusted from two continents
                                        </p>
                                        <h3 className="mt-4 text-2xl font-semibold leading-tight">
                                             London & New York operational wings for global coverage.
                                        </h3>
                                   </div>
                                   <ul className="space-y-4 text-sm leading-7 text-slate-200">
                                        <li>• 24/7 secure transcription review across time zones</li>
                                        <li>• Dedicated onboarding and account oversight</li>
                                        <li>• Live response for compliance, legal, and medical teams</li>
                                   </ul>
                              </motion.div>

                              <motion.div className="grid gap-6" variants={textVariants}>
                                   <motion.div
                                        variants={cardVariants}
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        className="relative overflow-hidden rounded-4xl bg-white/90 p-3 md:p-7 shadow-[0_35px_90px_rgba(15,23,42,0.12)] border border-white/70"
                                   >
                                        <div className="absolute -right-10 top-8 h-24 w-24 rounded-full bg-[#36a29f]/15 blur-2xl" />
                                        <div className="flex items-center gap-4">
                                             <div className="flex h-10 md:h-14 min-w-10 md:min-w-14 items-center justify-center rounded-3xl bg-[#0f5f3e]/10 text-[#0f5f3e] shadow-sm">
                                                  <FiShield className="text-2xl" />
                                             </div>
                                             <div>
                                                  <h4 className="text-xl font-semibold text-slate-950">Data security</h4>
                                                  <p className="mt-1 md:mt-2 text-sm text-slate-600">Encrypted workflows, verified teams, and audit readiness.</p>
                                             </div>
                                        </div>
                                   </motion.div>

                                   <motion.div
                                        variants={cardVariants}
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        className="relative overflow-hidden rounded-4xl bg-white/90 p-3 md:p-7 shadow-[0_35px_90px_rgba(15,23,42,0.12)] border border-white/70"
                                   >
                                        <div className="absolute -left-10 bottom-8 h-20 w-20 rounded-full bg-[#f4d98d]/15 blur-2xl" />
                                        <div className="flex items-center gap-4">
                                             <div className="flex h-10 md:h-14 min-w-10 md:min-w-14 items-center justify-center rounded-3xl bg-[#0f5f3e]/10 text-[#0f5f3e] shadow-sm">
                                                  <FiAward className="text-2xl" />
                                             </div>
                                             <div>
                                                  <h4 className="text-xl font-semibold text-slate-950">Quality assurance</h4>
                                                  <p className="mt-1 md:mt-2 text-sm text-slate-600">Human review at every stage, with consistency and precision built in.</p>
                                             </div>
                                        </div>
                                   </motion.div>
                              </motion.div>
                         </div>
                    </div>
               </motion.div>
          </section>
     );
};

export default GlobalOperationsBanner;