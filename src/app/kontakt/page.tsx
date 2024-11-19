import MotionDiv from '@/components/common/MotionDiv';
import Layout from '@/components/layouts/layout';
import Link from 'next/link';
import React from 'react';
import Image from 'next/image';
import Form from '@/components/common/Form';

function Kontakt() {
  return (
    <div className='bg-white-dark text-black pb-20'>
      <div
        className='bg-cover bg-center h-[300px] sm:h-[450px]  w-full xl:w-full md:w-full '
        style={{ backgroundImage: `url("/kontakt.jpg")` }}>
        <Layout>
          <div>
            <MotionDiv className='pt-40 sm:pt-60 flex items-center justify-center  md:pt-56'>
              <div>
                <div className='flex text-center items-center justify-center text-slate-50 h-full'>
                  <h1 className=' text-6xl sm:text-7xl text-white font-serif font-semibold tracking-widest md:text-8xl '>
                    Kontakt
                  </h1>
                </div>
              </div>
            </MotionDiv>
          </div>
        </Layout>
      </div>

      <Layout>
        <main className='flex justify-center flex-wrap max-w-5xl mx-auto sm:justify-between'>
          {/* kontakt section */}
          <div className='p-5 text-lg font-normal w-full max-w-96 text-black bg-slate-50'>
            <p className='pt-10 text-xl'>
              V případě jákékoliv otázky nebo potřeby, nás neváhejte kontaktovat.
            </p>
            <p className='pt-20 text-cyan font-semibold'>E-mail:</p>
            <p className='pt-2 text-base'>dostalova72@seznam.cz</p>
            <p className='pt-10 text-cyan font-semibold'>Telefon:</p>
            <p className='pt-2 text-base'>+420 777 666 091</p>
            <p className='pt-10 text-cyan font-semibold'>Adresa centra:</p>
            <p className='pt-2 text-base'>Moskevská 42, Praha 10, Vršovické náměstí</p>
            <div className='flex gap-2 pt-10'>
              <Link
                href={'https://www.youtube.com/@elvinavypravipohadkupribeh3946'}
                className='flex  items-center gap-10'>
                <Image
                  className='w-[35px]'
                  src={'/YouTubeLogo.svg'}
                  alt={'ytb logo'}
                  height={200}
                  width={150}
                />
              </Link>
              <Link
                href={'https://herohero.co/hopefulppznjuogwdfnc'}
                className='flex gap-10 items-center'>
                <Image
                  className='w-[35px]'
                  src={'/heroheroLogo.svg'}
                  alt={'herohero logo'}
                  height={200}
                  width={150}
                />
              </Link>
            </div>
          </div>

          {/* form */}
          <div>
            <Form></Form>
          </div>
        </main>
      </Layout>
      <div className='max-w-5xl mx-5 sm:mx-auto'>
        <iframe
          src='https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2560.9298726647453!2d14.452539977838143!3d50.068874962054785!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x470b937ee1971755%3A0x1502a834a0862828!2sMoskevsk%C3%A1%20448%2F42%2C%20101%2000%20Praha%2010-Vr%C5%A1ovice!5e0!3m2!1scs!2scz!4v1730461080476!5m2!1scs!2scz'
          width='1024'
          className='rounded-xl mt-10 w-full'
          height='450'
          loading='lazy'></iframe>
      </div>
      <p className='text-center pt-10 text-sm'>Ilustrátorka loga Jana Fuková</p>
    </div>
  );
}

export default Kontakt;
