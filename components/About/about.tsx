'use client'

import { useState, useEffect } from 'react'
import Image from 'next/image'

export default function AboutSection() {
  const [dimensions, setDimensions] = useState({ width: 0, height: 0 })

  useEffect(() => {
    function handleResize() {
      setDimensions({
        width: window.innerWidth,
        height: window.innerHeight
      })
    }

    handleResize()
    window.addEventListener('resize', handleResize)

    return () => window.removeEventListener('resize', handleResize)
  }, [])

  return (
    <div 
      className="relative overflow-hidden font-montserrat w-full min-h-screen py-12 sm:py-16 px-4 sm:px-6 md:px-8 lg:px-16"
      style={{ 
        borderRadius: '21px',
        background: 'linear-gradient(108.18deg, #117A41 13.41%, #6CCC7F 96.04%)'
      }}
    >
      <div className="max-w-7xl mx-auto relative z-10">
        {/* About Us Heading */}
        <h1 
          className="text-white font-light text-3xl sm:text-4xl md:text-5xl mb-8 sm:mb-12"
        >
          About Us
        </h1>
        
        <div className="flex flex-col lg:flex-row gap-8 items-start lg:items-center">
          {/* Image Container */}
          <div 
            className="w-full sm:w-2/3 md:w-1/2 lg:w-5/12 rounded-[20px] overflow-hidden"
          >
            <Image
              src="/com.svg"
              alt="Students discussing in an educational setting"
              width={446}
              height={446}
              className="w-full h-auto object-cover"
              priority
            />
          </div>
          
          {/* Content Section */}
          <div 
            className="w-full lg:w-1/2"
          >
            <h2 
              className="text-white font-semibold tracking-wide uppercase text-xl sm:text-2xl md:text-3xl mb-4"
            >
              Kanoon Ke Haath
            </h2>
            
            <p 
              className="text-white/90 text-sm sm:text-base md:text-lg mb-6 sm:mb-8"
            >
              We provide legal knowledge in over 11+ languages. We simplify articles, legal 
              acts, judgments, and case studies to help you understand the law. We aim to 
              break language barriers and make legal information easy to understand for 
              everyone. Whether you're a student, professional, or a curious learner, we offer 
              comprehensive legal resources.
            </p>
            
            <button 
              className="text-white font-medium hover:opacity-90 transition-opacity uppercase bg-[#056F39] px-6 sm:px-8 py-2 sm:py-3 rounded-full text-base sm:text-lg"
            >
              Learn More
            </button>
          </div>
        </div>
      </div>

      {/* Decorative Shape (SVG) */}
      <div 
        className="absolute right-0 bottom-0 w-full sm:w-3/4 md:w-2/3 lg:w-1/2 xl:w-2/5"
        style={{
          maxWidth: '967px',
          maxHeight: '269px',
        }}
      >
        <div className="relative w-full" style={{ paddingBottom: '27.82%' }}>
          <Image
            src="/fo.svg"
            alt="Decorative shape"
            fill
            className="object-contain object-right-bottom"
            sizes="(max-width: 640px) 100vw, (max-width: 768px) 75vw, (max-width: 1024px) 66vw, (max-width: 1280px) 50vw, 40vw"
            priority
          />
        </div>
      </div>

      {/* Horizontal Line */}
      <div 
        className="absolute bottom-0 left-0 w-full"
        style={{ 
          borderTop: '1px solid rgba(0, 0, 0, 0.25)',
        }} 
      />
    </div>
  )
}

