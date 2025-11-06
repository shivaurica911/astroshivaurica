import React, { useState } from 'react';
import { Hash, Heart, Sparkles, Clock, CheckCircle, Star, Calendar, MessageCircle, ChevronDown, Video, Sparkle } from 'lucide-react';
import {  PlayCircle } from 'lucide-react';
import { motion } from 'framer-motion';

export default function NumerologyConsultation() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');

  const whatYouReceive = [
    { 
      icon: <Video className="w-5 h-5" />, 
      text: "Live, interactive video consultation with our experienced numerology expert" 
    },
    { 
      icon: <Hash className="w-5 h-5" />, 
      text: "Comprehensive compatibility analysis of both partners' numerology charts" 
    },
    { 
      icon: <Heart className="w-5 h-5" />, 
      text: "Insights into your emotional, intellectual, and spiritual alignment" 
    },
    { 
      icon: <Calendar className="w-5 h-5" />, 
      text: "Evaluation of current cycles and upcoming transitions that affect your bond" 
    },
    { 
      icon: <Star className="w-5 h-5" />, 
      text: "Guidance on important dates, periods, and key opportunities" 
    },
    { 
      icon: <MessageCircle className="w-5 h-5" />, 
      text: "Personalized suggestions to improve communication, trust, and harmony" 
    },
    { 
      icon: <Sparkles className="w-5 h-5" />, 
      text: "Specific numerology-based remedies, mantras, and rituals" 
    },
    { 
      icon: <Hash className="w-5 h-5" />, 
      text: "Optional gemstone and number-based suggestions tailored to your connection" 
    },
    { 
      icon: <CheckCircle className="w-5 h-5" />, 
      text: "Step-by-step roadmap for growth, stability, and long-lasting love" 
    },
    { 
      icon: <Clock className="w-5 h-5" />, 
      text: "Dedicated Q&A time – ask your doubts and receive real-time expert answers" 
    }
  ];

  const benefits = [
    {
      icon: '🔢',
      title: "Personalized Guidance",
      text: "In-depth analysis based on your unique numerology charts"
    },
    {
      icon: '💞',
      title: "Clarity & Insight",
      text: "Understand compatibility, strengths, and challenges in your relationship"
    },
    {
      icon: '✨',
      title: "Practical Solutions",
      text: "Easy-to-follow rituals and remedies for harmony"
    },
    {
      icon: '🔒',
      title: "Confidential Space",
      text: "Safe and private environment to discuss sensitive matters"
    },
    {
      icon: '💬',
      title: "Direct Answers",
      text: "Real-time responses to your relationship concerns"
    },
    {
      icon: '🌟',
      title: "Empowerment",
      text: "Tools and confidence to navigate your partnership"
    }
  ];

  const faqs = [
    { 
      q: "Can both partners join the consultation?", 
      a: "Yes, we encourage both partners to attend for a more complete and insightful experience." 
    },
    { 
      q: "Can we ask questions about specific issues in our relationship?", 
      a: "Absolutely! Your consultation will be tailored to address your unique situation and specific concerns." 
    },
    { 
      q: "How do we schedule our video call session?", 
      a: "After booking, our team will contact you to confirm a time slot that works best for you." 
    },
    { 
      q: "What if we need to reschedule our appointment?", 
      a: "No problem at all. You can reschedule if you inform us at least 24 hours in advance." 
    },
    { 
      q: "Will our information remain confidential?", 
      a: "Absolutely. All discussions and personal details shared during the consultation are kept 100% private and confidential." 
    },
    { 
      q: "Is this consultation with Jay personally?", 
      a: "This consultation will be conducted by our certified numerology team, not Jay personally." 
    }
  ];

  

  return (
    <div className="min-h-screen bg-gradient-to-b from-purple-50 to-white text-gray-800 font-sans">
      {/* Floating Numbers Background */}
      <div className="fixed inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0 flex flex-wrap content-center justify-center -space-x-4 -space-y-4">
          {[...Array(50)].map((_, i) => (
            <span key={i} className="text-4xl font-bold text-purple-400 mx-4 my-2">
              {Math.floor(Math.random() * 9) + 1}
            </span>
          ))}
        </div>
      </div>

      {/* Hero Section */}
<section className="relative min-h-[320px] md:min-h-[40vw] max-h-[520px] flex items-center overflow-hidden group">
  {/* Animated Background */}
  <div className="absolute inset-0 bg-[#f8e9e5]">
    {/* Floating Numbers Animation */}
    <div className="absolute inset-0 opacity-20">
      {[...Array(12)].map((_, i) => (
        <span 
          key={i}
          className="absolute text-4xl font-bold text-[#d38f7c] opacity-70"
          style={{
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            animation: `float ${10 + Math.random() * 20}s linear infinite`,
            animationDelay: `${Math.random() * 5}s`,
            transform: `scale(${0.5 + Math.random()})`
          }}
        >
          {Math.floor(Math.random() * 9) + 1}
        </span>
      ))}
    </div>
  </div>
  
  {/* Decorative Elements with Animation */}
  <div className="absolute inset-0 overflow-hidden">
    <div className="absolute -top-20 -left-20 w-96 h-96 bg-gradient-to-br from-[#f8e9e5] to-[#f8d9d0] rounded-full blur-3xl opacity-80 group-hover:opacity-100 transition-opacity duration-1000"></div>
    <div 
      className="absolute top-1/2 -right-20 w-80 h-80 bg-gradient-to-br from-[#f8e9e5] to-[#f0d9d0] rounded-full blur-3xl opacity-70 group-hover:opacity-90 transition-all duration-1000"
      style={{ animation: 'pulse 8s ease-in-out infinite' }}
    ></div>
    <div 
      className="absolute bottom-0 left-1/3 w-64 h-64 bg-gradient-to-tr from-[#f8e9e5] to-[#f8e0d8] rounded-full blur-3xl opacity-70 group-hover:opacity-90 transition-all duration-1000"
      style={{ animation: 'pulse 10s ease-in-out infinite 2s' }}
    ></div>
  </div>
  
  {/* Content */}
  <div className="text-center relative z-10 w-[92vw] max-w-[1100px] mx-auto py-[clamp(32px,6vw,64px)] px-4">
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.2 }}
      className="inline-flex items-center gap-2 mb-6 px-6 py-3 rounded-full bg-white/70 backdrop-blur-sm border border-white/40 shadow-sm hover:shadow-md transition-all duration-300"
    >
      <Sparkles className="w-5 h-5 text-[#d38f7c] animate-pulse" />
      <span className="font-semibold text-sm tracking-wider uppercase text-amber-600">
        Unlock Deeper Connection & Harmony
      </span>
    </motion.div>
    
    <motion.h1
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.4 }}
      className="text-4xl md:text-6xl font-bold text-gray-800 mb-6 leading-tight"
    >
      Discover Your <span className="bg-clip-text text-transparent bg-gradient-to-r from-[#d38f7c] to-[#c07f6d]">Numerical Bond</span>
    </motion.h1>
    
    <motion.p 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.6 }}
      className="mx-auto max-w-[68ch] text-gray-600 text-lg md:text-xl leading-relaxed mb-8"
    >
      Discover how numbers shape your relationship. Numerology goes beyond astrology to reveal the hidden vibrations guiding your bond, compatibility, and shared destiny.
    </motion.p>
    
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.8 }}
      className="flex flex-col sm:flex-row items-center justify-center gap-4"
    >
      <button className="group relative px-8 py-4 bg-gradient-to-r from-[#d38f7c] to-[#c07f6d] text-white font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#d38f7c]/40">
        <span className="relative z-10 flex items-center gap-2">
          <Calendar className="w-5 h-5" />
          Book Your Session
        </span>
        <span className="absolute inset-0 bg-gradient-to-r from-[#c07f6d] to-[#d38f7c] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
      </button>
      
      <button className="group flex items-center gap-2 text-gray-700 hover:text-[#d38f7c] transition-colors">
        <PlayCircle className="w-5 h-5" />
        <span className="font-medium">Watch How It Works</span>
      </button>
    </motion.div>
  </div>

  {/* Animated Scroll Indicator */}
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ duration: 0.8, delay: 1.2 }}
    className="absolute bottom-8 left-1/2 -translate-x-1/2"
  >
    <div className="animate-bounce w-8 h-14 border-2 border-gray-400 rounded-full flex justify-center p-2">
      <div className="w-1 h-3 bg-gray-500 rounded-full"></div>
    </div>
  </motion.div>

  {/* Add these keyframes to your global CSS or Tailwind config */}
  <style jsx global>{`
    @keyframes float {
      0% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
      50% { transform: translateY(-20px) rotate(5deg); opacity: 0.4; }
      100% { transform: translateY(0) rotate(0deg); opacity: 0.7; }
    }
    @keyframes pulse {
      0% { transform: scale(1); }
      50% { transform: scale(1.05); }
      100% { transform: scale(1); }
    }
  `}</style>
