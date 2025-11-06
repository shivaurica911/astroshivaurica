
import React from 'react';
import { motion } from "framer-motion";
import { Heart, Video, CheckCircle, Clock, Users, Sparkles, Calendar, Shield, MessageCircle, Star, Moon, Sun, ChevronLeft, ChevronRight } from 'lucide-react';
import {  Leaf, Lock } from "lucide-react";
import { useRef, useState } from 'react';


export default function Couple() {
  const [activeFaq, setActiveFaq] = useState(null);
  const [currentTestimonial, setCurrentTestimonial] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  const testimonialRef = useRef(null);

// Update the scrollTestimonial function at the top of your component
const scrollTestimonial = (direction) => {
  if (!testimonialRef.current) return;
  
  const container = testimonialRef.current;
  const scrollAmount = 320; // Width of testimonial card + gap
  const newScrollLeft = direction === 'next' 
    ? container.scrollLeft + scrollAmount
    : container.scrollLeft - scrollAmount;
  
  container.scrollTo({
    left: newScrollLeft,
    behavior: 'smooth'
  });
  
  // Update the current testimonial index
  const cardWidth = 320; // Width of each testimonial card
  const scrollPosition = newScrollLeft;
  const newIndex = Math.round(scrollPosition / cardWidth);
  setCurrentTestimonial(Math.min(Math.max(0, newIndex), testimonials.length - 1));
};

// Also update the handleScroll function to better detect the active testimonial
const handleScroll = () => {
  if (!testimonialRef.current) return;
  
  const container = testimonialRef.current;
  const cardWidth = container.firstChild?.offsetWidth || 320;
  const scrollPosition = container.scrollLeft;
  const newIndex = Math.round(scrollPosition / cardWidth);
  
  if (newIndex !== currentTestimonial) {
    setCurrentTestimonial(newIndex);
  }
};


  const whatYouReceive = [
    { icon: <Video className="w-5 h-5" />, text: "Live Video Call Consultation" },
    { icon: <Users className="w-5 h-5" />, text: "Compatibility Analysis" },
    { icon: <Heart className="w-5 h-5" />, text: "Emotional & Spiritual Insights" },
    { icon: <Star className="w-5 h-5" />, text: "Planetary Influence Evaluation" },
    { icon: <Calendar className="w-5 h-5" />, text: "Key Timelines & Opportunities" },
    { icon: <MessageCircle className="w-5 h-5" />, text: "Personalized Guidance" },
    { icon: <Sparkles className="w-5 h-5" />, text: "Vedic Remedies & Rituals" },
    { icon: <Sun className="w-5 h-5" />, text: "Gemstone Recommendations" },
    { icon: <CheckCircle className="w-5 h-5" />, text: "Action Plan for Growth" },
    { icon: <Clock className="w-5 h-5" />, text: "Dedicated Q&A Time" },
    { icon: <Shield className="w-5 h-5" />, text: "Supportive Discussion" },
  ];

  const benefits = [
    {
      icon: <Heart className="w-6 h-6 text-amber-600" />,
      title: "Personalized Guidance",
      text: "In-depth guidance based on your birth charts and life situations",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-amber-600" />,
      title: "Clarity & Opportunities",
      text: "Understand strengths and opportunities to resolve current challenges",
    },
    {
      icon: <Leaf className="w-6 h-6 text-amber-600" />,
      title: "Practical Remedies",
      text: "Effective remedies and rituals to overcome obstacles",
    },
    {
      icon: <Lock className="w-6 h-6 text-amber-600" />,
      title: "Safe Environment",
      text: "Confidential space for discussing sensitive matters",
    },
    {
      icon: <MessageCircle className="w-6 h-6 text-amber-600" />,
      title: "Direct Answers",
      text: "Immediate, expert answers to your specific concerns",
    },
    {
      icon: <Star className="w-6 h-6 text-amber-600" />,
      title: "Empowerment",
      text: "Guidance to support your personal journey and growth",
    },
  ];
  

  const testimonials = [
    {
      text: "I was going through a very difficult phase and couldn't confide in anyone. The astrologer immediately understood my situation and offered insights and natural solutions. I felt heard, understood, and hopeful again.",
      name: "Priya & Rahul",
      location: "Mumbai",
      gradient: "from-pink-50 to-rose-50"
    },
    {
      text: "Your approach is so simple and clear. I came for career guidance but walked away with new energy and direction for my life. The remedies were easy to follow and already making a difference.",
      name: "Anjali S.",
      location: "Bangalore",
      gradient: "from-purple-50 to-pink-50"
    },
    {
      text: "The session felt like talking to an old friend. The positive energy was infectious. For the first time, astrology felt empowering, not scary.",
      name: "Vikram & Neha",
      location: "Delhi",
      gradient: "from-amber-50 to-orange-50"
    },
    {
      text: "I was amazed at how accurate the readings were — down to my habits and emotions. The practical steps you shared gave me clarity and confidence.",
      name: "Divya M.",
      location: "Pune",
      gradient: "from-blue-50 to-cyan-50"
    },
    {
      text: "I loved how you explained complex things so simply, without fear or superstition. You gave me a roadmap to work on myself and my relationship.",
      name: "Arjun & Kavya",
      location: "Hyderabad",
      gradient: "from-violet-50 to-purple-50"
    }
  ];

  const faqs = [
    { 
      q: "Can both partners join the consultation?", 
      a: "Yes, absolutely. We encourage both partners to be present for the most comprehensive and beneficial session." 
    },
    { 
      q: "Can we ask about specific issues in our relationship?", 
      a: "Definitely — bring your questions. We create a safe space to discuss any concerns openly." 
    },
    { 
      q: "How do we schedule our video call?", 
      a: "Once you book, you'll receive a link to pick your slot at your convenience." 
    },
    { 
      q: "What if we need to reschedule?", 
      a: "Just let us know in advance — we're flexible and happy to accommodate your schedule." 
    },
    { 
      q: "Will our discussion remain confidential?", 
      a: "100% — your privacy is our priority. Everything discussed stays between us." 
    },
    { 
      q: "Is this consultation with Jay personally?", 
      a: "This consultation will be with an experienced astrologer from the A Chosen Son team." 
    }
  ];

  // Auto-play testimonials
  React.useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
    }, 5000);

    return () => clearInterval(interval);
  }, [isAutoPlaying, testimonials.length]);

  const nextTestimonial = () => {
    setIsAutoPlaying(false);
    setCurrentTestimonial((prev) => (prev + 1) % testimonials.length);
  };

  const prevTestimonial = () => {
    setIsAutoPlaying(false);
    setCurrentTestimonial((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  const goToTestimonial = (index) => {
    setIsAutoPlaying(false);
    setCurrentTestimonial(index);
  };

  return (
    <div className="min-h-screen bg-[#f8e9e5] text-gray-800 font-sans">
      {/* Hero Section */}
      <section className="relative min-h-[320px] md:min-h-[40vw] max-h-[520px] flex items-center overflow-hidden">
        <div className="absolute inset-0 bg-[#f8e9e5]"></div>
        
        {/* Decorative Elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-20 -left-20 w-96 h-96 bg-[#f8e9e5] rounded-full blur-3xl"></div>
          <div className="absolute top-1/2 -right-20 w-80 h-80 bg-[#f8e9e5] rounded-full blur-3xl"></div>
          <div className="absolute bottom-0 left-1/3 w-64 h-64 bg-[#f8e9e5] rounded-full blur-3xl"></div>
        </div>
        
        <div className="text-center relative z-10 w-[92vw] max-w-[1100px] mx-auto py-[clamp(32px,6vw,64px)]">
          <div className="inline-flex items-center gap-2 mb-4 px-4 py-2 rounded-full bg-white/60 backdrop-blur-sm border border-white/40">
            <Sparkles className="w-4 h-4 text-[#d38f7c]" />
            <span className="font-semibold text-sm tracking-wider uppercase text-amber-600">
              Couple Consultation
            </span>
          </div>
          
          <h1 className="font-['DM_Serif_Display'] font-normal leading-[1.05] text-[clamp(38px,7.5vw,76px)] text-gray-800 mb-[clamp(12px,1.8vw,16px)]">
            Unlock Deeper Connection<br />& Harmony
          </h1>
          
          <p className="mx-auto max-w-[68ch] text-center text-gray-600 text-lg leading-relaxed mb-6">
            Strengthen your bond, resolve challenges, and discover your unique path to lasting happiness with personalized Vedic guidance for couples.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button className="group relative inline-flex items-center justify-center px-8 py-4 bg-gradient-to-r from-[#d38f7c] to-[#c07f6d] text-white font-medium rounded-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-[#d38f7c]/30">
              <span className="relative z-10 flex items-center gap-2">
                <Heart className="w-5 h-5" />
                Book Your Session
              </span>
              <span className="absolute inset-0 bg-gradient-to-r from-[#c07f6d] to-[#d38f7c] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
            </button>
            
            <div className="flex items-center gap-2 text-[#475062]">
              <Clock className="w-5 h-5 text-amber-600" />
              <span className="font-medium">30-minute session</span>
            </div>
          </div>
        </div>
      </section>

      {/* What You'll Receive Section */}
      <section className="relative py-[clamp(60px,6vw,120px)] bg-gradient-to-b from-[#fffaf6] to-[#fdf3ec] overflow-hidden">
      <div className="relative flex justify-center items-center w-full">
        {/* Background glow */}
        <div className="absolute w-[480px] h-[480px] bg-amber-100/40 blur-3xl rounded-full"></div>
        <div className="absolute w-[280px] h-[280px] bg-amber-200/30 blur-2xl rounded-full"></div>

        {/* Circular orbit */}
        <div className="relative w-[650px] h-[650px] flex justify-center items-center">
          {/* Center title */}
          <div className="absolute text-center z-10 px-6">
            <h2 className="font-['DM_Serif_Display'] text-[clamp(28px,3.5vw,42px)] text-[#703e32] leading-tight">
              What You’ll <br /> Receive in Your Session
            </h2>
          </div>

          {/* Orbiting icons */}
          {whatYouReceive.map((item, i) => {
            const angle = (i / whatYouReceive.length) * 2 * Math.PI;
            const radius = 260; // increased radius for spacing
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <div
                key={i}
                className="absolute flex flex-col items-center text-center w-36 select-none"
                style={{
                  left: `calc(50% + ${x}px)`,
                  top: `calc(50% + ${y}px)`,
                  transform: "translate(-50%, -50%)",
                }}
              >
                <motion.div
                  whileHover={{ scale: 1.12, rotate: 3 }}
                  transition={{ type: "spring", stiffness: 200, damping: 15 }}
                  className="w-12 h-12 mb-2 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center text-amber-600 shadow-md"
                >
                  {item.icon}
                </motion.div>
                <p className="text-[13.5px] text-gray-700 font-medium leading-snug pointer-events-none">
                  {item.text}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>



      {/* Benefits Section */}
      <section className="relative py-[clamp(60px,8vw,100px)] bg-gradient-to-b from-amber-50 via-white to-amber-50 overflow-hidden">
  <div className="w-[92vw] max-w-[1200px] mx-auto relative">
    
    {/* Center Title Circle */}
    <div className="relative flex justify-center items-center mb-20">
      <div className="relative w-[260px] h-[260px] rounded-full bg-gradient-to-br from-white to-amber-100 border border-amber-200 flex flex-col justify-center items-center text-center shadow-lg">
        <h2 className="font-['DM_Serif_Display'] text-[clamp(26px,4vw,40px)] text-gray-800 mb-2 leading-snug">
        Benefits of a Session with
        </h2>
        <p className="text-[#a47157] text-sm tracking-widest font-medium">
        Our Expert Astrologer
        </p>
        <div className="absolute inset-0 rounded-full border border-amber-200 animate-spin-slow"></div>
      </div>
    </div>

    {/* Floating Benefit Cards */}
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
      {benefits.map((benefit, index) => (
        <div
          key={index}
          className="relative group bg-white rounded-2xl p-7 shadow-md hover:shadow-xl hover:-translate-y-1 transition-all duration-300 border border-amber-100"
        >
          <div className="absolute -top-5 -left-5 w-14 h-14 rounded-full bg-gradient-to-br from-amber-100 to-amber-200 flex items-center justify-center shadow-sm text-amber-600 text-2xl group-hover:scale-110 transition-transform duration-300">
            {benefit.icon}
          </div>
          <h3 className="font-semibold text-lg text-[#141826] mt-8 mb-2">{benefit.title}</h3>
          <p className="text-[#475062] leading-relaxed text-[15px]">{benefit.text}</p>
        </div>
      ))}
    </div>
  </div>
</section>

      {/* Ready to Explore Section */}
      <section className="relative py-[clamp(50px,7vw,90px)] bg-gradient-to-br from-[#fdf6f2] via-[#fef9f7] to-[#fcf0eb] overflow-hidden">
        <div className="absolute inset-0 opacity-30">
          <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-br from-pink-200 to-transparent rounded-full blur-3xl"></div>
          <div className="absolute bottom-20 right-10 w-80 h-80 bg-gradient-to-br from-purple-200 to-transparent rounded-full blur-3xl"></div>
        </div>

        <div className="relative w-[92vw] max-w-[1000px] mx-auto text-center">
          <div className="mb-6">
            <Heart className="w-16 h-16 mx-auto text-amber-600 mb-4" />
          </div>
          
          <h2 className="font-['DM_Serif_Display'] font-normal text-[clamp(32px,5.5vw,56px)] text-gray-800 mb-5">
            Ready to Explore Your Unique Connection?
          </h2>
          
          <p className="max-w-[70ch] mx-auto text-gray-600 text-lg leading-relaxed mb-8">
            In this 30-minute video consultation, you'll discover hidden dynamics shaping your relationship, receive personalized advice, and learn effective remedies to strengthen your bond — helping you navigate life's journey together with clarity and confidence.
          </p>

          <button className="group relative inline-flex items-center justify-center px-10 py-5 bg-gradient-to-r from-[#d38f7c] to-[#c07f6d] text-white font-medium rounded-full text-lg overflow-hidden transition-all duration-300 hover:shadow-xl hover:shadow-[#d38f7c]/40">
            <span className="relative z-10 flex items-center gap-2">
              <Sparkles className="w-5 h-5" />
              Start Your Journey Together
            </span>
            <span className="absolute inset-0 bg-gradient-to-r from-[#c07f6d] to-[#d38f7c] opacity-0 group-hover:opacity-100 transition-opacity duration-300"></span>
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
              Find quick answers to common questions about couple consultations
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

      {/* Interactive Testimonials Section */}
<section className="relative py-[clamp(60px,8vw,100px)] bg-gradient-to-b from-[#fffaf7] via-[#fff5ef] to-[#fffaf7] overflow-hidden">
  {/* Subtle glowing background */}
  <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,224,192,0.25),transparent_70%)]"></div>

  <div className="relative z-10 w-[92vw] max-w-[1200px] mx-auto text-center">
    {/* Section Header */}
    <div className="mb-[clamp(40px,5vw,60px)]">
      <div className="inline-flex items-center gap-3 mb-3">
        <span className="w-12 h-px bg-gradient-to-r from-transparent to-[#d38f7c]" />
        <span className="text-[#d38f7c] font-medium tracking-widest text-sm">
          TESTIMONIALS
        </span>
        <span className="w-12 h-px bg-gradient-to-l from-transparent to-[#d38f7c]" />
      </div>
      <h2 className="font-['DM_Serif_Display'] text-[clamp(32px,6vw,56px)] text-[#3a2a22] mb-3">
        Life-Changing Stories
      </h2>
      <p className="max-w-[65ch] mx-auto text-[#5b4c42] text-lg leading-relaxed">
        Discover how astrology has transformed lives through clarity,
        empowerment, and emotional healing.
      </p>
    </div>

    {/* Testimonials Carousel */}
    <div className="relative w-full">
      <div
        ref={testimonialRef}
        className="flex items-stretch gap-6 overflow-x-auto scroll-smooth snap-x snap-mandatory px-6 pb-6 scrollbar-hide"
        onScroll={handleScroll}
        style={{
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
        }}
      >
        {testimonials.map((t, index) => (
          <div
            key={index}
            className="snap-center flex-shrink-0 w-[280px] sm:w-[320px] md:w-[360px] bg-gradient-to-br from-white to-[#fff6ef] rounded-2xl shadow-[0_4px_15px_rgba(211,143,124,0.15)] border border-[#f7e8e1] p-8 flex flex-col transition-all duration-300 hover:-translate-y-2 hover:shadow-[0_6px_20px_rgba(211,143,124,0.25)]"
          >
            <div>
              <div className="text-5xl text-[#d38f7c] opacity-30 mb-4">“</div>
              <p className="text-[#4b3d36] text-base italic leading-relaxed mb-6">
                {t.text}
              </p>
            </div>
            <div className="mt-auto">
              <div className="font-semibold text-[#3a2a22] text-start">{t.name}</div>
              <div className="text-[#7b6a5d] text-sm mb-1 text-start">{t.location}</div>
              <div className="flex gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Navigation Arrows */}
      <button
        onClick={() => scrollTestimonial('prev')}
        className="absolute left-2 md:left-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#d38f7c] hover:bg-[#d38f7c] hover:text-white transition-all duration-300"
        aria-label="Previous testimonial"
      >
        <ChevronLeft className="w-6 h-6" />
      </button>

      <button
        onClick={() => scrollTestimonial('next')}
        className="absolute right-2 md:right-0 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#d38f7c] hover:bg-[#d38f7c] hover:text-white transition-all duration-300"
        aria-label="Next testimonial"
      >
        <ChevronRight className="w-6 h-6" />
      </button>

      {/* Navigation Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {testimonials.map((_, i) => (
          <button
            key={i}
            onClick={() => scrollToTestimonial(i)}
            className={`transition-all duration-300 rounded-full ${
              i === currentTestimonial
                ? 'w-8 h-3 bg-[#d38f7c]'
                : 'w-3 h-3 bg-gray-300 hover:bg-gray-400'
            }`}
            aria-label={`Go to testimonial ${i + 1}`}
          />
        ))}
      </div>
    </div>
  </div>
</section>




    </div>
  );
}