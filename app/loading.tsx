'use client'
import React from 'react';
import Lottie from 'lottie-react';
import loaderAnimation from '@/public/loader.json';  

 
const Loading = () => {
  return (
    <div className="flex items-center justify-center min-h-screen bg-white">
      <div className="w-48 h-48">
        <Lottie animationData={loaderAnimation} loop autoplay />
      </div>
    </div>
  );
};

export default Loading;