</section>


           {/* Ready to Explore Section */}
<section className="relative py-[clamp(50px,7vw,90px)] bg-gradient-to-br from-[#fdf6f2] via-[#fef9f7] to-[#fcf0eb] overflow-hidden">
  <div className="absolute inset-0 opacity-30">
    <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-pink-200 to-transparent rounded-full blur-3xl"></div>
    <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-purple-200 to-transparent rounded-full blur-3xl"></div>
  </div>

  <div className="relative w-[92vw] max-w-[1000px] mx-auto text-center">
    <div className="mb-6">
      <span className="text-5xl">🔢</span>
    </div>
    
    <h2 className="font-['DM_Serif_Display'] font-normal text-[clamp(32px,5.5vw,56px)] text-gray-800 mb-5">
      Ready to Explore Your Unique Connection?
    </h2>
    
    <p className="max-w-[70ch] mx-auto text-gray-600 text-lg leading-relaxed mb-8">
      Our Couple Numerology Consultation offers personalized guidance to:
    </p>

    <div className="max-w-2xl mx-auto bg-white/80 backdrop-blur-sm p-6 rounded-xl shadow-sm border border-white mb-8 text-left">
      <ul className="space-y-4">
        {[
          "Strengthen your emotional and spiritual connection",
          "Resolve misunderstandings with clarity",
          "Find harmony in your relationship journey",
          "Unlock the hidden potential of your partnership"
        ].map((item, index) => (
          <li key={index} className="flex items-start">
            <CheckCircle className="w-5 h-5 text-[#d38f7c] mt-0.5 mr-3 flex-shrink-0" />
            <span className="text-gray-700">{item}</span>
          </li>
        ))}
      </ul>
    </div>

    <button className="group relative inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-[#d38f7c] to-[#c07f6d] text-white font-medium rounded-full text-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#d38f7c]/40">
      <span className="relative z-10 flex items-center gap-2">
        <Sparkles className="w-5 h-5" />
        Start Your Journey Together
      </span>
      <span className="absolute inset-0 bg-gradient-to-r from-[#c07f6d] to-[#d38f7c] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
    </button>
  </div>
