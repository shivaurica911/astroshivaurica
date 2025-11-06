import React, { useState } from 'react';
import { Mic,  Sparkles, Clock, CheckCircle, Star, Moon, Sun, Play,  FileText, Headphones } from 'lucide-react';
import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";

export default function VoiceNotes() {
  const [activeFaq, setActiveFaq] = useState(null);

  const benefits = [
    { 
      icon: <Mic className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Receive clear and precise answers to your life questions, directly recorded by Jay" 
    },
    { 
      icon: <Sparkles className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Get an astrological analysis of your concerns based on your birth chart and planetary positions" 
    },
    { 
      icon: <Star className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Practical remedies and tailored solutions designed to help you overcome challenges" 
    },
    { 
      icon: <Sun className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Harness planetary influences to maximize opportunities and reduce obstacles" 
    },
    { 
      icon: <Moon className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Gain deeper insight into past karmic patterns and actionable steps for a brighter future" 
    },
    { 
      icon: <CheckCircle className="w-6 h-6 text-[#d38f7c]" />, 
      text: "Perfect for those who want guidance on the go – simple, direct, and insightful" 
    }
  ];

  const marriageFeatures = [
    { icon: '✨', text: "Whether the two Kundalis are truly compatible" },
    { icon: '💑', text: "If it's the right decision to move ahead with marriage" },
    { icon: '🔍', text: "Key areas where you both need to adjust or improve for a happy married life" },
    { icon: '👰', text: "Traits and characteristics of your future spouse" },
    { icon: '⏳', text: "When and how you are likely to meet your life partner" },
    { icon: '🌟', text: "The most auspicious time for marriage" },
    { icon: '💔', text: "If divorced, whether your Kundali shows possibilities of a second marriage" },
    { icon: '💝', text: "Whether your current partner is the right choice for you or not" },
    { icon: '❤️', text: "Any questions related to love, relationships, or marriage will be answered" }
  ];

  const marriageRecommended = [
    "Those planning to get married soon",
    "Those confused about continuing with their partner",
    "Those separated/divorced and looking for a fresh start",
    "Those facing multiple choices and confusion",
    "Those seeking compatibility analysis and best timings for marriage"
  ];

  const topicOfChoice = [
    { icon: '💼', text: "Career and professional growth" },
    { icon: '💰', text: "Wealth and financial prosperity" },
    { icon: '🏥', text: "Health and wellness guidance" },
    { icon: '🙏', text: "Spirituality and inner peace" },
    { icon: '📚', text: "Education and learning paths" },
    { icon: '🚀', text: "Business and entrepreneurship" },
    { icon: '🌱', text: "Personal growth and development" }
  ];

  const faqs = [
    { 
      q: "Can I ask multiple questions during the consultation?", 
      a: "Yes, depending on the type of consultation, you can ask up to 4–5 detailed questions." 
    },
    { 
      q: "Can I reschedule or cancel my appointment?", 
      a: "Yes, rescheduling/cancellation is possible if done at least 24 hours before your slot." 
    },
    { 
      q: "How will the consultation be conducted?", 
      a: "Depending on the service – via voice note, audio file, or live session (phone/video call)." 
    },
    { 
      q: "What if I miss my scheduled consultation?", 
      a: "Your session can be rescheduled to the next available date." 
    },
    { 
      q: "What can I expect from the consultation?", 
      a: "Practical guidance, remedies, and deep astrological insights to bring clarity to your concerns." 
    },
    { 
      q: "Can I get a recording of my consultation?", 
      a: "Yes, an audio file can be provided." 
    },
    { 
      q: "Can I ask about my partner's or family member's Kundli?", 
      a: "Yes, provided you share their accurate birth details." 
    },
    { 
      q: "How can I provide feedback about my consultation?", 
      a: "You can share your feedback via email or directly after receiving your consultation files." 
    }
  ];

  return (
    <div className="min-h-screen bg-[#f9f8f6] text-[#141826] font-sans">
      {/* Hero Section */}
      <section className="relative min-h-[320px] md:min-h-[40vw] max-h-[520px] flex items-center justify-center bg-[#f3efe9] overflow-hidden">
      {/* Animated Background */}
      <motion.div
        className="absolute inset-0 bg-[url('../public/image/bg-dark.png')] bg-center bg-cover bg-no-repeat opacity-[0.25]"
        aria-hidden="true"
        animate={{
          backgroundPosition: ["50% 50%", "52% 48%", "50% 50%"],
        }}
        transition={{
          duration: 10,
          ease: "easeInOut",
          repeat: Infinity,
        }}
      />

      {/* Overlay Gradient for Depth */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#f3efe9]/60 to-[#f3efe9]/90 pointer-events-none" />

      {/* Content */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="relative z-10 text-center w-[92vw] max-w-[1100px] mx-auto py-[clamp(32px,6vw,64px)]"
      >
        <motion.span
          className="block font-bold text-[clamp(12px,1.2vw,14px)] tracking-[0.12em] uppercase text-[#d38f7c] mb-[clamp(8px,1.2vw,12px)]"
          animate={{ opacity: [1, 0.6, 1] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          PERSONALIZED GUIDANCE
        </motion.span>

        <motion.h1
          className="font-['DM_Serif_Display'] font-normal leading-[1.05] text-[clamp(36px,7vw,74px)] text-[#141826] mb-[clamp(10px,1.6vw,14px)]"
          whileHover={{ scale: 1.03 }}
          transition={{ type: "spring", stiffness: 100 }}
        >
          Voice Note Consultation
        </motion.h1>

        <p className="mx-auto max-w-[65ch] text-center text-[#475062] text-lg leading-relaxed">
          Experience astrology in the simplest yet powerful way – through a personalized
          voice note recorded specifically for you by Jay.
        </p>
      </motion.div>

      {/* Scroll Down Indicator */}
      <motion.div
        className="absolute bottom-6 left-1/2 -translate-x-1/2 cursor-pointer"
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
        onClick={() =>
          window.scrollTo({ top: window.innerHeight, behavior: "smooth" })
        }
      >
        <ChevronDown className="text-[#d38f7c] w-7 h-7" />
      </motion.div>
    </section>

      {/* Benefits Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-white to-[#f9f8f6] overflow-hidden">
      {/* Animated Background Glow */}
      <motion.div
        className="absolute inset-0 bg-[radial-gradient(circle_at_center,_rgba(211,143,124,0.08),_transparent_70%)] pointer-events-none"
        animate={{
          backgroundPosition: ["50% 50%", "52% 48%", "50% 50%"],
        }}
        transition={{ duration: 10, ease: "easeInOut", repeat: Infinity }}
      />

      {/* Content Wrapper */}
      <div className="relative z-10 w-[92vw] max-w-6xl mx-auto px-4">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <div className="inline-flex items-center gap-3 mb-4">
            <span className="w-12 h-px bg-gradient-to-r from-transparent to-[#d38f7c]" />
            <span className="text-[#d38f7c] font-medium tracking-widest text-sm">
              WHY CHOOSE VOICE NOTES
            </span>
            <span className="w-12 h-px bg-gradient-to-l from-transparent to-[#d38f7c]" />
          </div>

          <h2 className="font-['DM_Serif_Display'] text-4xl md:text-5xl text-[#141826] mb-6">
            Benefits of a Voice Note by Jay
          </h2>
          <p className="text-[#6b7280] max-w-2xl mx-auto text-lg">
            Experience astrology in the simplest yet most powerful way – through a personalized voice note.
          </p>
        </motion.div>

        {/* Benefits Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {benefits.map((benefit, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: index * 0.1,
                ease: "easeOut",
              }}
              viewport={{ once: true }}
              className="bg-white p-7 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group text-center"
            >
              <motion.div
                className="w-16 h-16 mx-auto rounded-xl bg-gradient-to-br from-[#fce9e4] to-[#f8d9d0] flex items-center justify-center text-[#d38f7c] mb-5"
                whileHover={{ scale: 1.15 }}
                transition={{ type: "spring", stiffness: 150 }}
              >
                <motion.div
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  {benefit.icon}
                </motion.div>
              </motion.div>
              <p className="text-[#475062] leading-relaxed">{benefit.text}</p>
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          viewport={{ once: true }}
          className="mt-16 text-center"
        >
          <button className="group relative px-8 py-4 bg-gradient-to-r from-[#d38f7c] to-[#c07f6d] text-white font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#d38f7c]/40">
            <span className="relative z-10 flex items-center justify-center gap-2">
              <Mic className="w-5 h-5" />
              Get Your Personal Voice Note
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-[#c07f6d] to-[#d38f7c] opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </button>
        </motion.div>
      </div>
    </section>

      {/* Marriage Consultation Section */}
      <section className="relative py-[clamp(40px,6vw,80px)] bg-gradient-to-b from-[#f9f8f6] to-[#f5f2ee] overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <div className="absolute -top-20 -left-20 w-80 h-80 bg-[#d38f7c] rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
          <div className="absolute top-1/3 -right-20 w-72 h-72 bg-[#8b5cf6] rounded-full mix-blend-multiply filter blur-3xl opacity-40"></div>
        </div>

        <div className="relative w-[92vw] max-w-[1200px] mx-auto">
          <div className="text-center mb-[clamp(30px,4vw,50px)]">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-12 h-px bg-gradient-to-r from-transparent to-[#d38f7c]"></span>
              <span className="text-[#d38f7c] font-medium tracking-widest text-sm">RELATIONSHIP GUIDANCE</span>
              <span className="w-12 h-px bg-gradient-to-l from-transparent to-[#d38f7c]"></span>
            </div>
            <h2 className="font-['DM_Serif_Display'] font-normal text-[clamp(34px,6.2vw,64px)] text-[#141826] mb-3">
              Marriage Consultation
            </h2>
            <p className="text-[#d38f7c] font-medium text-lg mb-4">Kundali Matching & Relationship Guidance</p>
            <p className="text-[#6b7280] max-w-3xl mx-auto text-lg leading-relaxed">
              Marriage is one of the most important decisions of life – and astrology can reveal the hidden dynamics of compatibility.
            </p>
          </div>

{/* what will be analyzed */}
          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-white/50 backdrop-blur-sm">
            <div className="p-8 md:p-10">
              
              <h3 className="text-2xl font-['DM_Serif_Display'] text-[#141826] mb-8 text-center">What Will Be Analyzed</h3>
              <p className="text-[#475062] mb-8 text-center max-w-3xl mx-auto">
                In this consultation, Abhijit will deeply analyze both Kundalis (yours and your partner's/prospective partner's) to help you understand:
              </p>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4 mb-12">
                {marriageFeatures.map((feature, index) => (
                  <div 
                    key={index} 
                    className="flex items-start gap-3 p-4 rounded-lg hover:bg-[#fef9f7] transition-all duration-200 group"
                  >
                    <span className="text-2xl mt-0.5 group-hover:scale-110 transition-transform duration-300">
                      {feature.icon}
                    </span>
                    <span className="text-[#475062] leading-relaxed text-sm">
                      {feature.text}
                    </span>
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-br from-[#fdf9f8] to-[#fbf3f0] p-8 rounded-xl border border-white/50 mb-8">
                <h4 className="text-xl font-semibold text-[#141826] mb-6 flex items-center gap-2">
                  <CheckCircle className="w-6 h-6 text-[#d38f7c]" />
                  Recommended For People
                </h4>
                <ul className="space-y-3">
                  {marriageRecommended.map((item, index) => (
                    <li key={index} className="flex items-start gap-3 text-[#475062]">
                      <span className="text-[#d38f7c] mt-1">•</span>
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                 {/* Card 1 */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-white/50 shadow-sm">
                <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-[#fce9e4] to-[#f8d9d0] flex items-center justify-center mb-4">
      <FileText className="w-7 h-7 text-[#d38f7c]" />
    </div>
                  <h4 className="font-semibold text-[#141826] mb-3">Required Information</h4>
                  <ul className="space-y-2 text-sm text-[#475062] text-left inline-block">
                    <li className="flex items-start gap-2">
                      <span className="text-[#d38f7c]">•</span>
                      <span>Your current situation explained clearly</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#d38f7c]">•</span>
                      <span>Up to 5 detailed questions related to marriage/relationships</span>
                    </li>
                  </ul>
                </div>

 {/* Card 2 */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-white/50 shadow-sm">
                <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-[#e6f7ff] to-[#bae7ff] flex items-center justify-center mb-4">
      <Headphones className="w-7 h-7 text-[#1890ff]" />
    </div>
                  <h4 className="font-semibold text-[#141826] mb-3">What You'll Receive</h4>
                  <ul className="space-y-2 text-sm text-[#475062] text-left inline-block">
                    <li className="flex items-start gap-2">
                      <span className="text-[#d38f7c]">•</span>
                      <span>A detailed PDF of your birth chart (D1 to D60) including Nakshatras, Dashas & more</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#d38f7c]">•</span>
                      <span>A personal MP3 audio note from Jay, where your questions are answered in detail</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-[#d38f7c]">•</span>
                      <span>Guidance will cover remedies, solutions, and insights unique to your chart</span>
                    </li>
                  </ul>
                </div>

 {/* Card 3 */}
                <div className="bg-white/80 backdrop-blur-sm p-6 rounded-xl border border-white/50 shadow-sm text-center hover:shadow-md transition-all duration-300">
    <div className="w-14 h-14 mx-auto rounded-xl bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7] flex items-center justify-center mb-4">
      <Clock className="w-7 h-7 text-[#22c55e]" />
    </div>
    <h4 className="font-semibold text-[#141826] mb-3">Delivery</h4>
    <p className="text-sm text-[#475062]">
      Files will be sent via email within 2 months of your consultation request.
    </p>
  </div>
              </div>

              <div className="mt-10 text-center">
                <button className="relative group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#d38f7c] to-[#c07f6d] text-white font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#d38f7c]/30">
                  <span className="relative z-10 flex items-center gap-2">
                    <Play className="w-5 h-5" />
                    Book Marriage Consultation
                  </span>
                  <span className="absolute inset-0 bg-gradient-to-r from-[#c07f6d] to-[#d38f7c] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
                </button>
              </div>
            </div>
          </div>
          
        </div>
      </section>

      {/* Topic of Your Choice Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-[#f9f8f6]">
        <div className="w-[92vw] max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-12 h-px bg-gradient-to-r from-transparent to-[#d38f7c]"></span>
              <span className="text-[#d38f7c] font-medium tracking-widest text-sm">CUSTOM CONSULTATION</span>
              <span className="w-12 h-px bg-gradient-to-l from-transparent to-[#d38f7c]"></span>
            </div>
            <h2 className="font-['DM_Serif_Display'] text-4xl md:text-5xl text-[#141826] mb-6">
              Topic of Your Choice
            </h2>
            <p className="text-[#6b7280] max-w-3xl mx-auto text-lg leading-relaxed">
              Not just marriage – you can ask questions related to any aspect of life such as career, health, wealth, spirituality, education, business, or personal growth. This consultation is designed for those who want clarity and direction on multiple areas of life.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12">
            {topicOfChoice.map((topic, index) => (
              <div 
                key={index}
                className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 hover:shadow-md transition-all duration-300 group text-center"
              >
                <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">
                  {topic.icon}
                </div>
                <p className="text-[#475062] font-medium">{topic.text}</p>
              </div>
            ))}
          </div>

          <div className="bg-white rounded-2xl shadow-sm overflow-hidden border border-gray-100 p-8 md:p-10">
            <div className="grid md:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-[#fdf9f8] to-[#fbf3f0] p-6 rounded-xl border border-white/50">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#fce9e4] to-[#f8d9d0] flex items-center justify-center mb-4">
                  <FileText className="w-6 h-6 text-[#d38f7c]" />
                </div>
                <h4 className="font-semibold text-[#141826] mb-3">Required Information</h4>
                <ul className="space-y-2 text-sm text-[#475062]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#d38f7c]">•</span>
                    <span>Up to 4 detailed questions</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#d38f7c]">•</span>
                    <span>Your birth details (date, time, place)</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-[#fdf9f8] to-[#fbf3f0] p-6 rounded-xl border border-white/50">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#e6f7ff] to-[#bae7ff] flex items-center justify-center mb-4">
                  <Headphones className="w-6 h-6 text-[#1890ff]" />
                </div>
                <h4 className="font-semibold text-[#141826] mb-3">What You'll Receive</h4>
                <ul className="space-y-2 text-sm text-[#475062]">
                  <li className="flex items-start gap-2">
                    <span className="text-[#d38f7c]">•</span>
                    <span>A comprehensive PDF birth chart analysis (D1 to D60, Nakshatras, Dashas, planetary placements)</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#d38f7c]">•</span>
                    <span>A custom MP3 audio recording with Jay's detailed answers</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#d38f7c]">•</span>
                    <span>Practical remedies and suggestions aligned with your life's challenges</span>
                  </li>
                </ul>
              </div>

              <div className="bg-gradient-to-br from-[#fdf9f8] to-[#fbf3f0] p-6 rounded-xl border border-white/50">
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-[#f0fdf4] to-[#dcfce7] flex items-center justify-center mb-4">
                  <Clock className="w-6 h-6 text-[#22c55e]" />
                </div>
                <h4 className="font-semibold text-[#141826] mb-3">Delivery</h4>
                <p className="text-sm text-[#475062]">
                  Files will be sent via email within 2 months of your consultation request.
                </p>
              </div>
            </div>

            <div className="mt-10 text-center">
              <button className="relative group inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#d38f7c] to-[#c07f6d] text-white font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#d38f7c]/30">
                <span className="relative z-10 flex items-center gap-2">
                  <Sparkles className="w-5 h-5" />
                  Book Custom Consultation
                </span>
                <span className="absolute inset-0 bg-gradient-to-r from-[#c07f6d] to-[#d38f7c] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-gradient-to-b from-white to-[#fdf9f8]">
        <div className="w-[92vw] max-w-5xl mx-auto px-4">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-12 h-px bg-gradient-to-r from-transparent to-[#d38f7c]"></span>
              <span className="text-[#d38f7c] font-medium tracking-widest text-sm">FAQS</span>
              <span className="w-12 h-px bg-gradient-to-l from-transparent to-[#d38f7c]"></span>
            </div>
            <h2 className="font-['DM_Serif_Display'] text-4xl md:text-5xl text-[#141826] mb-4">
              Have Questions?
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto text-lg">
              Find quick answers to common questions about our voice note consultations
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
    </div>
  );
}