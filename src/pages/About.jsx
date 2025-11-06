import React from 'react';
import icon1 from '../assets/images/icon1.png';
import icon2 from '../assets/images/icon2.png';
import aboutUs1 from '../assets/images/about_us1.jpg';

const About = () => {
  return (
    <div className="font-sans">
      {/* Hero Section */}
      <section className="relative min-h-[320px] md:min-h-[40vw] max-h-[520px] flex items-center bg-[#f3efe9] overflow-hidden">
        {/* Background pattern */}
        <div 
          className="absolute inset-0 bg-[url('https://plus.unsplash.com/premium_photo-1699967437640-17ec76db90d5?q=80&w=1074&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D')] bg-center bg-cover bg-no-repeat opacity-[0.22] pointer-events-none"
          aria-hidden="true"
        />
        
        <div className="text-center relative z-10 w-[92vw] max-w-[1100px] mx-auto py-[clamp(32px,6vw,64px)]">
          <span className="block font-bold text-[clamp(12px,1.2vw,14px)] tracking-[0.12em] uppercase text-[#d38f7c] mb-[clamp(8px,1.2vw,12px)]">
            OUR STORY
          </span>
          <h1 className="font-['DM_Serif_Display'] font-normal leading-[1.05] text-[clamp(36px,7vw,74px)] text-[#141826] mb-[clamp(10px,1.6vw,14px)]">
            About Shiv Aurica
          </h1>
          <p className="mx-auto max-w-[65ch] text-center text-[#475062] text-lg leading-relaxed">
            We are dedicated to guiding you with authentic astrological wisdom. Our journey blends tradition and modern insight to help you discover your true path.
          </p>
        </div>
      </section>

      {/* Tarot Split Section */}
      <section className="py-[clamp(28px,4vw,48px)] bg-white">
        <div className="w-[92vw] max-w-[1200px] mx-auto grid grid-cols-1 lg:grid-cols-[1.05fr_1fr] gap-[clamp(24px,4vw,48px)] items-center">
          {/* Left Content */}
          <div className="relative">
            <span className="block font-['DM_Serif_Display'] italic text-[clamp(13px,1.2vw,18px)] text-[#7b7b7b] tracking-[0.02em] mb-1.5">
              Clarity and Guidance through Tarot Readings
            </span>
            <h2 className="font-['DM_Serif_Display'] font-normal leading-[1.05] text-[clamp(34px,6.2vw,64px] text-[#141826] mb-3">
              Tarot Insights: Navigating<br />Life's Mysteries
            </h2>
            <p className="max-w-[62ch] text-[clamp(14px,1.6vw,18px)] leading-relaxed text-[#475062] mb-[clamp(12px,2vw,26px)]">
              Delve into the ancient art of tarot with personalized readings that illuminate your path and
              empower your decisions. Each card drawn offers a symbolic reflection of your current circumstances,
              providing deep insights into relationships, career opportunities, and personal growth.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-[clamp(16px,2vw,28px)_clamp(20px,3vw,40px)] mt-[clamp(14px,2vw,22px)]">
              {/* Feature 1 */}
              <div className="flex gap-3.5 items-start">
                <img 
                  src={icon1} 
                  alt="" 
                  className="w-[84px] h-[84px] flex-shrink-0 rounded-full bg-white p-3.5 object-contain"
                />
                <div>
                  <h3 className="font-semibold text-[clamp(17px,2vw,22px)] leading-snug text-[#141826] mb-1">
                    Insightful Guidance
                  </h3>
                  <p className="text-[clamp(13px,1.4vw,16px)] leading-relaxed text-[#60697b] m-0">
                    Tarot consultations offer deep insights into your current situation.
                  </p>
                </div>
              </div>

              {/* Feature 2 */}
              <div className="flex gap-3.5 items-start">
                <img 
                  src={icon2} 
                  alt="" 
                  className="w-[84px] h-[84px] flex-shrink-0 rounded-full bg-white p-3.5 object-contain"
                />
                <div>
                  <h3 className="font-semibold text-[clamp(17px,2vw,22px)] leading-snug text-[#141826] mb-1">
                    Self-Reflection
                  </h3>
                  <p className="text-[clamp(13px,1.4vw,16px)] leading-relaxed text-[#60697b] m-0">
                    The cards encourage introspection and self-awareness, helping you.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative lg:order-1">
            <div 
              className="w-full aspect-[4/3] bg-cover bg-center rounded-none lg:rounded-none lg:rounded-bl-[220px] lg:rounded-tr-[28px] shadow-lg overflow-hidden"
              style={{ backgroundImage: `url(${aboutUs1})` }}
              aria-hidden="true"
            />
            <a 
              href="#" 
              className="absolute top-[clamp(10px,1.8vw,18px)] right-[clamp(10px,1.8vw,18px)] px-[18px] py-3 bg-[#d4af37] text-[#111] font-bold text-[clamp(13px,1.6vw,15px)] tracking-[0.02em] no-underline rounded-full shadow-lg transition-all duration-150 hover:translate-y-[-2px] hover:shadow-xl hover:bg-[#ebe3e3] focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#000] focus:bg-[#151414] focus:text-white"
              aria-label="Get started"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
