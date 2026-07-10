import { FaPhoneAlt, FaEnvelope } from "react-icons/fa";
import { IoChevronDown } from "react-icons/io5";
import { HiOutlineMenuAlt3 } from "react-icons/hi";
import Image from "next/image";

const Navbar = () => {
     return (
          <header className="absolute top-0 left-0 w-full z-50">
               {/* Top Bar */}
               <div className="">
                    <div className="max-w-7xl mx-auto px-3 md:px-6 lg:px-10 h-7 md:h-11 flex items-center justify-between text-white text-xs md:text-sm">
                         <div className="flex items-center gap-2">
                              <FaPhoneAlt className="text-white text-sm" />
                              <span className="font-medium">UK: 020 8146 3222</span>
                         </div>

                         <div className="flex items-center gap-2">
                              <FaEnvelope className="text-white text-sm" />
                              <span className="font-medium">
                                   info@imperialintelligence.co.uk
                              </span>
                         </div>
                    </div>
               </div>

               {/* Main Navbar */}
               <nav className="">
                    <div className="max-w-7xl mx-auto px-3 md:px-6 lg:px-10 h-14 md:h-24 flex items-center justify-between">
                         {/* Logo */}
                         <a href="/" className="flex items-center">
                              <Image
                                   src="/logo-imperial-1.webp"
                                   alt="Imperial Consultancy Services"
                                   width={280}
                                   height={80}
                                   priority
                                   className="h-13 w-auto object-contain"
                              />
                         </a>

                         {/* Menu */}
                         <div className="hidden lg:flex items-center gap-10">
                              <button className="group relative inline-flex items-center gap-1 font-medium text-white after:absolute after:left-0 after:-bottom-1.5 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-white after:transition-transform after:duration-300 hover:after:scale-x-100">
                                   Services
                                   <IoChevronDown className="text-sm transition-transform duration-300 group-hover:rotate-180" />
                              </button>

                              <a
                                   href="#"
                                   className="relative inline-flex items-center font-medium text-white after:absolute after:left-0 after:-bottom-1.5 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-white after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                              >
                                   About Us
                              </a>

                              <a
                                   href="#"
                                   className="relative inline-flex items-center font-medium text-white after:absolute after:left-0 after:-bottom-1.5 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-white after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                              >
                                   Pricing
                              </a>

                              <a
                                   href="#"
                                   className="relative inline-flex items-center font-medium text-white after:absolute after:left-0 after:-bottom-1.5 after:h-0.5 after:w-full after:origin-center after:scale-x-0 after:bg-white after:transition-transform after:duration-300 after:ease-out hover:after:scale-x-100"
                              >
                                   Blog
                              </a>

                              <button className="bg-[#0C5B57] hover:bg-[#084844] text-white font-semibold px-8 h-12 rounded-full transition duration-300">
                                   Contact Us
                              </button>
                         </div>

                         {/* Mobile */}
                         <button className="lg:hidden text-white">
                              <svg
                                   xmlns="http://www.w3.org/2000/svg"
                                   className="w-7 h-7"
                                   fill="none"
                                   viewBox="0 0 24 24"
                                   stroke="currentColor"
                                   strokeWidth={2}
                              >
                                   <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M4 6h16M4 12h16M4 18h16"
                                   />
                              </svg>
                         </button>
                    </div>
               </nav>
          </header>
     );
};

export default Navbar;