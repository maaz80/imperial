import { useEffect, useState } from "react";
import { HiMinus, HiPlus } from "react-icons/hi";

const defaultFaqs = [
     {
          question: "1. What transcription services does Imperial Intelligence provide?",
          answer: "Imperial Intelligence delivers professionally curated, human-led transcription services tailored for high-stakes use. Our offerings include intelligent verbatim, full verbatim, and edited transcription, with optional speaker identification and time-stamping. Each transcript is produced with precision, context awareness, and formatting suitable for legal, medical, academic, and corporate use."
     },
     {
          question: "2. How quickly can Imperial deliver transcripts?",
          answer: "Turnaround times are structured around client urgency and business impact. We offer both standard and expedited delivery options, supported by dedicated capacity planning. Unlike automated services, our timelines reflect human accuracy without compromise, even for complex or sensitive recordings."
     },
     {
          question: "3. How secure and confidential are Imperial’s transcription services?",
          answer: "Confidentiality is non-negotiable at Imperial. All files are processed under strict GDPR-compliant workflows, secure access controls, and confidentiality agreements. Data security is embedded at every stage-from receipt to final delivery-ensuring complete protection of sensitive information."
     },
     {
          question: "4. How are files submitted securely?",
          answer: "Clients can upload files via our secure online portal, encrypted email, or approved cloud links. Our onboarding team provides hands-on support to ensure a smooth, secure, and auditable submission process from day one."
     },
     {
          question: "5. Who actually works on my files?",
          answer: "Every file is handled exclusively by trained human transcription specialists with subject-matter expertise relevant to the content. Each transcript passes through a review and quality-control process to ensure accuracy, confidentiality, and contextual integrity before delivery."
     },
     {
          question: "6. Can Imperial handle poor-quality or complex audio?",
          answer: "Yes. Our specialists are experienced in transcribing recordings with background noise, multiple speakers, accents, or challenging audio conditions. While clarity improves accuracy, our human-led approach allows for interpretation, judgment, and correction-capabilities automated tools simply cannot replicate."
     },
     {
          question: "7. Does Imperial use AI or automated transcription software?",
          answer: "No. Imperial Intelligence is deliberately human-led. We do not use AI or automated transcription engines to generate reports. Technology is used only to support secure workflows and operational efficiency, never to replace human judgment. This ensures accountability, confidentiality, and reliability—especially in legal and medical contexts where AI errors carry real risk."
     },
     {
          question: "8. Which industries does Imperial Intelligence support?",
          answer: "Imperial works with legal professionals, healthcare providers, academic researchers, and corporate clients who require precision, discretion, and accountability. Our services are trusted for court proceedings, medical documentation, qualitative research, and business-critical communications."
     },
     {
          question: "9. Can transcripts be customised to specific standards or formats?",
          answer: "Absolutely. We deliver transcripts tailored to client-specific templates, formatting standards, and regulatory requirements, including court-ready formats, medical documentation protocols, and internal organisational styles. Precision formatting is treated as a core requirement—not an add-on."
     }
];
const Faq = () => {
     const [faqs, setFaqs] = useState(defaultFaqs);
     const [activeIndex, setActiveIndex] = useState(0);
     const toggleFaq = (index) => {
          setActiveIndex(index === activeIndex ? null : index);
     };

     return (
          <section className={`bg-white relative z-999 px-3 md:px-10 lg:px-10  py-10 md:py-16`}>

               <div className="max-w-330 mx-auto">

                    {/* Heading */}

                    <h3 className="text-start leading-12 md:leading-15 lg:leading-21 text-[36px] md:text-[56px] lg:text-[62px] 2xl:text-[96px] mb-12 md:mb-16  font-semibold md:font-bold text-[#0D4B4E]">
                         Why Professionals Choose Imperial Intelligence
                    </h3>

                    {/* FAQ */}

                    <div className="space-y-6 cursor-pointer text-neutral-900">

                         {faqs.map((faq, index) => {

                              const isOpen = activeIndex === index;

                              return (
                                   <div
                                        key={index}
                                        className="border-b border-gray-300 pb-6"
                                   >

                                        {/* Question */}

                                        <button
                                             onClick={() => toggleFaq(index)}
                                             className="w-full flex justify-between items-center text-left"
                                        >

                                             <span
                                                  className={`text-[18px] md:text-[24px] cursor-pointer transition ${isOpen ? "text-[#0D4B4E]" : "text-dark-black"
                                                       }`}
                                             >
                                                  {faq.question || faq.ques}
                                             </span>

                                             <span className="relative text-lg md:text-xl w-5 h-5 inline-block">

                                                  <HiPlus
                                                       className={`absolute inset-0 cursor-pointer transition-all duration-300 ${isOpen ? "opacity-0 rotate-180" : "opacity-100 rotate-0"
                                                            }`}
                                                  />

                                                  <HiMinus
                                                       className={`absolute text-[#0D4B4E] cursor-pointer inset-0 transition-all duration-300 ${isOpen ? "opacity-100 rotate-0" : "opacity-0 -rotate-180"
                                                            }`}
                                                  />

                                             </span>

                                        </button>

                                        {/* Answer */}

                                        <div
                                             className={`grid transition-all duration-300 ${isOpen
                                                  ? "grid-rows-[1fr] mt-4"
                                                  : "grid-rows-[0fr]"
                                                  }`}
                                        >

                                             <div className="overflow-hidden">

                                                  <p className="text-dark-black  text-[12px] md:text-[16px] lg:text-[18px] leading-5 md:leading-6 lg:leading-8">
                                                       {faq.answer || faq.ans}
                                                  </p>

                                             </div>

                                        </div>

                                   </div>
                              );
                         })}

                    </div>

               </div>

          </section>
     );
};

export default Faq;