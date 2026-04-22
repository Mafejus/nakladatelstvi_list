'use client';
import React from 'react';
import Image from 'next/image';
import MotionDiv from '@/components/common/MotionDiv';

const Hero = () => {
  return (
    <div 
      className='bg-cover bg-center h-[600px] sm:h-[700px] w-screen xl:w-full md:w-full'
      style={{ backgroundImage: `url("/IMG-20260417-WA0001 (2).jpg")` }}
    >
      <div className='flex flex-col items-center justify-center h-full pt-16'>
        
        <MotionDiv delay={0.2} className='text-center mb-6 mt-10'>
          <h1 className='text-5xl sm:text-7xl lg:text-8xl text-white font-serif font-bold tracking-widest drop-shadow-xl'>
            Helena
          </h1>
        </MotionDiv>
        
        {/* Floating portrait removed because it's already part of the new background image */}
        
        <MotionDiv delay={0.6} className='mt-20 text-center'>
          <h1 className='text-5xl sm:text-7xl lg:text-8xl text-cyan-light font-serif font-semibold tracking-widest drop-shadow-md'>
            Nakladatelství List
          </h1>
        </MotionDiv>
        
      </div>
    </div>
  );
};

export default Hero;
