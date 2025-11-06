import React, { useState } from 'react';
import { motion } from "framer-motion";
import { Mail, Clock, CheckCircle, ArrowRight, Send, Star, Heart, Briefcase, DollarSign, HeartPulse, Globe, BookOpen, Zap, Sparkles, ShieldCheck, Lightbulb, Infinity as InfinityIcon, Compass } from 'lucide-react';

const Question = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    question1: '',
    question2: '',
    question3: '',
    birthDate: '',
    birthTime: '',
    birthPlace: ''
  });

  const [packageType, setPackageType] = useState('single');
  const [activeFaq, setActiveFaq] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission
    console.log('Form submitted:', formData);
  };

  const questionCategories = [
    { icon: <Heart className="w-5 h-5 text-[#d38f7c]" />, text: 'Love life & relationships' },
    { icon: <Briefcase className="w-5 h-5 text-[#d38f7c]" />, text: 'Career direction & job growth' },
    { icon: <DollarSign className="w-5 h-5 text-[#d38f7c]" />, text: 'Finances & wealth flow' },
    { icon: <HeartPulse className="w-5 h-5 text-[#d38f7c]" />, text: 'Health & wellness' },
    { icon: <Zap className="w-5 h-5 text-[#d38f7c]" />, text: 'Spiritual growth & remedies' },
    { icon: <Globe className="w-5 h-5 text-[#d38f7c]" />, text: 'Foreign settlement & travel' },
    { icon: <BookOpen className="w-5 h-5 text-[#d38f7c]" />, text: 'Education & studies' },
    { icon: <Star className="w-5 h-5 text-[#d38f7c]" />, text: 'Upcoming planetary transits' }
  ];

  const benefits = [
    'Tailored Remedies – Personalized solutions by Jay\'s trained team of astrologers',
    'In-depth Chart Analysis – Kundli, Dasha, and planetary transits studied carefully',
    'Easy to Revisit – Answers are emailed for future reference',
    'Practical Tips & Mantras – Simple steps that create real change',
    'Confidential & Convenient – No calls, no scheduling required'
  ];

  const items = [
    {
      title: 'Clarity in Chaos',
      icon: <Sparkles className="w-6 h-6 text-[#d38f7c]" />,
    },
    {
      title: 'Strength & Awareness',
      icon: <ShieldCheck className="w-6 h-6 text-[#d38f7c]" />,
    },
    {
      title: 'Informed Decisions',
      icon: <Lightbulb className="w-6 h-6 text-[#d38f7c]" />,
    },
    {
      title: 'Karmic Understanding',
      icon: <InfinityIcon className="w-6 h-6 text-[#d38f7c]" />,
    },
    {
      title: 'Confidence Boost',
      icon: <Zap className="w-6 h-6 text-[#d38f7c]" />,
    },
    {
      title: 'Destiny Alignment',
      icon: <Compass className="w-6 h-6 text-[#d38f7c]" />,
    },
  ];

  const faqs = [
    {
      question: 'How do I receive the answers?',
      answer: 'Directly to your registered email address.'
    },
    {
      question: 'Are these answers personalized?',
      answer: 'Yes—based on your exact birth details and planetary influences.'
    },
    {
      question: 'Is it software-generated?',
      answer: 'No. Each answer is manually written by an experienced astrologer from Jay\'s team.'
    },
    {
      question: 'Can I submit more than one Kundli?',
      answer: 'Yes, but each chart counts as a separate question.'
    },
    {
      question: 'Will remedies be included?',
      answer: 'Absolutely—practical and effective remedies will be provided.'
    },
    {
      question: 'What if I don\'t receive my answers in time?',
      answer: 'Our team ensures delivery within 10 business days. If delayed, we\'ll notify you promptly.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f9f8f6] text-[#141826] font-sans">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-[#f3efe9] to-[#f9f8f6]">
        <div className="w-[92vw] max-w-6xl mx-auto px-4 text-center">
          <h1 className="font-['DM_Serif_Display'] text-4xl md:text-6xl font-normal mb-6">
            Question of Your <span className="text-[#d38f7c]">Choice</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#475062] max-w-4xl mx-auto mb-8">
            Get Personalized Answers Directly to Your Inbox
          </p>
          <p className="text-lg text-[#6b7280] max-w-3xl mx-auto mb-5">
            Not ready for a full consultation? No problem.
          </p>
          
          <p className="text-lg text-[#6b7280] max-w-3xl mx-auto mb-10">
          With our Email Q&A Service, you can ask 1 or 3 questions of your choice and receive detailed, personalized astrological answers—directly in your inbox within 10 business days.
          A simple, convenient, and private alternative to one-on-one calls.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#pricing" className="bg-[#d38f7c] hover:bg-[#c07f6d] text-white font-medium py-3 px-8 rounded-full transition-colors">
              Choose Your Package
            </a>
            <a href="#how-it-works" className="bg-white hover:bg-gray-50 text-[#d38f7c] font-medium py-3 px-8 rounded-full border border-[#d38f7c] transition-colors">
              How It Works
            </a>
          </div>
        </div>
      </section>

      {/* Question Categories */}
      <section className="py-16 bg-white">
        <div className="w-[92vw] max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              What Kind of <span className="text-[#d38f7c]">Questions</span> Can You Ask?
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto">
              Anything that's on your mind—here are some popular categories:
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {questionCategories.map((item, index) => (
              <div key={index} className="bg-[#f9f8f6] p-6 rounded-xl hover:shadow-md transition-shadow">
                <div className="w-12 h-12 rounded-full bg-[#f8e9e5] flex items-center justify-center mb-4 mx-auto">
                  {item.icon}
                </div>
                <p className="text-center text-[#475062]">{item.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-16 bg-[#f9f8f6]">
        <div className="w-[92vw] max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              Benefits of <span className="text-[#d38f7c]">Email Q&A</span>
            </h2>
          </div>
          
          <div className="space-y-4">
            {benefits.map((benefit, index) => (
              <div key={index} className="flex items-start bg-white p-4 rounded-lg shadow-sm">
                <CheckCircle className="w-5 h-5 text-[#d38f7c] mt-0.5 mr-3 flex-shrink-0" />
                <p className="text-[#475062]">{benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section id="how-it-works" className="py-16 bg-white">
        <div className="w-[92vw] max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              How It <span className="text-[#d38f7c]">Works</span>
            </h2>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Choose Your Package',
                description: 'Select between 1 or 3 questions'
              },
              {
                step: '02',
                title: 'Submit Your Questions',
                description: 'Fill out the form with your birth details and questions'
              },
              {
                step: '03',
                title: 'Receive Answers',
                description: 'Get detailed responses within 10 business days'
              }
            ].map((item, index) => (
              <div key={index} className="bg-[#f9f8f6] p-8 rounded-xl text-center">
                <div className="w-16 h-16 rounded-full bg-[#f8e9e5] flex items-center justify-center text-2xl font-bold text-[#d38f7c] mx-auto mb-6">
                  {item.step}
                </div>
                <h3 className="text-xl font-medium mb-3">{item.title}</h3>
                <p className="text-[#6b7280]">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing & Form */}
      <section id="pricing" className="py-16 bg-[#f9f8f6]">
        <div className="w-[92vw] max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              Choose Your <span className="text-[#d38f7c]">Package</span>
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto">
              Select the option that best fits your needs
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <div 
              className={`p-8 rounded-2xl border-2 transition-all cursor-pointer ${packageType === 'single' ? 'border-[#d38f7c] bg-white shadow-lg' : 'border-gray-200 bg-white'}`}
              onClick={() => setPackageType('single')}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h3 className="text-2xl font-medium mb-1">Single Question</h3>
                  <p className="text-[#6b7280]">Perfect for specific concerns</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[#d38f7c]">₹999</div>
                  <div className="text-sm text-[#6b7280]">One-time payment</div>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-[#d38f7c] mt-0.5 mr-2 flex-shrink-0" />
                  <span>1 detailed question answered</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-[#d38f7c] mt-0.5 mr-2 flex-shrink-0" />
                  <span>In-depth astrological analysis</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-[#d38f7c] mt-0.5 mr-2 flex-shrink-0" />
                  <span>Personalized remedies & mantras</span>
                </li>
              </ul>
              <button 
                className={`w-full py-3 rounded-lg font-medium transition-colors ${packageType === 'single' ? 'bg-[#d38f7c] hover:bg-[#c07f6d] text-white' : 'bg-gray-100 text-gray-500'}`}
              >
                {packageType === 'single' ? 'Selected' : 'Select Package'}
              </button>
            </div>
            
            <div 
              className={`p-8 rounded-2xl border-2 transition-all cursor-pointer ${packageType === 'triple' ? 'border-[#d38f7c] bg-white shadow-lg' : 'border-gray-200 bg-white'}`}
              onClick={() => setPackageType('triple')}
            >
              <div className="flex justify-between items-start mb-6">
                <div>
                  <div className="flex items-center">
                    <h3 className="text-2xl font-medium mr-3">Three Questions</h3>
                    <span className="bg-[#f8e9e5] text-[#d38f7c] text-xs font-medium px-2 py-1 rounded-full">MOST POPULAR</span>
                  </div>
                  <p className="text-[#6b7280]">Best value for multiple concerns</p>
                </div>
                <div className="text-right">
                  <div className="text-3xl font-bold text-[#d38f7c]">₹2,499</div>
                  <div className="text-sm text-[#6b7280]">Save ₹498</div>
                </div>
              </div>
              <ul className="space-y-3 mb-6">
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-[#d38f7c] mt-0.5 mr-2 flex-shrink-0" />
                  <span>3 detailed questions answered</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-[#d38f7c] mt-0.5 mr-2 flex-shrink-0" />
                  <span>Comprehensive astrological analysis</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-[#d38f7c] mt-0.5 mr-2 flex-shrink-0" />
                  <span>Personalized remedies & mantras</span>
                </li>
                <li className="flex items-start">
                  <CheckCircle className="w-5 h-5 text-[#d38f7c] mt-0.5 mr-2 flex-shrink-0" />
                  <span>Priority response (7-8 business days)</span>
                </li>
              </ul>
              <button 
                className={`w-full py-3 rounded-lg font-medium transition-colors ${packageType === 'triple' ? 'bg-[#d38f7c] hover:bg-[#c07f6d] text-white' : 'bg-gray-100 text-gray-500'}`}
              >
                {packageType === 'triple' ? 'Selected' : 'Select Package'}
              </button>
            </div>
          </div>


          
         
        </div>
      </section>


 {/* Who Should Choose This? */}

 <section className="py-20 bg-[#f8f6f2]">
  <div className="max-w-6xl mx-auto text-center px-4">
    <h2 className="font-['DM_Serif_Display'] text-4xl mb-10">
      Who Should <span className="text-[#d38f7c]">Choose This?</span>
    </h2>

    <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
      {[
        { icon: <BookOpen />, title: 'Students', desc: 'Guidance for education & focus' },
        { icon: <Briefcase />, title: 'Professionals', desc: 'Career growth decisions' },
        { icon: <Zap />, title: 'Entrepreneurs', desc: 'Right time to act or expand' },
        { icon: <Heart />, title: 'Couples', desc: 'Emotional & spiritual clarity' },
        { icon: <Compass />, title: 'Seekers', desc: 'Navigating crossroads in life' },
      ].map((item, i) => (
        <div
          key={i}
          className="group relative bg-white p-8 rounded-xl border border-gray-200 shadow-sm overflow-hidden transition-all duration-300 hover:shadow-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-[#d38f7c]/10 to-transparent opacity-0 group-hover:opacity-100 transition-all"></div>
          <div className="text-3xl items-center justify-center  flex text-[#d38f7c] mb-4">{item.icon}</div>
          <h3 className="text-xl font-semibold mb-2 relative z-10">{item.title}</h3>
          <p className="text-[#6b7280] relative z-10">{item.desc}</p>
        </div>
      ))}
    </div>
  </div>
</section>


      {/* Transformations */}
      <section className="py-20 bg-gradient-to-b from-amber-50 to-white overflow-hidden">
      <div className="text-center mb-16">
        <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
          How Our Answers Have <span className="text-[#d38f7c]">Transformed Lives</span>
        </h2>
        <p className="text-[#6b7280] max-w-2xl mx-auto">
          Real impact from real people who've used our services
        </p>
      </div>

      {/* Orbit Container */}
      <div className="relative w-[350px] h-[350px] md:w-[480px] md:h-[480px] mx-auto">
        
        {/* Center Core */}
        <motion.div 
          className="absolute inset-0 flex items-center justify-center"
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ duration: 1 }}
        >
          <div className="bg-gradient-to-br from-[#d38f7c] to-[#b87460] text-white text-center 
          rounded-full w-40 h-40 flex flex-col items-center justify-center shadow-lg shadow-amber-300/40">
            <span className="text-xl font-medium">You</span>
            <span className="text-xs opacity-90">in Harmony</span>
          </div>
        </motion.div>

        {/* Rotating Ring */}
        <motion.div
          className="absolute inset-0 flex items-center justify-center"
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 60, ease: "linear" }}
        >
          {items.map((item, i) => {
            const angle = (i / items.length) * 2 * Math.PI;
            const radius = 180;
            const x = Math.cos(angle) * radius;
            const y = Math.sin(angle) * radius;

            return (
              <motion.div
                key={i}
                className="absolute flex flex-col items-center justify-center text-center select-none cursor-default"
                style={{ transform: `translate(${x}px, ${y}px)` }}
              >
                <motion.div
                  className="bg-white w-16 h-16 rounded-full shadow-md flex items-center justify-center border border-[#f5d7c9] mb-2"
                  animate={{ scale: [1, 1.1, 1] }}
                  transition={{ repeat: Infinity, duration: 4, delay: i * 0.5 }}
                >
                  {item.icon}
                </motion.div>
                <p className="text-sm text-[#444] font-medium max-w-[90px] leading-tight">
                  {item.title}
                </p>
              </motion.div>
            );
          })}
        </motion.div>
      </div>
    </section>

      {/* FAQ Section */}
      <section className="py-16 bg-white">
        <div className="w-[92vw] max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              Frequently Asked <span className="text-[#d38f7c]">Questions</span>
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto">
              Find answers to common questions about our email consultation service
            </p>
          </div>
          
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  className="w-full text-left p-6 flex justify-between items-center hover:bg-gray-50 transition-colors"
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                >
                  <span className="font-medium text-lg">{faq.question}</span>
                  <svg
                    className={`w-5 h-5 text-[#d38f7c] transform transition-transform ${activeFaq === index ? 'rotate-180' : ''}`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </button>
                {activeFaq === index && (
                  <div className="p-6 pt-0 text-gray-600">
                    <p>{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
          
          <div className="mt-12 text-center">
            <p className="text-lg text-[#475062] mb-6">
              Still have questions? Contact our support team for assistance.
            </p>
            <a 
              href="mailto:support@example.com" 
              className="inline-flex items-center text-[#d38f7c] font-medium hover:underline"
            >
              <Mail className="w-5 h-5 mr-2" />
              support@example.com
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Question;