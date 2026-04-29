'use client';
import React from 'react';
import Image from 'next/image';
import MotionDiv from '@/components/common/MotionDiv';

const Hero = () => {
  return (
    <div 
      className='relative bg-cyan overflow-hidden h-[750px] sm:h-[850px] w-screen xl:w-full md:w-full flex items-center justify-center'
    >
      {/* Subtle background overlay */}
      <div 
        className="absolute inset-0 opacity-20 mix-blend-overlay" 
        style={{ backgroundImage: `url("/Home-list.svg")`, backgroundSize: 'cover', backgroundPosition: 'center' }}
      ></div>
      
      <div className='relative z-10 flex flex-col items-center justify-center h-full pt-10 px-4'>
        
        <MotionDiv delay={0.2} className='text-center mb-6 sm:mb-8'>
          <h1 className='text-6xl sm:text-8xl lg:text-9xl text-white font-serif font-bold tracking-widest drop-shadow-xl'>
            Helena
          </h1>
        </MotionDiv>
        
        <MotionDiv delay={0.4} className='relative flex flex-col items-center z-20'>
          <div className='relative w-[280px] h-[360px] sm:w-[380px] sm:h-[480px] bg-white p-3 sm:p-5 shadow-2xl transition-transform hover:scale-[1.02] duration-500'>
            <div className='relative w-full h-full border border-gray-100'>
              <Image 
                src='/IMG-20260417-WA0001 (2).jpg' 
                alt='Helena' 
                fill 
                className='object-cover'
                priority
              />
            </div>
          </div>
        </MotionDiv>
        
        <MotionDiv delay={0.6} className='mt-8 sm:mt-12 text-center'>
          <h2 className='text-3xl sm:text-5xl lg:text-6xl text-cyan-light font-serif font-semibold tracking-widest drop-shadow-md'>
            Nakladatelství List
          </h2>
        </MotionDiv>
        
      </div>
    </div>
  );
};

export default Hero;
