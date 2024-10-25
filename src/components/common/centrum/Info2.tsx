import React from 'react';
import Image from 'next/image';

interface info {
  title: string;
  image: string;
  text: string;
}

function Info1({ title, image, text }: info) {
  return (
    <div className='max-w-xl text-black mx-auto'>
      <div className={` gap-16 mx-auto max-w-5xl my-20 rounded-lg justify-between bg-white`}>
        {/* image */}
        <Image
          className='rounded-lg sm:flex hidden sm:w-full w-[150px]'
          src={image}
          alt={image}
          width={5000}
          height={3000}
        />
        {/* left side information */}
        <div className='bg-white p-5 max-w-xl grid grid-cols-1 pt-10 rounded-lg sm:pt-5 content-between'>
          <div>
            <h4 className='sm:text-5xl text-3xl font-medium text-cyan'>{title}</h4>
            <Image
              className='rounded-lg flex sm:hidden my-5 w-full '
              src={image}
              alt={image}
              width={5000}
              height={3000}
            />
            <p className='font-medium sm:text-lg text-base pt-5 sm:pb-0 pb-5'>{text}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Info1;
