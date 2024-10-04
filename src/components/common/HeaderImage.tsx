'use client';
import React from 'react';
import MotionDiv from '../common/MotionDiv';
import Layout from '../layouts/layout';

interface headerImage {
  image: string;
  header: string;
}

const HeaderImage: React.FC<headerImage> = ({ image, header }) => {
  return (
    <div
      className='bg-cover bg-center h-[700px] sm:h-[700px]   w-screen xl:w-full md:w-full sm:visible'
      style={{ backgroundImage: `url("${image}")` }}>
      <Layout>
        <div>
          <MotionDiv className='pt-48 sm:pt-60 flex items-center justify-center  md:pt-56'>
            <div>
              <div className='flex text-center items-center pt-20 justify-center text-slate-50 h-full'>
                <h1 className=' text-4xl sm:text-7xl text-cyan-light font-serif font-semibold tracking-widest md:text-8xl '>
                  {header}
                </h1>
              </div>
            </div>
          </MotionDiv>
        </div>
      </Layout>
    </div>
  );
};

export default HeaderImage;
