'use client'
import React from 'react';
import Image from 'next/image';

const TestimonialCard = () => {
  return (
    <div className="w-full max-w-4xl mx-auto p-4">
      <div className="flex flex-col bg-[#DBE8FC] rounded-2xl overflow-hidden shadow-lg">
        {/* Top Container */}
        <div className="flex flex-col md:flex-row">
          {/* Image Section */}
          <div className="flex-1 relative aspect-[16/9] md:aspect-[4/3]">
            <Image
              src="/landingpage/formervicepresident.svg"
              alt="Former Vice President speaking"
              fill
              className="object-cover"
              priority
            />
          </div>

          {/* Quote Mark Section */}
          <div className="flex-1 bg-[#4285F4] flex items-center justify-center p-12 md:p-16">
            <div className="relative w-16 h-16 md:w-24 md:h-24">
              <Image
                src="/landingpage/double-quote.svg"
                alt="Quote symbol"
                fill
                className="object-contain"
              />
            </div>
          </div>
        </div>

        {/* Quote Text Section */}
        <div className="bg-[#1967D2] p-6 md:p-8 lg:p-10">
          <div className="flex flex-col items-center gap-4 md:gap-6">
            <p className="text-white text-lg md:text-xl lg:text-2xl text-center leading-relaxed">
              We are fortunate to have linguistic diversity in the country.
              Our linguistic diversity is our strength as our languages
              symbolize our cultural unity.
            </p>
            <p className="text-white text-base md:text-lg font-bold">
              - Former Vice President Venkaiah Naidu
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;