</section>


      {/* What You'll Receive Section */}
      <section className="py-[clamp(40px,6vw,80px)] bg-white">
        <div className="w-[92vw] max-w-[1200px] mx-auto">
          <div className="text-center mb-[clamp(30px,4vw,50px)]">
            <div className="inline-flex items-center gap-3 mb-4">
              <span className="w-12 h-px bg-gradient-to-r from-transparent to-amber-600"></span>
              <span className="text-amber-600 font-medium tracking-widest text-sm">YOUR SESSION INCLUDES</span>
              <span className="w-12 h-px bg-gradient-to-l from-transparent to-amber-600"></span>
            </div>
            <h2 className="font-['DM_Serif_Display'] font-normal text-[clamp(34px,6.2vw,64px)] text-gray-800 mb-3">
              What You'll Receive
            </h2>
            <p className="max-w-[65ch] mx-auto text-gray-600 text-lg">
              A comprehensive numerology reading designed to bring clarity and harmony to your relationship.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">
  {whatYouReceive.map((item, index) => (
    <div 
      key={index}
      className="group bg-[#f3efe9] rounded-xl p-6 shadow-sm border border-gray-100 hover:border-amber-600/30 hover:shadow-md transition-all duration-300 flex flex-col items-center text-center"
    >
      <div className="w-11 h-11 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center mb-4 text-amber-600 group-hover:scale-110 transition-transform duration-300">
        {item.icon}
      </div>
      <p className="text-gray-600 leading-relaxed text-[15px]">{item.text}</p>
    </div>
  ))}
