import React from 'react';
import heroImage from '../assets/images/hero.png';

export default function Hero() {
  return (
    <div className="min-h-screen bg-white text-gray-900 flex items-center justify-center px-4 py-12 relative overflow-hidden">
      {/* Content */}
      <div className="max-w-5xl w-full mx-auto relative z-10">
        <div className="grid lg:grid-cols-2  items-center">
          {/* Left Content */}
          <div className="space-y-6 text-start">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 leading-tight">
              Unlock Your Destiny with{' '}
              <span className="text-[#772834] ">Shiv Astrology</span>
            </h1>
            
            <div className="space-y-4">
              <p className="text-lg text-gray-700">
                <span className="font-semibold text-gray-900">Kundli (Natal Chart)</span> maps the exact sky at your birth—signs, houses, and planetary strengths reveal your path.
              </p>
              
              <p className="text-lg text-gray-600">
                Get simple, practical guidance you can trust for career, relationships, health, and timing.
              </p>
            </div>

            
          </div>

          {/* Right Content - Hero Image */}
          <div className="flex justify-center lg:justify-end">
            <div className="relative w-full max-w-md group">
              {/* Glow effect */}
              <div className="absolute inset-0 bg-gradient-to-r from-amber-100 to-transparent rounded-full opacity-70 blur-xl group-hover:opacity-90 transition-opacity duration-300"></div>
              
              {/* Main image with animations */}
              <div className="relative">
              <img 
                  src={heroImage} 
                  alt="Astrology" 
                  className="w-full h-auto rounded-full border-4 border-white shadow-2xl animate-spin hover:scale-105 transition-transform duration-300"
                  style={{ animation: 'spin 20s linear infinite' }}
                />
                
                {/* Decorative elements */}
                <div className="absolute -top-2 -right-2 w-10 h-10 bg-amber-400 rounded-full opacity-70 animate-pulse"></div>
                <div className="absolute -bottom-2 -left-2 w-8 h-8 bg-[#772834] rounded-full animate-bounce" style={{ animationDelay: '0.5s' }}></div>
              </div>
              
              {/* Orbiting circle */}
              <div className="absolute top-1/2 left-1/2 w-[110%] h-[110%] -translate-x-1/2 -translate-y-1/2 border-2 border-amber-100/50 rounded-full animate-spin-slow"></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}