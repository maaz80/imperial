"use client";

import Image from "next/image";
import { stats } from "./statsData";
import RollingNumber from "./RollingNumber";

const StatsSection = () => {
     return (
          <section className="grid lg:grid-cols-2">

               {/* Left Image */}

               <div className="relative min-h-112.5 lg:min-h-187.5">

                    <Image
                         src="/stats-image.webp"
                         alt="About"
                         fill
                         className="object-cover"
                    />

               </div>

               {/* Right */}

               <div className="bg-[#0C5B57] flex items-center">

                    <div className="w-full max-w-2xl mx-auto px-3 md:px-8 lg:px-1 py-20">

                         <span className="uppercase tracking-[2px] text-white text-sm">
                              WHO WE ARE
                         </span>

                         <h2 className="text-5xl lg:text-6xl font-light text-white mt-6 leading-12 md:leading-15">
                              UK's Premier
                              <br />
                              Transcription
                              <br />
                              Company
                         </h2>

                         <p className="mt-8 text-white/85 leading-7 md:leading-8">
                              Imperial Consultancy Services has been providing accurate,
                              confidential and reliable transcription solutions for more than two
                              decades.
                         </p>

                         {/* Stats */}

                         <div className="grid grid-cols-1 md:grid-cols-2 gap-y-14 gap-x-10 mt-16">

                              {stats.map((item) => {

                                   const Icon = item.icon;

                                   return (
                                        <div key={item.id}>

                                             <Icon className="text-white text-3xl mb-5" />

                                             <RollingNumber
                                                  value={item.value}
                                                  suffix={item.suffix}
                                             />

                                             <p className="mt-3 text-white/85 text-lg">
                                                  {item.title}
                                             </p>

                                        </div>
                                   );
                              })}

                         </div>

                    </div>

               </div>

          </section>
     );
};

export default StatsSection;