'use client'
import React from 'react';
import { Montserrat } from 'next/font/google';

const montserrat = Montserrat({
  subsets: ['latin'],
  display: 'swap',
});

const PricingSection = () => {
  const plans = [
    {
      name: 'Free',
      features: [
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum'
      ],
      gradient: 'linear-gradient(0.67deg, #669EF2 0.64%, #121A9F 97.17%)'
    },
    {
      name: 'Ultra',
      features: [
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum'
      ],
      gradient: 'linear-gradient(0deg, #FFCBB4 0%, #FF6C20 97.59%)'
    },
    {
      name: 'Premium',
      features: [
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum',
        'Lorem ipsum'
      ],
      gradient: 'linear-gradient(359.41deg, #1ED228 -0.62%, #056F39 99.49%)'
    }
  ];

  return (
    <div className={`w-full max-w-7xl mx-auto px-4 py-12 ${montserrat.className}`}>
      {/* Heading */}
      <h1 className="text-4xl md:text-5xl font-medium text-center mb-12">
        Pricing
      </h1>

      {/* Main Container with Light Gray Background */}
      <div className="bg-[#F3F3F3] p-6 md:p-8 rounded-2xl">
        {/* Pricing Cards Container */}
        <div className="grid md:grid-cols-3 gap-6">
          {plans.map((plan) => (
            <div
              key={plan.name}
              className="rounded-2xl overflow-hidden shadow-lg transition-transform hover:scale-105"
            >
              {/* Card Content */}
              <div
                className="h-full flex flex-col"
                style={{ background: plan.gradient }}
              >
                {/* Plan Name */}
                <div className="p-6 text-white text-2xl font-medium text-center">
                  {plan.name}
                </div>

                {/* Features List */}
                <div className="flex-1 flex flex-col gap-4 p-6">
                  {plan.features.map((feature, featureIndex) => (
                    <div
                      key={featureIndex}
                      className="text-white text-center"
                    >
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Description Text */}
        <div className="text-center max-w-4xl mx-auto mt-12 text-gray-800 px-4">
          <p className="text-base md:text-lg leading-relaxed">
            We provide legal knowledge in over 11+ languages. We simplify articles, legal acts, judgments, and 
            case studies to help you understand the law. We aim to break language barriers and make legal 
            information easy to understand for everyone. Whether you're a student, professional, or a curious 
            learner, we offer comprehensive legal resources.
          </p>
        </div>
      </div>
    </div>
  );
};

export default PricingSection;