'use client';
import React from 'react';
import Image from 'next/image';
import MotionDiv from '@/components/common/MotionDiv';

const Hero = () => {
  return (
    <div 
      className='relative overflow-hidden h-[500px] sm:h-[600px] lg:h-[700px] w-full flex items-center justify-center bg-[#FFF8ED]'
    >
      {/* The original photo as background with a slight blur/darkening so the foreground text/image stand out */}
      <div 
        className="absolute inset-0" 
        style={{ 
          backgroundImage: `url("/Home-list-clean.jpg")`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          filter: 'brightness(0.7)'
        }}
      ></div>
      
      <div className='relative z-10 flex flex-col items-center justify-between h-full py-8 sm:py-12 px-4 w-full'>
        
        <MotionDiv delay={0.2} className='text-center mt-2'>
          <h1 className='text-5xl sm:text-7xl lg:text-8xl text-white font-serif font-bold tracking-widest drop-shadow-2xl'>
            Helena
          </h1>
        </MotionDiv>
        
        <MotionDiv delay={0.4} className='relative flex flex-col items-center z-20 flex-grow justify-center w-full'>
          <div className='relative w-full max-w-[300px] h-[250px] sm:max-w-[400px] sm:h-[350px] lg:max-w-[450px] lg:h-[400px]'>
            <Image 
              src='/IMG-20260417-WA0001__2_-removebg-preview.png' 
              alt='Helena' 
              fill 
              className='object-contain drop-shadow-2xl'
              priority
            />
          </div>
        </MotionDiv>
        
        <MotionDiv delay={0.6} className='text-center mb-2'>
          <h2 className='text-3xl sm:text-5xl lg:text-6xl text-white font-serif font-semibold tracking-widest drop-shadow-2xl'>
            Nakladatelství List
          </h2>
        </MotionDiv>
        
      </div>
    </div>
  );
};

export default Hero;
