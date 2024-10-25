import React from 'react';
import Image from 'next/image';

interface info {
  title: string;
  image: string;
  text: string;
}

function Info1({ title, image, text }: info) {
  return (
    <div className='max-w-5xl text-black mx-auto'>
      <div
        className={`sm:flex flex-wrp gap-16 mx-auto max-w-5xl my-20 rounded-lg justify-between bg-white`}>
        {/* left side information */}
        <div className='bg-white p-5 max-w-xl grid grid-cols-1 pt-10 rounded-lg sm:pt-5 content-between'>
          <div>
            <h4 className='sm:text-5xl text-3xl font-medium text-cyan'>{title}</h4>
            <Image
              className='rounded-lg mx-auto sm:hidden my-10 shadow-2xl w-[300px]'
              src={image}
              alt={image}
              width={2000}
              height={300}
            />
            <p className='font-medium sm:text-lg text-base pt-10 sm:pb-0 pb-5'>{text}</p>
          </div>
        </div>
        {/* image */}
        <Image
          className='rounded-lg hidden sm:flex sm:w-[400px] w-[150px]'
          src={image}
          alt={image}
          width={2000}
          height={300}
        />
      </div>
    </div>
  );
}

export default Info1;