</div>
        </div>
      </section>

      {/* Benefits Section */}
<section className="py-[clamp(40px,6vw,80px)]  bg-gradient-to-b from-[#f3efe9]/60 to-[#f3efe9]/90 ">
  <div className="w-[92vw] max-w-[1200px] mx-auto">
    <div className="text-center mb-[clamp(30px,4vw,50px)]">
      <div className="inline-flex items-center gap-3 mb-4">
      
        <span className="text-[#d38f7c] font-medium tracking-widest text-sm">WHY CHOOSE US</span>
        <span className="w-12 h-px bg-gradient-to-l from-transparent to-[#d38f7c]"></span>
      </div>
      <h2 className="font-['DM_Serif_Display'] font-normal text-[clamp(34px,6.2vw,64px)] text-gray-800 mb-3">
        Benefits of a Numerology Session
      </h2>
    </div>
    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
  {benefits.map((benefit, index) => (
    <div 
      key={index}
      className="group bg-[#f3efe9] rounded-xl p-6 shadow-sm border border-gray-100 hover:border-amber-600/30 hover:shadow-md transition-all duration-300 flex items-start gap-4"
    >
      {/* Icon on the left */}
      <div className="w-14 h-14 flex-shrink-0 rounded-xl bg-gradient-to-br from-[#fce9e4] to-[#f8d9d0] flex items-center justify-center text-3xl text-[#d38f7c] group-hover:scale-110 transition-transform duration-300">
        {benefit.icon}
      </div>

      {/* Text content on the right */}
      <div>
        <h3 className="font-semibold text-lg text-[#141826] mb-1">{benefit.title}</h3>
        <p className="text-[#475062] leading-relaxed text-[15px]">{benefit.text}</p>
      </div>
    </div>
  ))}
</div>


  </div>
</section>


      {/* Ready to Explore Section */}
      <section className="relative py-[clamp(50px,7vw,90px)] bg-[#f3efe9] overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-amber-200 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-amber-200 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative w-[92vw] max-w-[1000px] mx-auto text-center">
         
          
          <h2 className="font-['DM_Serif_Display'] font-normal text-[clamp(32px,5.5vw,56px)] text-gray-800 mb-5">
            Ready to Discover Your Numerological Bond?
          </h2>
          
          <p className="max-w-[70ch] mx-auto text-gray-600 text-lg leading-relaxed mb-8">
            In this 30-minute video consultation, you'll explore your compatibility in detail, understand the hidden numerical patterns shaping your relationship, and receive personalized guidance to strengthen your connection.
          </p>

          <button className="group relative inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-amber-600 to-amber-700 text-white font-medium rounded-full text-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-amber-600/40">
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Begin Your Journey
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-amber-700 to-amber-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
          </button>
        </div>
      </section>

      {/* FAQ Section */}
<section className="py-16 md:py-24 bg-gradient-to-b from-[#f9f8f6] to-white">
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
        Find quick answers to common questions about our numerology consultations
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-6">
      <div className="space-y-6">
        {faqs.slice(0, 3).map((faq, index) => (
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
        {faqs.slice(3).map((faq, index) => {
          const adjustedIndex = index + 3;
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
                <div className="px-6 pb-6 -mt-2 text-gray-600 leading-relaxed">
                  {faq.a}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  </div>
</section>
      

    </div>
  );
}
