import React, { useState } from 'react';
import { Phone, Mail, Clock, Send } from 'lucide-react';
import contactBg from '../assets/images/contact1.jpg';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: ''
  });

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

  return (
    <div className="font-sans">
      {/* Hero Section */}
     {/* Hero Section */}
     <section 
        className="relative w-full h-screen flex justify-center items-center text-center"
        style={{
          background: `url(${contactBg}) center/cover no-repeat`,
         
        }}
      >
        <div className="relative z-10 text-black px-4">
          <h1 className="text-4xl md:text-6xl font-bold mb-4 text-shadow-lg drop-shadow-lg text-gray-900">Contact Us</h1>
          <p className="text-xl mb-2 text-shadow drop-shadow-md">Zoom into your future with astrology insights!</p>
          <p className="text-2xl font-bold mt-6 mb-8 text-shadow drop-shadow-md">Shiv Aurica Astrology</p>
          <a 
            href="#" 
            className="bg-black text-white px-8 py-3 rounded-full font-bold inline-block hover:bg-gray-800 transition-all duration-300 hover:shadow-lg hover:shadow-amber-900/30 hover:-translate-y-1"
          >
            Contact Now
          </a>
        </div>
      </section>

      {/* Contact Form Section */}
      <section className="max-w-7xl mx-auto px-5 py-12">
        <div className="flex flex-col md:flex-row gap-8 justify-center">
          {/* Left: Contact Info */}
          <div className="bg-[#f7f5f1] rounded-2xl p-8 shadow-lg flex-1 max-w-md">
            <h2 className="text-2xl font-bold text-[#b87d1a] mb-3 text-start mt-10">We'd Love To Hear</h2>
            <p className="text-gray-800 mb-6 text-start">Reach out to us at</p>
            
            <div className="space-y-6">
              <div className="flex items-start gap-4">
               
                <div>
                  <p className="font-semibold text-start">+91 7859806283</p>
                  <p className="text-sm text-gray-600">(Customer support - Product Services)</p>
                </div>
              </div>
              
              <div className="flex items-center gap-4">
                
                <span className="font-semibold text-start">abhijitsinhv2@gmail.com</span>
              </div>
              
              <div className="flex items-start gap-4">
                
                <div>
                  <p className="font-semibold text-start">Working Hours:</p>
                  <p className="text-sm text-gray-600">8:00 AM - 1:00 AM Daily</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="bg-[#f7f5f1] rounded-2xl p-8 shadow-lg flex-1 max-w-md text-start">
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label htmlFor="name" className="block text-sm font-bold  text-gray-800 mb-1">
                  Your Name
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-[#e0d6c8] focus:ring-2 focus:ring-[#b87d1a] focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label htmlFor="email" className="block text-sm font-bold  text-gray-800 mb-1">
                  Email Address
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-[#e0d6c8] focus:ring-2 focus:ring-[#b87d1a] focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label htmlFor="phone" className="block text-sm font-bold  text-gray-800 mb-1">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-[#e0d6c8] focus:ring-2 focus:ring-[#b87d1a] focus:border-transparent"
                  required
                />
              </div>

              <div>
                <label htmlFor="message" className="block text-sm font-bold  text-gray-800 mb-1">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows="4"
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full px-4 py-3 rounded-lg border border-[#e0d6c8] focus:ring-2 focus:ring-[#b87d1a] focus:border-transparent"
                  required
                ></textarea>
              </div>

              <p className="text-sm text-gray-600">Our team will get back to you as soon as possible.</p>

              <button
                type="submit"
                className="w-full bg-black text-white py-3 px-6 rounded-lg font-bold hover:bg-gray-800 transition-colors flex items-center justify-center gap-2"
              >
                <Send size={18} />
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;