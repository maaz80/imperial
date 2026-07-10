"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FiPhone, FiMail, FiMapPin, FiLock } from 'react-icons/fi';

const Contact = () => {
     // Animation for the liquid background orbs
     const blobAnimation = {
          animate: {
               x: [0, 30, -20, 0],
               y: [0, -30, 20, 0],
               scale: [1, 1.1, 0.9, 1],
               transition: {
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut"
               }
          }
     };

     const containerVariants = {
          hidden: { opacity: 0, y: 40 },
          visible: {
               opacity: 1,
               y: 0,
               transition: { duration: 0.8, ease: "easeOut", staggerChildren: 0.2 }
          }
     };

     const itemVariants = {
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
     };

     return (
          <section className="relative min-h-screen bg-[#091C1C] flex items-center justify-center py-12 md:py-20 px-2 md:px-12 overflow-hidden font-sans">

               {/* === LIQUID BACKGROUND ORBS === */}
               <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                         variants={blobAnimation} animate="animate"
                         className="absolute top-[10%] left-[20%] w-72 h-72 md:w-96 md:h-96 bg-[#105B5C] rounded-full mix-blend-screen filter blur-[100px] opacity-70"
                    />
                    <motion.div
                         variants={blobAnimation} animate="animate"
                         transition={{ duration: 10, delay: 1, repeat: Infinity, ease: "easeInOut" }}
                         className="absolute bottom-[10%] right-[20%] w-80 h-80 bg-white rounded-full mix-blend-screen filter blur-[120px] opacity-40"
                    />
                    <motion.div
                         variants={blobAnimation} animate="animate"
                         transition={{ duration: 12, delay: 2, repeat: Infinity, ease: "easeInOut" }}
                         className="absolute top-[40%] left-[50%] w-64 h-64 bg-[#1A8068] rounded-full mix-blend-screen filter blur-[100px] opacity-50 -translate-x-1/2"
                    />
               </div>

               {/* === MAIN GLASS CONTAINER === */}
               <motion.div
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true, amount: 0.1 }}
                    variants={containerVariants}
                    className="relative z-10 w-full max-w-300 grid grid-cols-1 lg:grid-cols-12 gap-0 rounded-[2.5rem] bg-white/5 backdrop-blur-2xl border border-white/10 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)] overflow-hidden"
               >
                    {/* --- LEFT COLUMN: CONTACT INFO (Darker Glass) --- */}
                    <div className="lg:col-span-5 bg-black/20 p-6 md:p-10 lg:p-14 flex flex-col justify-between border-r border-white/5">
                         <motion.div variants={itemVariants}>
                              <h2 className="text-3xl md:text-4xl font-bold text-white mb-10 tracking-wide">
                                   Contact Us
                              </h2>

                              <div className="space-y-10">
                                   {/* Phone */}
                                   <div className="flex flex-col md:flex-row items-start gap-5">
                                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/10 shadow-inner">
                                             <FiPhone className="text-[#F4D98D] text-xl" />
                                        </div>
                                        <div>
                                             <h4 className="text-white/70 text-sm uppercase tracking-wider mb-2 font-medium">Phone</h4>
                                             <p className="text-white font-medium">(UK) 020 8146 3222</p>
                                             <p className="text-white font-medium">(US) +1 347 295 4572</p>
                                        </div>
                                   </div>

                                   {/* Email */}
                                   <div className="flex flex-col md:flex-row items-start gap-5">
                                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/10 shadow-inner">
                                             <FiMail className="text-[#F4D98D] text-xl" />
                                        </div>
                                        <div>
                                             <h4 className="text-white/70 text-sm uppercase tracking-wider mb-2 font-medium">Email</h4>
                                             <a href="mailto:info@imperialintelligence.co.uk" className="text-white font-medium hover:text-[#F4D98D] transition-colors break-all">
                                                  info@imperialintelligence.co.uk
                                             </a>
                                        </div>
                                   </div>

                                   {/* Address */}
                                   <div className="flex flex-col md:flex-row items-start gap-5">
                                        <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center shrink-0 border border-white/10 shadow-inner">
                                             <FiMapPin className="text-[#F4D98D] text-xl" />
                                        </div>
                                        <div>
                                             <h4 className="text-white/70 text-sm uppercase tracking-wider mb-2 font-medium">Address</h4>
                                             <p className="text-white font-medium leading-relaxed mb-4">
                                                  8th Floor, One Canada<br />
                                                  Square, Canary Wharf, E14<br />
                                                  5AA. UK
                                             </p>
                                             <p className="text-white font-medium leading-relaxed">
                                                  200 Riverside Blvd, Ste 7N,<br />
                                                  New York, NY 10069. USA
                                             </p>
                                        </div>
                                   </div>
                              </div>
                         </motion.div>
                    </div>

                    {/* --- RIGHT COLUMN: FORM (Lighter Glass) --- */}
                    <div className="lg:col-span-7 p-6 md:p-10 lg:p-14">
                         <motion.div variants={itemVariants} className="mb-10">
                              <h3 className="text-2xl md:text-3xl font-bold text-white mb-2 drop-shadow-md">
                                   Start Your Free Trial Today
                              </h3>
                              <p className="text-white/80 text-lg">
                                   Reliable Services, Quality Results
                              </p>
                         </motion.div>

                         <form className="space-y-6">
                              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                   {/* Full Name */}
                                   <motion.div variants={itemVariants}>
                                        <input
                                             type="text"
                                             placeholder="Full Name*"
                                             required
                                             className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/50 outline-none focus:bg-white/10 focus:border-white/30 transition-all backdrop-blur-md"
                                        />
                                   </motion.div>

                                   {/* Email */}
                                   <motion.div variants={itemVariants}>
                                        <input
                                             type="email"
                                             placeholder="Email*"
                                             required
                                             className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/50 outline-none focus:bg-white/10 focus:border-white/30 transition-all backdrop-blur-md"
                                        />
                                   </motion.div>

                                   {/* Company Name */}
                                   <motion.div variants={itemVariants}>
                                        <input
                                             type="text"
                                             placeholder="Company Name"
                                             className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/50 outline-none focus:bg-white/10 focus:border-white/30 transition-all backdrop-blur-md"
                                        />
                                   </motion.div>

                                   {/* Service Interested In */}
                                   <motion.div variants={itemVariants}>
                                        <select
                                             className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white/80 outline-none focus:bg-white/10 focus:border-white/30 transition-all backdrop-blur-md appearance-none cursor-pointer"
                                             defaultValue=""
                                        >
                                             <option value="" disabled className="bg-[#091C1C] text-white">Service Interested In</option>
                                             <option value="legal" className="bg-[#091C1C] text-white">Legal Transcription</option>
                                             <option value="medical" className="bg-[#091C1C] text-white">Medical Transcription</option>
                                             <option value="academic" className="bg-[#091C1C] text-white">Academic Transcription</option>
                                             <option value="translation" className="bg-[#091C1C] text-white">Translation Services</option>
                                        </select>
                                   </motion.div>
                              </div>

                              {/* Message Textarea */}
                              <motion.div variants={itemVariants}>
                                   <textarea
                                        placeholder="Message"
                                        rows={4}
                                        className="w-full bg-white/5 border border-white/10 rounded-xl px-5 py-4 text-white placeholder-white/50 outline-none focus:bg-white/10 focus:border-white/30 transition-all backdrop-blur-md resize-none"
                                   ></textarea>
                              </motion.div>

                              {/* Submit Button */}
                              <motion.div variants={itemVariants} className="pt-4">
                                   <motion.button
                                        whileHover={{ scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        type="submit"
                                        className="bg-white text-[#091C1C] px-8 py-4 rounded-xl font-bold text-[16px] flex items-center justify-center gap-3 shadow-[0_0_20px_rgba(244,217,141,0.3)] hover:shadow-[0_0_30px_rgba(244,217,141,0.5)] transition-shadow w-full sm:w-auto"
                                   >
                                        Start Free Trial
                                        <FiLock className="text-lg" strokeWidth={2.5} />
                                   </motion.button>
                              </motion.div>
                         </form>
                    </div>
               </motion.div>
          </section>
     );
};

export default Contact;