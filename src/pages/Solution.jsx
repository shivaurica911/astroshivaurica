import React, { useState } from 'react';
import { Phone, Heart, Briefcase, Zap, Star, Check, ArrowRight, Mail} from 'lucide-react';


const Solution = () => {

  const [activeFaq, setActiveFaq] = useState(null);
  const benefits = [
    { icon: <Check className="w-5 h-5 text-[#d38f7c]" />, text: 'Personalized insights tailored to your unique situation' },
    { icon: <Check className="w-5 h-5 text-[#d38f7c]" />, text: 'Clarity on life direction with a full astrological analysis' },
    { icon: <Check className="w-5 h-5 text-[#d38f7c]" />, text: 'Practical remedies and actionable solutions' },
    { icon: <Check className="w-5 h-5 text-[#d38f7c]" />, text: 'Empowerment through understanding planetary influences' },
    { icon: <Check className="w-5 h-5 text-[#d38f7c]" />, text: 'A clear roadmap for growth, harmony, and success' }
  ];

  const services = [
    {
      icon: <Heart className="w-8 h-8 text-[#d38f7c]" />,
      title: 'Love & Relationships',
      description: 'Get clarity in love, marriage, or healing from breakups. Build stronger, healthier, and lasting relationships.'
    },
    {
      icon: <Briefcase className="w-8 h-8 text-[#d38f7c]" />,
      title: 'Career Guidance',
      description: 'Discover career options aligned with your chart and unlock new professional opportunities.'
    },
    {
      icon: <Zap className="w-8 h-8 text-[#d38f7c]" />,
      title: 'Business Strategy',
      description: 'Learn when to take bold steps, when to be cautious, and how to align your efforts for success.'
    },
    {
      icon: <Star className="w-8 h-8 text-[#d38f7c]" />,
      title: 'Yearly Forecast',
      description: 'Detailed predictions for the upcoming year to help you prepare and plan effectively.'
    }
  ];

  const faqs = [
    {
      question: 'Can I ask multiple questions during the consultation?',
      answer: 'Yes, absolutely. Our astrologers are here to provide comprehensive guidance on all your concerns.'
    },
    {
      question: 'Can I reschedule or cancel my appointment?',
      answer: 'Yes, you can reschedule or cancel with prior notice. We understand that plans can change.'
    },
    {
      question: 'How will the consultation be conducted?',
      answer: 'Consultations are conducted over a private, one-on-one call at your scheduled time.'
    },
    {
      question: 'What can I expect from the consultation?',
      answer: 'You can expect clarity, solutions, and practical steps tailored to your specific concerns and birth chart.'
    }
  ];

  return (
    <div className="min-h-screen bg-[#f9f8f6] text-[#141826] font-sans">
      {/* Hero Section */}
      <section className="relative py-16 md:py-24 bg-gradient-to-b from-[#f3efe9] to-[#f9f8f6]">
        <div className="w-[92vw] max-w-6xl mx-auto px-4 text-center">
          <div className="inline-flex items-center bg-[#f8e9e5] text-[#d38f7c] text-sm font-medium px-4 py-2 rounded-full mb-6">
            <Phone className="w-4 h-4 mr-2" />
            Affordable Solution on Call
          </div>
          <h1 className="font-['DM_Serif_Display'] text-4xl md:text-6xl font-normal mb-6">
            Vedic Astrology <span className="text-[#d38f7c]">Consultation</span>
          </h1>
          <p className="text-xl text-[#475062] max-w-3xl mx-auto mb-10">
            Your life has a blueprint written in the stars. Uncover hidden truths and receive clarity on life's most important areas.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <a 
              href="#booking" 
              className="bg-[#d38f7c] hover:bg-[#c07f6d] text-white font-medium py-3 px-8 rounded-full transition-colors flex items-center"
            >
              Book Your Session
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
            <a 
              href="#services" 
              className="bg-white hover:bg-gray-50 text-[#d38f7c] font-medium py-3 px-8 rounded-full border border-[#d38f7c] transition-colors"
            >
              Learn More
            </a>
          </div>
        </div>
      </section>

      {/* What You'll Get */}
      <section className="py-16 bg-white">
        <div className="w-[92vw] max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              What You'll <span className="text-[#d38f7c]">Get</span>
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto">
              In-depth insights and practical guidance from experienced Vedic astrologers
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f8e9e5] flex items-center justify-center mr-4 mt-1">
                  <Check className="w-4 h-4 text-[#d38f7c]" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[#141826] mb-1">Personalized Counseling</h3>
                  <p className="text-[#6b7280]">In-depth insights into your life through Vedic Astrology.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f8e9e5] flex items-center justify-center mr-4 mt-1">
                  <Check className="w-4 h-4 text-[#d38f7c]" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[#141826] mb-1">Love & Marriage Analysis</h3>
                  <p className="text-[#6b7280]">Understand your romantic journey and strengthen your bond.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f8e9e5] flex items-center justify-center mr-4 mt-1">
                  <Check className="w-4 h-4 text-[#d38f7c]" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[#141826] mb-1">Career Clarity</h3>
                  <p className="text-[#6b7280]">Discover your destined career path with planetary guidance.</p>
                </div>
              </div>
            </div>
            
            <div className="space-y-6">
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f8e9e5] flex items-center justify-center mr-4 mt-1">
                  <Check className="w-4 h-4 text-[#d38f7c]" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[#141826] mb-1">Yearly Forecast</h3>
                  <p className="text-[#6b7280]">Detailed predictions to help you prepare and plan.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f8e9e5] flex items-center justify-center mr-4 mt-1">
                  <Check className="w-4 h-4 text-[#d38f7c]" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[#141826] mb-1">Wealth & Business</h3>
                  <p className="text-[#6b7280]">Identify financial growth areas and strategic business moves.</p>
                </div>
              </div>
              
              <div className="flex items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-full bg-[#f8e9e5] flex items-center justify-center mr-4 mt-1">
                  <Check className="w-4 h-4 text-[#d38f7c]" />
                </div>
                <div>
                  <h3 className="text-lg font-medium text-[#141826] mb-1">Practical Remedies</h3>
                  <p className="text-[#6b7280]">Simple yet powerful solutions that bring real results.</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Specialized Consultations */}
      <section id="services" className="py-16 bg-[#f9f8f6]">
        <div className="w-[92vw] max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              Specialized <span className="text-[#d38f7c]">Consultations</span>
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto">
              Tailored guidance for every aspect of your life
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div key={index} className="bg-white p-8 rounded-xl hover:shadow-lg transition-shadow">
                <div className="w-12 h-12 rounded-full bg-[#f8e9e5] flex items-center justify-center mb-6">
                  {service.icon}
                </div>
                <h3 className="text-xl font-medium text-[#141826] mb-3">{service.title}</h3>
                <p className="text-[#6b7280]">{service.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* Benefits of a Session */}
            <section className="py-16 bg-[#f9f8f6]">
        <div className="w-[92vw] max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              Benefits of a <span className="text-[#d38f7c]">Session</span>
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto">
              Discover how our astrological guidance can transform your life
            </p>
          </div>
          
          <div className="grid md:grid-cols-1 gap-6">
            {benefits.map((benefit, index) => (
              <div key={index} className="bg-white p-6 rounded-xl shadow-sm flex items-start">
                <div className="bg-[#f8f1e9] p-2 rounded-lg mr-4">
                  {benefit.icon}
                </div>
                <p className="text-[#141826] flex-1">{benefit.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-16 bg-white">
        <div className="w-[92vw] max-w-4xl mx-auto px-4">
          <div className="bg-gradient-to-br from-[#faf7f2] to-[#f8f1e9] rounded-2xl p-8 md:p-12 text-center">
            <div className="inline-flex items-center bg-white text-[#d38f7c] text-sm font-medium px-4 py-2 rounded-full mb-6">
              <Star className="w-4 h-4 mr-2" />
              Why Choose Us
            </div>
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-6">
              One call can change <span className="text-[#d38f7c]">everything</span>
            </h2>
            <p className="text-[#475062] text-lg mb-8 max-w-2xl mx-auto">
              Our astrologers listen with empathy, uncover the real causes of your struggles, and provide direct, actionable solutions—not fear, not confusion, only clarity.
            </p>
            <a 
              href="#booking" 
              className="inline-flex items-center bg-[#d38f7c] hover:bg-[#c07f6d] text-white font-medium py-3 px-8 rounded-full transition-colors"
            >
              Book Your Session
              <ArrowRight className="w-4 h-4 ml-2" />
            </a>
          </div>
        </div>
      </section>

    {/* FAQ Section */}
    <section className="py-16 bg-[#f9f8f6]">
        <div className="w-[92vw] max-w-4xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-4">
              Frequently Asked <span className="text-[#d38f7c]">Questions</span>
            </h2>
            <p className="text-[#6b7280] max-w-2xl mx-auto">
              Find answers to common questions about our consultation services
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
                    className={`w-5 h-5 text-[#d38f7c] transform transition-transform ${
                      activeFaq === index ? "rotate-180" : ""
                    }`}
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 9l-7 7-7-7"
                    />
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
          
         
        </div>
      </section>
    

      {/* Booking CTA */}
      <section id="booking" className="py-16 bg-white">
        <div className="w-[92vw] max-w-4xl mx-auto px-4 text-center">
          <div className="bg-gradient-to-r from-[#f8f1e9] to-[#f9f8f6] rounded-2xl p-8 md:p-12">
            <h2 className="font-['DM_Serif_Display'] text-3xl md:text-4xl font-normal mb-6">
              Ready to Discover Your <span className="text-[#d38f7c]">Path Forward</span>?
            </h2>
            <p className="text-[#475062] text-lg mb-8 max-w-2xl mx-auto">
              Book your consultation today and take the first step toward clarity and transformation.
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a 
                href="tel:+1234567890" 
                className="bg-[#d38f7c] hover:bg-[#c07f6d] text-white font-medium py-3 px-8 rounded-full transition-colors flex items-center"
              >
                <Phone className="w-5 h-5 mr-2" />
                Call to Book
              </a>
              <a 
                href="#" 
                className="bg-white hover:bg-gray-50 text-[#d38f7c] font-medium py-3 px-8 rounded-full border border-[#d38f7c] transition-colors"
              >
                Email Us
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Solution;
