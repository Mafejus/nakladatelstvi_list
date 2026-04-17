'use client';
import React from 'react';
import Image from 'next/image';
import MotionDiv from '@/components/common/MotionDiv';

const Hero = () => {
  return (
    <div 
      className='bg-cover bg-center h-[600px] sm:h-[700px] w-screen xl:w-full md:w-full'
      style={{ backgroundImage: `url("/Home-list.svg")` }}
    >
      <div className='flex flex-col items-center justify-center h-full pt-16'>
        
        <MotionDiv delay={0.2} className='text-center mb-6 mt-10'>
          <h1 className='text-5xl sm:text-7xl lg:text-8xl text-white font-serif font-bold tracking-widest drop-shadow-xl'>
            Helena
          </h1>
        </MotionDiv>
        
        <MotionDiv delay={0.4} className='relative flex flex-col items-center'>
          {/* Fotka jako vytištěný snímek ležící na stole */}
          <div className='relative w-[180px] h-[230px] sm:w-[240px] sm:h-[300px] bg-white p-3 lg:p-4 shadow-2xl -rotate-6 transition-transform hover:rotate-0 duration-500'>
            <div className='relative w-full h-full border border-gray-200'>
              <Image 
                src='/helena.jpg' 
                alt='Helena' 
                fill 
                className='object-cover'
              />
            </div>
          </div>
        </MotionDiv>
        
        <MotionDiv delay={0.6} className='mt-20 text-center'>
          <h2 className='text-2xl sm:text-3xl lg:text-4xl text-cyan-light font-serif font-semibold tracking-widest drop-shadow-md'>
            Nakladatelství List
          </h2>
        </MotionDiv>
        
      </div>
    </div>
  );
};

export default Hero;
