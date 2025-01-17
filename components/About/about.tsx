import React from 'react';

const AboutSection = () => {
  return (
    <div 
      className="font-montserrat bg-gradient-to-br from-emerald-600 to-emerald-400 rounded-tl-[21px]"
      style={{
        width: '1432px',
        height: '793px',
        position: 'absolute',
        top: '4941px',
        left: '49px',
      }}
    >
      <div className="p-8">
        <h1 className="text-white text-5xl font-light mb-16">About Us</h1>
        
        <div className="flex flex-col lg:flex-row gap-8 max-w-6xl items-center">
          <div className="w-full lg:w-1/2">
            <img 
              src="com.svg" 
              alt="Students discussing in a classroom setting"
              className="rounded-3xl w-full h-auto shadow-lg"
            />
          </div>
          
          <div className="w-full lg:w-1/2 text-white">
            <h2 className="text-3xl font-bold mb-6 tracking-wide">
              KANOON KE HAATH
            </h2>
            
            <p className="text-lg leading-relaxed mb-8">
              We provide legal knowledge in over 11+ languages. We simplify articles, legal
              acts, judgments, and case studies to help you understand the law. We aim to
              break language barriers and make legal information easy to understand for
              everyone. Whether you're a student, professional, or a curious learner, we offer
              comprehensive legal resources.
            </p>
            
            <button className="bg-emerald-800 hover:bg-emerald-900 text-white font-medium py-3 px-8 rounded-lg transition-colors duration-200">
              LEARN MORE
            </button>
          </div>
        </div>
        
        {/* Decorative circle */}
        <div className="absolute bottom-0 right-0 w-64 h-64 bg-coral-400 rounded-tl-full -z-10" />
      </div>
    </div>
  );
};

export default AboutSection;