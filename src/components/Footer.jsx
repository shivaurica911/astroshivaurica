import React from 'react';
import { MapPin, Phone, Mail, Clock } from 'lucide-react';
import footerBg from '../assets/images/footer.png';

const Footer = () => {
  return (
    <footer className="relative bg-[#f8f4ef] py-12 px-4 sm:px-6 lg:px-8">
      {/* Background pattern */}
      <div 
        className="absolute inset-0 bg-cover bg-center opacity-10 pointer-events-none"
        style={{ backgroundImage: `url(${footerBg})` }}
      />

      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-12">
          {/* Brand Info */}
          <div className="space-y-4">
            <h3 className="font-serif text-3xl text-[#3a2a22]">
              Astro ShivAurica
            </h3>
            <p className="text-[#5b4c42] leading-relaxed">
              Your trusted guide in the cosmic journey of life, providing clarity and wisdom through Vedic astrology.
            </p>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#3a2a22]">Quick Links</h4>
            <ul className="space-y-2">
              {['Home', 'Services', 'About', 'Contact', 'Blog'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-[#5b4c42] hover:text-[#d38f7c] transition-colors"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#3a2a22]">Contact Us</h4>
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MapPin className="flex-shrink-0 w-5 h-5 mt-0.5 text-[#d38f7c]" />
                <span className="text-[#5b4c42] text-sm text-start">
                  A-733, Money Plant High Street, Sarkhej–Gandhinagar Highway, Near BSNL Office, Gota, Ahmedabad, Gujarat – 382470
                </span>
              </div>
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-[#d38f7c]" />
                <a href="tel:+917859806283" className="text-[#5b4c42] hover:text-[#d38f7c] transition-colors">
                  +91 7859806283
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-[#d38f7c]" />
                <a href="mailto:support@astroshivaurica.com" className="text-[#5b4c42] hover:text-[#d38f7c] transition-colors">
                  support@astroshivaurica.com
                </a>
              </div>
            </div>
          </div>

          {/* Business Hours */}
          <div className="space-y-4">
            <h4 className="text-lg font-semibold text-[#3a2a22]">Business Hours</h4>
            <div className="space-y-2 text-[#5b4c42] text-sm">
              <div className="flex justify-between gap-2">
                <span className="whitespace-nowrap">Monday - Saturday</span>
                <span className="whitespace-nowrap">10:00 AM - 06:30 PM</span>
              </div>
            </div>
            
          
{/* Mail Us Box */}
<div className="mt-6">
  <a 
    href="mailto:support@astroshivaurica.com" 
    className="group inline-flex items-center gap-2 px-4 py-2 bg-white rounded-lg border border-[#e0d6cc] hover:bg-[#f8f4ef] transition-colors"
  >
    <Mail className="w-4 h-4 text-[#d38f7c]" />
    <span className="text-sm font-medium text-[#3a2a22] group-hover:text-[#d38f7c] transition-colors">
      Mail Us
    </span>
  </a>
</div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-[#e0d6cc] my-8"></div>

        {/* Copyright and Bottom Links */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[#8a7b6f] text-sm">
            © {new Date().getFullYear()} Astro Shiv Aurica. All rights reserved.
          </p>
          
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-[#d38f7c]" />
            <span className="text-sm text-[#8a7b6f]">Last updated: {new Date().toLocaleDateString()}</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;