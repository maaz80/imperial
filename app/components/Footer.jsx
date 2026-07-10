"use client";

import React from 'react';
import { motion } from 'framer-motion';
import { FiArrowUpRight } from 'react-icons/fi';

const Footer = () => {
     // Animation for the liquid background orbs
     const blobAnimation = {
          animate: {
               x: [0, 40, -30, 0],
               y: [0, -40, 30, 0],
               scale: [1, 1.2, 0.8, 1],
               transition: {
                    duration: 10,
                    repeat: Infinity,
                    ease: "easeInOut"
               }
          }
     };

     const containerVariants = {
          hidden: { opacity: 0 },
          visible: {
               opacity: 1,
               transition: { staggerChildren: 0.1, delayChildren: 0.2 }
          }
     };

     const itemVariants = {
          hidden: { opacity: 0, y: 20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
     };

     // Footer Data
     const footerLinks = {
          services: ["Transcription", "Translation", "EMR Integration"],
          company: ["About Us", "Careers", "Blog"],
          legal: ["Data Security", "Privacy Policy", "Cookie Policy"],
          socials: ["Facebook", "LinkedIn", "Instagram", "YouTube"]
     };

     return (
          <footer className="relative bg-[#091C1C] overflow-hidden pt-10 md:pt-20 pb-12 text-white">

               {/* === LIQUID BACKGROUND ORBS === */}
               <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    <motion.div
                         variants={blobAnimation} animate="animate"
                         className="absolute top-[-10%] left-[-10%] w-96 h-96 bg-[#105B5C] rounded-full mix-blend-screen filter blur-[120px] opacity-60"
                    />
                    <motion.div
                         variants={blobAnimation} animate="animate"
                         transition={{ duration: 12, delay: 2, repeat: Infinity, ease: "easeInOut" }}
                         className="absolute bottom-[20%] right-[-10%] w-125 h-125 bg-[#C5A065] rounded-full mix-blend-screen filter blur-[150px] opacity-30"
                    />
               </div>

               {/* === GLASS CONTAINER === */}
               <div className="relative z-10 max-w-340 mx-auto px-2 md:px-10 lg:px-12">
                    <motion.div
                         initial="hidden"
                         whileInView="visible"
                         viewport={{ once: true, amount: 0.1 }}
                         variants={containerVariants}
                         className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] p-4 md:p-14 shadow-[0_8px_32px_0_rgba(0,0,0,0.37)]"
                    >
                         {/* Top Section: Links & Info */}
                         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-10 gap-12 lg:gap-8 mb-16">

                              {/* Column 1: Brand & Description */}
                              <motion.div variants={itemVariants} className="lg:col-span-4 lg:pr-8">
                                   <div className="flex items-center gap-3 mb-6">
                                        {/* Replace with your actual white/transparent logo */}
                                        <img
                                             src="/logo-imperial-1.webp"
                                             alt="Imperial Consultancy Services"
                                             className="h-14 object-contain " 
                                        />
                                   </div>
                                   <p className="text-white/70 text-[15px] leading-relaxed max-w-sm">
                                        At Imperial, we help professionals reclaim their time and focus on what truly matters - while we take care of the rest.
                                   </p>
                              </motion.div>

                              {/* Column 2: Services */}
                              <motion.div variants={itemVariants} className="lg:col-span-2">
                                   <h4 className="text-[#F4D98D] font-semibold text-lg mb-6">Services</h4>
                                   <ul className="space-y-4">
                                        {footerLinks.services.map((link, idx) => (
                                             <li key={idx}>
                                                  <a href="#" className="text-white/70 hover:text-white transition-colors duration-300 text-[15px]">
                                                       {link}
                                                  </a>
                                             </li>
                                        ))}
                                   </ul>
                              </motion.div>

                              {/* Column 3: Company */}
                              <motion.div variants={itemVariants} className="lg:col-span-2">
                                   <h4 className="text-[#F4D98D] font-semibold text-lg mb-6">Company</h4>
                                   <ul className="space-y-4">
                                        {footerLinks.company.map((link, idx) => (
                                             <li key={idx}>
                                                  <a href="#" className="text-white/70 hover:text-white transition-colors duration-300 text-[15px]">
                                                       {link}
                                                  </a>
                                             </li>
                                        ))}
                                   </ul>
                              </motion.div>

                              {/* Column 4: Legal */}
                              <motion.div variants={itemVariants} className="lg:col-span-2">
                                   <h4 className="text-[#F4D98D] font-semibold text-lg mb-6">Legal</h4>
                                   <ul className="space-y-4">
                                        {footerLinks.legal.map((link, idx) => (
                                             <li key={idx}>
                                                  <a href="#" className="text-white/70 hover:text-white transition-colors duration-300 text-[15px]">
                                                       {link}
                                                  </a>
                                             </li>
                                        ))}
                                   </ul>
                              </motion.div>

                         </div>

                         {/* Social Links Row */}
                         <motion.div variants={itemVariants} className="flex flex-wrap items-center gap-6 md:gap-10 mb-12">
                              {footerLinks.socials.map((social, idx) => (
                                   <a
                                        key={idx}
                                        href="#"
                                        className="group flex items-center gap-1.5 text-white/80 hover:text-[#F4D98D] transition-colors font-medium text-[15px]"
                                   >
                                        {social}
                                        <FiArrowUpRight className="text-sm transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                                   </a>
                              ))}
                         </motion.div>

                         {/* Divider */}
                         <motion.div variants={itemVariants} className="w-full h-px bg-white/10 mb-8" />

                         {/* Bottom Section: Address & Copyright */}
                         <motion.div
                              variants={itemVariants}
                              className="flex flex-col md:flex-row items-center justify-between gap-4 text-white/50 text-sm text-center md:text-left"
                         >
                              <p>
                                   Regd. Office: 1 Rushmills, Northampton NN4 7YB. UK
                              </p>
                              <p>
                                   COPYRIGHT &copy; {new Date().getFullYear()}. ALL RIGHTS RESERVED.
                              </p>
                         </motion.div>

                    </motion.div>
               </div>
          </footer>
     );
};

export default Footer;