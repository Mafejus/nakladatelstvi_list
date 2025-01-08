import Layout from '@/components/layouts/layout';
import { NewsData } from '@/utils/NewsUtils';
import React from 'react';
import Image from 'next/image';

function Novinky() {
  return (
    <div className='pt-16'>
      <section className='bg-cyan h-fit py-20 text-white mx-auto'>
        <Layout>
          <div className='w-fit mx-auto'>
            <h2 className='font-serif font-medium text-5xl sm:text-7xl'>Novinky</h2>
            <div className='h-[1.5px] mx-auto mb-10 bg-white w-48 sm:w-64'></div>
          </div>
          <div>
            {NewsData.map((New, i) => (
              <>
                {i <= 10 && (
                  <div className='max-w-4xl mx-auto'>
                    <div
                      className={`flex flex-wrap gap-16 mx-auto max-w-4xl py-20 ${
                        i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'
                      }`}>
                      <Image
                        className='rounded-lg sm:w-[250px] h-full w-[150px]'
                        src={New.image}
                        alt={New.image}
                        width={250}
                        height={300}
                      />
                      <div className='max-w-xl'>
                        <h4 className='sm:text-5xl text-3xl font-semibold'>{New.title}</h4>
                        <p className='font-normal sm:text-xl text-base pt-3'>{New.description}</p>
                        <p className='font-normal sm:text-xl text-base pt-5'>{New.description2}</p>
                      </div>
                    </div>
                    <div className='h-[1px] bg-white w-full'></div>
                  </div>
                )}
              </>
            ))}
          </div>
        </Layout>
      </section>
    </div>
  );
}

export default Novinky;
