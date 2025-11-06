import React, { useState } from 'react';
import { Mic, Heart, Sparkles, Clock, CheckCircle, HelpCircle, Star, Moon, Sun, Play, Phone, Video, MapPin } from 'lucide-react';
import { motion } from 'framer-motion';

export default function AstrologyConsultation() {
  const [activeFaq, setActiveFaq] = useState(null);

  const benefits = [
    { 
      icon: <Sparkles className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Discover your true strengths and hidden opportunities" 
    },
    { 
      icon: <Star className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Overcome obstacles with tailored astrological remedies" 
    },
    { 
      icon: <CheckCircle className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Receive clarity on relationships, career, health, and finance" 
    },
    { 
      icon: <Sun className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Transform confusion into confidence with practical guidance" 
    },
    { 
      icon: <Moon className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Embrace peace of mind by understanding your karmic journey" 
    },
    { 
      icon: <Heart className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Experience transformation with harmony and balance" 
    }
  ];

  const whyChoose = [
    { 
      icon: '✨', 
      title: "Personalized Guidance",
      text: "Every chart is unique, and so is our solution" 
    },
    { 
      icon: '🔍', 
      title: "Holistic Analysis",
      text: "In-depth study of your birth chart, planetary positions, and karmic cycle" 
    },
    { 
      icon: '💫', 
      title: "Actionable Remedies",
      text: "Simple yet powerful remedies for real-life improvements" 
    },
    { 
      icon: '💡', 
      title: "Clarity & Confidence",
      text: "Get answers to your doubts about career, marriage, health, or finances" 
    },
    { 
      icon: '🌟', 
      title: "Future Insights",
      text: "Prepare yourself for upcoming planetary shifts and life changes" 
    }
  ];

  const faqs = [
    { 
      q: "Can I ask more than one question?", 
      a: "Yes, you are free to ask multiple questions during your consultation." 
    },
    { 
      q: "Can I reschedule or cancel my session?", 
      a: "Absolutely, just inform us at least 24 hours in advance." 
    },
    { 
      q: "How will the consultation be conducted?", 
      a: "Sessions are available via phone, video call, or in person – as per your convenience." 
    },
    { 
      q: "What if I miss my appointment?", 
      a: "Don't worry, we will reschedule at the next available slot." 
    },
    { 
      q: "Can I get a recording of my consultation?", 
      a: "Yes, a recording can be provided upon request." 
    },
    { 
      q: "Can I ask about my partner's or family member's Kundli?", 
      a: "Yes, with their birth details, analysis can be done." 
    },
    { 
      q: "How can I give feedback?", 
      a: "We always value your feedback – you can share it directly with us after the session." 
    }
  ];

  return (
    <div className="min-h-screen bg-[#f9f8f6] text-[#141826] font-sans">
    {/* Hero Section */}
<section className="relative flex items-center justify-center bg-[#f3efe9] overflow-hidden py-[clamp(60px,8vw,120px)]">
  {/* Decorative soft background */}
  <div className="absolute inset-0 bg-[url('../public/image/bg-dark.png')] bg-center bg-cover opacity-[0.15]" />
  <div className="absolute top-[15%] left-[10%] w-[180px] h-[180px] bg-[#f8e3d8]/40 blur-[100px] rounded-full" />
  <div className="absolute bottom-[10%] right-[15%] w-[220px] h-[220px] bg-[#d8ccf8]/50 blur-[120px] rounded-full" />

  <div className="relative z-10 w-[92vw] max-w-[1100px] mx-auto text-center">
    {/* Top Label */}
    <motion.span 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="inline-block uppercase tracking-[0.18em] text-[#d38f7c] text-[clamp(12px,1.2vw,14px)] font-semibold mb-3"
    >
      CONSULTATION BY AHIJIT
    </motion.span>

    {/* Main Heading */}
    <motion.h1 
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="font-['DM_Serif_Display'] font-normal text-[#141826] text-[clamp(36px,7vw,74px)] leading-[1.05] mb-8"
    >
      Unlock Your Destiny With The <br className="hidden sm:block" />
      <span className="text-[#d38f7c]">Wisdom of Astrology</span>
    </motion.h1>

    {/* Divider */}
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 1, delay: 0.5 }}
      className="w-16 h-[3px] mx-auto bg-[#d38f7c] mb-8 rounded-full"
    />

    {/* Subtext */}
    <motion.p 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.4 }}
      className="mx-auto max-w-[68ch] text-[#475062] text-lg leading-relaxed mb-6"
    >
      Your stars hold the key to your hidden strengths and life path. 
      Through a personalized consultation, you can gain clarity, direction, 
      and practical solutions to overcome challenges.
    </motion.p>

    {/* Secondary Description */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.6 }}
      className="relative bg-white/40 backdrop-blur-md border border-white/60 px-6 py-5 rounded-2xl max-w-[650px] mx-auto shadow-sm"
    >
      <p className="text-[#374151] leading-relaxed">
        🌙 Guided by ancient Vedic knowledge, Ahijit helps you align with your true 
        purpose, unlock self-awareness, and embrace inner peace.
      </p>
    </motion.div>

    {/* Quote */}
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, delay: 0.8 }}
      className="mt-8"
    >
      <p className="text-[#d38f7c] italic font-medium text-xl mb-1">
        "Graha balam dharma balam"
      </p>
      <p className="text-[#6b7280] text-sm italic">
        "The strength of the planets becomes the strength of your life"
      </p>
    </motion.div>

    {/* Floating Decorative Dots */}
    <motion.div 
      className="absolute top-1/4 left-12 w-4 h-4 rounded-full bg-[#d38f7c] opacity-30"
      animate={{ y: [0, -15, 0], opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 4, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
    />
    <motion.div 
      className="absolute bottom-1/4 right-12 w-6 h-6 rounded-full bg-[#8b5cf6] opacity-30"
      animate={{ y: [0, 20, 0], opacity: [0.3, 0.6, 0.3] }}
      transition={{ duration: 5, delay: 1, repeat: Infinity, repeatType: "reverse", ease: "easeInOut" }}
    />
  </div>
</section>

      {/* Why Choose Section */}
      <section className="py-[clamp(40px,6vw,80px)] bg-gradient-to-b from-[#fffaf7] to-white">
      <div className="w-[92vw] max-w-[1200px] mx-auto">
        
        {/* Header */}
        <div className="text-center mb-14">
          <h2 className="font-['DM_Serif_Display'] text-[clamp(34px,6vw,60px)] text-[#141826] mb-3">
            Why Choose Our Consultation?
          </h2>
          <p className="max-w-[60ch] mx-auto text-[#5a5a5a] text-lg">
            Discover how our personalized approach brings harmony, direction, and transformation to your life.
          </p>
        </div>

        {/* Cards */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {whyChoose.map((item, i) => (
            <div
              key={i}
              className="group relative bg-white rounded-2xl p-8 shadow-md hover:shadow-lg hover:-translate-y-2 transition-all duration-300 border border-[#f3ebe7]"
            >
              {/* Icon */}
              <div className="absolute -top-6 left-1/2 -translate-x-1/2 w-12 h-12 flex items-center justify-center rounded-full bg-[#f8eae3] text-[#c47a53] shadow-sm">
                {item.icon}
              </div>

              <div className="pt-6 text-center">
                <h3 className="font-semibold text-lg text-[#141826] mb-2">{item.title}</h3>
                <p className="text-[#555] leading-relaxed">{item.text}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>


{/* Benefits Section - Modern Layout */}
<section className="relative py-16 md:py-24 bg-gradient-to-b from-[#fff] to-[#f9f8f6] overflow-hidden">
  {/* Decorative elements */}
  <div className="absolute inset-0 -z-10">
    <div className="absolute top-1/4 -right-40 w-80 h-80 bg-[#f3b48a]/10 rounded-full blur-3xl"></div>
    <div className="absolute bottom-1/4 -left-40 w-96 h-96 bg-[#c47a53]/10 rounded-full blur-3xl"></div>
  </div>

  <div className="container mx-auto px-4 sm:px-6">
    <div className="text-center max-w-4xl mx-auto mb-16">
      <h2 className="font-['DM_Serif_Display'] text-4xl md:text-5xl text-[#141826] mb-6">
        Benefits You'll Experience
      </h2>
      <p className="text-lg text-[#5a5a5a]">
        Transform your life with insights and guidance from the ancient wisdom of Vedic astrology.
      </p>
    </div>

    <div className="grid gap-8 md:grid-cols-2 lg:grid-cols-3">
      {benefits.map((benefit, index) => (
        <motion.div
          key={index}
          className="group relative bg-white rounded-2xl p-8 shadow-sm border border-[#f0f0f0] hover:shadow-lg transition-all duration-300 h-full"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ 
            opacity: 1, 
            y: 0,
            transition: { 
              delay: index * 0.1,
              duration: 0.5
            }
          }}
          viewport={{ once: true }}
        >
          {/* Decorative accent */}
          <div className="absolute top-0 left-0 w-full h-1.5 bg-gradient-to-r from-[#f3b48a] to-[#c47a53] rounded-t-2xl"></div>
          
          <div className="relative z-10">
            <div className="w-16 h-16 flex items-center justify-center mx-auto mb-6 bg-gradient-to-br from-[#f8eae3] to-[#f3d9cf] text-[#c47a53] rounded-2xl text-2xl shadow-sm group-hover:scale-110 transition-transform duration-300">
              {benefit.icon}
            </div>
            <p className="text-center text-[#333] leading-relaxed">{benefit.text}</p>
          </div>

          {/* Hover effect */}
          <div className="absolute inset-0 bg-gradient-to-br from-white to-[#fff9f7] opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl -z-10"></div>
        </motion.div>
      ))}
    </div>

   
  </div>
</section>


     {/* Transformative Section - Flow Layout */}
<section className="relative py-[clamp(50px,6vw,90px)] bg-gradient-to-b from-[#fffdfc] to-[#f9f6f3] overflow-hidden">
  {/* Background Glow */}
  <div className="absolute inset-0">
    <div className="absolute -top-32 left-1/4 w-96 h-96 bg-[#f3b48a]/30 blur-[120px] rounded-full"></div>
    <div className="absolute bottom-0 right-1/3 w-80 h-80 bg-[#c4a7e7]/30 blur-[100px] rounded-full"></div>
  </div>

  <div className="relative w-[92vw] max-w-[1100px] mx-auto text-center">
    {/* Header */}
    <div className="mb-16">
      <h2 className="font-['DM_Serif_Display'] text-[clamp(34px,6vw,60px)] text-[#141826] mb-3">
        A Single Consultation Can Change Your Life
      </h2>
      <p className="text-[#475062] max-w-[70ch] mx-auto">
        Let your journey unfold with purpose. Each step offers deeper understanding, clarity, and balance.
      </p>
    </div>

    {/* Circular Flow Steps */}
    <div className="relative flex flex-col md:flex-row items-center justify-between gap-12 md:gap-0">
      {/* Connector Line */}
      <div className="hidden md:block absolute top-1/2 left-0 w-full h-[2px] bg-gradient-to-r from-[#d38f7c]/20 to-[#8b5cf6]/20 -z-10"></div>

      {/* Step 1 */}
      <div className="relative flex flex-col items-center text-center max-w-xs">
        <div className="w-20 h-20 rounded-full bg-[#fdece6] flex items-center justify-center text-3xl mb-5 shadow-md">
          🔍
        </div>
        <h3 className="font-['DM_Serif_Display'] text-xl text-[#141826] mb-2">Understand the Root Cause</h3>
        <p className="text-[#475062] text-sm">
          Discover the deeper reasons behind your struggles and life challenges.
        </p>
      </div>

      {/* Step 2 */}
      <div className="relative flex flex-col items-center text-center max-w-xs mt-10 md:mt-0">
        <div className="w-20 h-20 rounded-full bg-[#e6f7ff] flex items-center justify-center text-3xl mb-5 shadow-md">
          💡
        </div>
        <h3 className="font-['DM_Serif_Display'] text-xl text-[#141826] mb-2">Find Resonant Solutions</h3>
        <p className="text-[#475062] text-sm">
          Receive practical remedies that align with your lifestyle and beliefs.
        </p>
      </div>

      {/* Step 3 */}
      <div className="relative flex flex-col items-center text-center max-w-xs">
        <div className="w-20 h-20 rounded-full bg-[#f0e8ff] flex items-center justify-center text-3xl mb-5 shadow-md">
          ✨
        </div>
        <h3 className="font-['DM_Serif_Display'] text-xl text-[#141826] mb-2">Experience Transformation</h3>
        <p className="text-[#475062] text-sm">
          Achieve harmony and balance in all aspects of your life journey.
        </p>
      </div>
    </div>

    {/* CTA */}
    <div className="mt-16">
      <button className="px-10 py-4 bg-gradient-to-r from-[#d38f7c] to-[#c07f6d] text-white rounded-full font-medium hover:scale-105 transition-transform duration-300 shadow-md">
        Book Your Consultation Today ✨
      </button>
      <p className="mt-3 text-[#6b7280] text-sm">
        Let the planets guide you toward a brighter future
      </p>
    </div>
  </div>
</section>


      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-[#fdf9f8]">
        <div className="w-[92vw] max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-12 h-px bg-gradient-to-r from-transparent to-[#d38f7c] flex-1"></span>
              <span className="text-[#d38f7c] font-medium tracking-widest text-sm">FAQS</span>
              <span className="w-12 h-px bg-gradient-to-l from-transparent to-[#d38f7c] flex-1"></span>
            </div>
            <h2 className="font-['DM_Serif_Display'] text-4xl md:text-5xl text-[#141826] mb-4">
              Have Questions?
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto text-lg">
              Find quick answers to common questions about our consultation services
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            <div className="space-y-6">
              {faqs.slice(0, Math.ceil(faqs.length / 2)).map((faq, index) => (
                <div 
                  key={index} 
                  className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md"
                >
                  <button
                    onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                    className="w-full text-left p-6 flex justify-between items-center group"
                  >
                    <span className="font-medium text-lg text-[#141826] pr-4 group-hover:text-[#d38f7c] transition-colors">
                      {faq.q}
                    </span>
                    <div className="flex-shrink-0 ml-4">
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${activeFaq === index ? 'bg-[#f8e9e5]' : 'bg-gray-50 group-hover:bg-[#f8e9e5]'}`}>
                        <svg 
                          className={`w-4 h-4 text-[#d38f7c] transform transition-transform duration-300 ${activeFaq === index ? 'rotate-180' : ''}`}
                          fill="none" 
                          viewBox="0 0 24 24" 
                          stroke="currentColor"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </div>
                  </button>
                  <div 
                    className={`overflow-hidden transition-all duration-300 ${activeFaq === index ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                  >
                    <div className="px-6 pb-6 -mt-2 text-[#4b5563] leading-relaxed">
                      {faq.a}
                    </div>
                  </div>
                </div>
              ))}
            </div>
            
            <div className="space-y-6">
              {faqs.slice(Math.ceil(faqs.length / 2)).map((faq, index) => {
                const adjustedIndex = index + Math.ceil(faqs.length / 2);
                return (
                  <div 
                    key={adjustedIndex} 
                    className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden transition-all duration-300 hover:shadow-md"
                  >
                    <button
                      onClick={() => setActiveFaq(activeFaq === adjustedIndex ? null : adjustedIndex)}
                      className="w-full text-left p-6 flex justify-between items-center group"
                    >
                      <span className="font-medium text-lg text-[#141826] pr-4 group-hover:text-[#d38f7c] transition-colors">
                        {faq.q}
                      </span>
                      <div className="flex-shrink-0 ml-4">
                        <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all duration-300 ${activeFaq === adjustedIndex ? 'bg-[#f8e9e5]' : 'bg-gray-50 group-hover:bg-[#f8e9e5]'}`}>
                          <svg 
                            className={`w-4 h-4 text-[#d38f7c] transform transition-transform duration-300 ${activeFaq === adjustedIndex ? 'rotate-180' : ''}`}
                            fill="none" 
                            viewBox="0 0 24 24" 
                            stroke="currentColor"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                          </svg>
                        </div>
                      </div>
                    </button>
                    <div 
                      className={`overflow-hidden transition-all duration-300 ${activeFaq === adjustedIndex ? 'max-h-40 opacity-100' : 'max-h-0 opacity-0'}`}
                    >
                      <div className="px-6 pb-6 -mt-2 text-[#4b5563] leading-relaxed">
                        {faq.a}
                      </div>
                    </div>
                  </div>
                );
              })}
              
              {/* Support Card */}
              <div className="bg-gradient-to-br from-[#fdf6f2] to-[#fcece7] p-6 rounded-xl border border-[#f8d9cf] text-center">
                <div className="w-16 h-16 bg-[#f8e9e5] rounded-full flex items-center justify-center mx-auto mb-4">
                  <svg className="w-8 h-8 text-[#d38f7c]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="1.5" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z"></path>
                  </svg>
                </div>
                <h4 className="text-lg font-medium text-[#141826] mb-2">Still have questions?</h4>
                <p className="text-[#6b7280] mb-4">We're here to help you with any questions about our services.</p>
                <button className="inline-flex items-center text-[#d38f7c] font-medium hover:text-[#b87a68] transition-colors">
                  Contact Support
                  <svg className="w-4 h-4 ml-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7"></path>
                  </svg>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-16 bg-[#f9f8f6] border-t border-gray-100">
        <div className="w-[92vw] max-w-[800px] mx-auto text-center">
          <h2 className="font-['DM_Serif_Display'] font-normal text-3xl md:text-4xl text-[#141826] mb-6">
            Ready for Personalized Astrological Guidance?
          </h2>
          <p className="text-[#475062] mb-8 max-w-2xl mx-auto">
            Book your consultation today and receive personalized insights directly from Jay to transform your life journey.
          </p>
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <button className="bg-[#d38f7c] hover:bg-[#c07f6d] text-white font-medium py-3 px-8 rounded-full transition-colors duration-200">
              Book Consultation
            </button>
            <button className="bg-white hover:bg-gray-50 text-[#d38f7c] font-medium py-3 px-8 rounded-full border border-[#d38f7c] transition-colors duration-200">
              Contact Us
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}