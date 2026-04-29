'use client';
import React from 'react';
import Image from 'next/image';
import MotionDiv from '@/components/common/MotionDiv';

const Hero = () => {
  return (
    <div 
      className='relative overflow-hidden h-[750px] sm:h-[850px] w-screen xl:w-full md:w-full flex items-center justify-center'
    >
      {/* The original photo as background with a slight blur/darkening so the foreground text/image stand out */}
      <div 
        className="absolute inset-0" 
        style={{ 
          backgroundImage: `url("/IMG-20260417-WA0001 (2).jpg")`, 
          backgroundSize: 'cover', 
          backgroundPosition: 'center',
          filter: 'brightness(0.6) blur(4px)'
        }}
      ></div>
      
      <div className='relative z-10 flex flex-col items-center justify-between h-full py-16 px-4 w-full'>
        
        <MotionDiv delay={0.2} className='text-center mt-4'>
          <h1 className='text-6xl sm:text-8xl lg:text-9xl text-white font-serif font-bold tracking-widest drop-shadow-2xl'>
            Helena
          </h1>
        </MotionDiv>
        
        <MotionDiv delay={0.4} className='relative flex flex-col items-center z-20 flex-grow justify-center w-full'>
          <div className='relative w-full max-w-[400px] h-[350px] sm:max-w-[500px] sm:h-[500px]'>
            <Image 
              src='/IMG-20260417-WA0001__2_-removebg-preview.png' 
              alt='Helena' 
              fill 
              className='object-contain drop-shadow-2xl'
              priority
            />
          </div>
        </MotionDiv>
        
        <MotionDiv delay={0.6} className='text-center mb-4'>
          <h2 className='text-4xl sm:text-6xl lg:text-7xl text-white font-serif font-semibold tracking-widest drop-shadow-2xl'>
            Nakladatelství List
          </h2>
        </MotionDiv>
        
      </div>
    </div>
  );
};

export default Hero;
