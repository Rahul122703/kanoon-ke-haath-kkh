'use client'

import React, { useEffect, useState } from 'react';
import Image from 'next/image';

const TestimonialCard = () => {
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const handleResize = () => {
      const baseWidth = 1149;
      const currentWidth = window.innerWidth;
      const newScale = Math.min(1, currentWidth / baseWidth);
      setScale(newScale);
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <div
      className="relative font-montserrat mx-auto"
      style={{
        width: '1149px',
        height: '606px',
        transform: `scale(${scale})`,
        transformOrigin: 'top left',
      }}
    >
      {/* Main outer rectangle with light blue background */}
      <div
        className="absolute inset-0 rounded-[20px]"
        style={{ backgroundColor: '#DBE8FC' }}
      >
        {/* Image section */}
        <div
          className="absolute rounded-l-[20px] overflow-hidden"
          style={{
            width: '561px',
            height: '306px',
            top: '35px',
            left: '39px',
          }}
        >
          <Image
            src="/co.svg"
            alt="Former Vice President giving a speech"
            fill
            className="object-cover"
            priority
          />
        </div>

        {/* Rectangle 52 - Curved quote mark section */}
        <div
          className="absolute"
          style={{
            width: '483px',
            height: '306px',
            top: '35px',
            left: '627px',
            backgroundColor: '#4285F4',
            borderRadius: '20px',
          }}
        >
          <div className="absolute inset-0 flex items-center justify-center">
            <Image
              src="/double-quote.svg"
              alt="Double quote"
              width={120}
              height={120}
              className="opacity-80"
            />
          </div>
        </div>

        {/* Rectangle 50 - Quote text section */}
        <div
          className="absolute rounded-l-[20px] rounded-r-[20px] overflow-hidden"
          style={{
            width: '1071px',
            height: '202px',
            top: '369px',
            left: '39px',
            backgroundColor: '#1967D2',
          }}
        >
          <blockquote className="text-white h-full flex flex-col justify-center px-10">
            <p className="text-2xl font-light text-center leading-relaxed mb-6 font-montserrat">
              We are fortunate to have linguistic diversity in the country.
              Our linguistic diversity is our strength as our languages
              symbolize our cultural unity.
            </p>
            <footer className="text-xl text-center font-montserrat">
              - <strong>Former Vice President Venkaiah Naidu</strong>
            </footer>
          </blockquote>
        </div>
      </div>
    </div>
  );
};

export default TestimonialCard;

