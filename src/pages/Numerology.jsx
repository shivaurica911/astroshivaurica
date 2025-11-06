import React, { useState } from 'react';
import { Sparkles, Target, Smartphone, Car, User, Check, ArrowRight, Send, Clock } from 'lucide-react';

const Numerology = () => {
  const [activeTab, setActiveTab] = useState('name');
  const [activeFaq, setActiveFaq] = useState(null);
  
  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const services = [
    {
      id: 'name',
      icon: <User className="w-6 h-6" />,
      title: 'Name Correction',
      description: 'Align your name with your destiny for better opportunities',
      benefits: [
        'Identify your correct Name Number',
        'Multiple name spelling options',
        'Step-by-step implementation guide',
        'Results visible in 3-6 months'
      ]
    },
    {
      id: 'business',
      icon: <Target className="w-6 h-6" />,
      title: 'Business Name',
      description: 'Attract prosperity and growth with the right business name',
      benefits: [
        'Detailed name analysis',
        'Industry-aligned suggestions',
        'Success vibration matching',
        'Practical implementation steps'
      ]
    },
    {
      id: 'mobile',
      icon: <Smartphone className="w-6 h-6" />,
      title: 'Mobile Number',
      description: 'Transform your communication and opportunities',
      benefits: [
        'Complete vibration analysis',
        'Alternative number suggestions',
        'Business & relationship impact',
        'Energy balancing guidance'
      ]
    },
    {
      id: 'vehicle',
      icon: <Car className="w-6 h-6" />,
      title: 'Vehicle Number',
      description: 'Ensure safe and prosperous journeys',
      benefits: [
        'Current number analysis',
        'Alternative number options',
        'Remedies for negative vibrations',
        'Safety and prosperity alignment'
      ]
    }
  ];

  return (
    <div className="min-h-screen bg-[#f9f8f6] text-[#141826] font-sans">
      {/* Hero Section */}
      <section className="relative py-20 md:py-28 bg-gradient-to-b from-[#f3efe9] to-[#f9f8f6]">
        <div className="w-[92vw] max-w-6xl mx-auto px-4 text-center">
          <h1 className="font-['DM_Serif_Display'] text-4xl md:text-6xl font-normal mb-6">
            Transform Your Life with <span className="text-[#d38f7c]">Numerology</span>
          </h1>
          <p className="text-xl md:text-2xl text-[#475062] max-w-4xl mx-auto mb-8">
            Align Your Name, Numbers & Destiny for a Brighter Future
          </p>
          <p className="text-lg text-[#6b7280] max-w-3xl mx-auto mb-10">
            Numbers are not just digits—they carry vibrations that shape your life journey. Through ancient Vedic Numerology, we help you align your name, business, and daily tools with cosmic energies.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a href="#services" className="bg-[#d38f7c] hover:bg-[#c07f6d] text-white font-medium py-3 px-8 rounded-full transition-colors">
              Explore Services
            </a>
            <a href="#contact" className="bg-white hover:bg-gray-50 text-[#d38f7c] font-medium py-3 px-8 rounded-full border border-[#d38f7c] transition-colors">
              Get Your Report
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-16 md:py-24 bg-white">
        <div className="w-[92vw] max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              Our <span className="text-[#d38f7c]">Numerology</span> Services
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto">
              Choose the service that resonates with your needs and unlock your true potential
            </p>
          </div>

          {/* Service Tabs */}
          <div className="mb-12
           overflow-x-auto">
            <div className="flex space-x-2 pb-2">
              {services.map((service) => (
                <button
                  key={service.id}
                  onClick={() => setActiveTab(service.id)}
                  className={`flex items-center px-6 py-3 rounded-full whitespace-nowrap transition-colors ${
                    activeTab === service.id
                      ? 'bg-[#d38f7c] text-white'
                      : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                  }`}
                >
                  <span className="mr-2">{service.icon}</span>
                  {service.title}
                </button>
              ))}
            </div>
          </div>

          {/* Service Content */}
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h3 className="text-2xl md:text-3xl font-['DM_Serif_Display']">
                {services.find(s => s.id === activeTab).title}
              </h3>
              <p className="text-[#475062] text-lg">
                {services.find(s => s.id === activeTab).description}
              </p>
              <ul className="space-y-3">
                {services.find(s => s.id === activeTab).benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <Check className="w-5 h-5 text-[#d38f7c] mt-1 mr-2 flex-shrink-0" />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
              <button className="mt-6 bg-[#d38f7c] hover:bg-[#c07f6d] text-white font-medium py-3 px-8 rounded-full transition-colors flex items-center">
                Get Started
                <ArrowRight className="w-4 h-4 ml-2" />
              </button>
            </div>
            <div className="bg-gray-50 p-8 rounded-2xl border border-gray-100">
              <div className="aspect-w-16 aspect-h-9 bg-gradient-to-br from-[#f8e9e5] to-[#f9f8f6] rounded-lg flex items-center justify-center p-8">
                <div className="text-center">
                  <Sparkles className="w-12 h-12 text-[#d38f7c] mx-auto mb-4" />
                  <h4 className="text-xl font-medium mb-2">Personalized Report</h4>
                  <p className="text-[#6b7280] mb-4">
                    Receive a detailed PDF analysis within 48 hours, no consultation needed
                  </p>
                  <div className="flex items-center justify-center text-sm text-[#6b7280]">
                    <Clock className="w-4 h-4 mr-1" />
                    <span>48-hour delivery</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24 bg-[#f9f8f6]">
        <div className="w-[92vw] max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              How It <span className="text-[#d38f7c]">Works</span>
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto">
              Get your personalized numerology report in just a few simple steps
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                step: '01',
                title: 'Select Service',
                description: 'Choose from our numerology services that best fits your needs'
              },
              {
                step: '02',
                title: 'Provide Details',
                description: 'Share your name, birth date, and other relevant information'
              },
              {
                step: '03',
                title: 'Receive Report',
                description: 'Get your detailed PDF analysis delivered within 48 hours'
              }
            ].map((item, index) => (
              <div key={index} className="bg-white p-8 rounded-2xl shadow-sm border border-gray-100 text-center">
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

     

      {/* FAQ Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="w-[92vw] max-w-4xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              Frequently Asked <span className="text-[#d38f7c]">Questions</span>
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto">
              Find answers to common questions about our numerology services
            </p>
          </div>

          <div className="space-y-4">
            {[
              {
                q: "How soon will I receive my numerology report?",
                a: "You'll receive your detailed PDF numerology report within 48 hours of submitting your information and completing payment."
              },
              {
                q: "Do I need to schedule a consultation?",
                a: "No consultation is needed. Our detailed PDF reports provide all the insights and guidance you need without requiring a live session."
              },
              {
                q: "What information do I need to provide?",
                a: "We typically need your full name at birth, date of birth, and for specific services, details like your business name, mobile number, or vehicle number."
              },
              {
                q: "How accurate is numerology?",
                a: "Numerology has been used for centuries as a tool for self-discovery and guidance. While results vary by individual, many people find the insights valuable for personal growth and decision-making."
              },
              {
                q: "Is my personal information secure?",
                a: "Yes, we take your privacy seriously. Your information is kept confidential and will never be shared with third parties."
              }
            ].map((faq, index) => (
              <div key={index} className="border border-gray-200 rounded-xl overflow-hidden">
                <button
                  className="w-full text-left p-6 flex justify-between items-center hover:bg-gray-50 transition-colors"
                  onClick={() => setActiveFaq(activeFaq === index ? null : index)}
                >
                  <span className="font-medium text-lg">{faq.q}</span>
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
                    <p>{faq.a}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Numerology;
