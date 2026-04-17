'use client';
import Link from 'next/link';
import React, { useState } from 'react';
import { FaFacebook } from 'react-icons/fa';
import { FaInstagram } from 'react-icons/fa';
import { FiMenu } from 'react-icons/fi';
import { IoCloseOutline } from 'react-icons/io5';
import clsx from 'clsx';
import Image from 'next/image';
import { usePathname } from 'next/navigation';

export default function NavigationBar() {
  const path = usePathname();

  const [isSideMenuOpen, setMenu] = useState(false);

  const navlinks = [
    {
      labe: 'Domů',
      link: '/',
    },
    {
      labe: 'Knihy',
      link: '/knihy',
    },
    {
      labe: 'Centrum',
      link: '/centrum',
    },
    {
      labe: 'Blog',
      link: '/blog',
    },
    {
      labe: 'Helena',
      link: '/helena',
    },
    {
      labe: 'Kontakt',
      link: '/kontakt',
    },
  ];

  return (
    <nav className='fixed w-full shadow-lg bg-white !z-50'>
      <div className='sm:flex items-center px-5 justify-between sm:px-28 '>
        <div className='lg:flex justify-start lg:justify-center items-center'>
          <section className='lg:flex justify-start lg:justify-center items-center md:justify-center gap-4'>
            {/* menu */}
            <div className='items-center justify-start pr-0 min-[345px]:pr-5 min-[360px]:pr-9 min-[400px]:pr-16 min-[457px]:pr-32 min-[540px]:pr-48 sm:pr-0 flex'>
              <FiMenu
                onClick={() => setMenu(true)}
                className='text-3xl cursor-pointer lg:hidden text-black'
              />
              {/* logo */}
              <Link href={'/'} className='flex lg:hidden '>
                <Image
                  src={'/logo.svg'}
                  alt={'dom chec logo'}
                  width={200}
                  height={150}
                  className='py-2 mix-blend-multiply'
                />
              </Link>
              {/* <h1 className='text-cyan pl-2 text-2xl'>Nakladatelství List</h1> */}
            </div>

            <Link href={'/'} className='md:text-4xl pr-16 text-red lg:block hidden font-mainFont'>
              <Image
                src={'/logo.svg'}
                alt={'dom chec logo'}
                width={230}
                height={250}
                className='py-2 mix-blend-multiply '
              />
            </Link>
          </section>
        </div>

        <div className='flex'>
          {navlinks.map((d, i) => (
            <div className='flex' key={i}>
              <Link
                className={
                  path === d.link
                    ? 'text-cyan hidden lg:block text-base'
                    : 'hidden lg:block  text-gray-600 text-base hover:text-black '
                }
                href={d.link}>
                {d.labe}
              </Link>
              <p className='text-center hidden lg:block sm:px-2 xl:px-5'> </p>
            </div>
          ))}

          {/* last section */}
          <div className='hidden lg:block'>
            <section className='flex items-center  gap-4'>
              {/* cart icon */}
              <Link
                target='_blank'
                rel='noopener noreferrer'
                href={'https://www.facebook.com/profile.php?id=61566394591206'}>
                <FaFacebook className='text-2xl cursor-pointer' />
              </Link>
              <Link
                target='_blank'
                rel='noopener noreferrer'
                href={'https://www.instagram.com/next.socials/'}>
                <FaInstagram className='text-2xl cursor-pointer' />
              </Link>
              {/* language
            <section className="flex items-center gap-2">
              <Image
                src="/images/flags/usa.svg"
                alt="usa"
                width={20}
                height={20}
              />
              <Image
                src="/images/flags/germany.svg"
                alt="germany"
                width={20}
                height={20}
              />
            </section> */}
            </section>
          </div>
        </div>
        {/* sidebar mobile menu */}
        <div
          className={clsx(
            ' fixed h-full w-screen lg:hidden bg-black/50  backdrop-blur-sm top-0 right-0  -translate-x-full  transition-all ',
            isSideMenuOpen && 'translate-x-0'
          )}>
          <section className='text-black bg-white items-start flex-col absolute left-0 top-0 h-screen p-8 gap-8 z-50 w-56 flex  '>
            <IoCloseOutline
              onClick={() => setMenu(false)}
              className='mt-0 mb-8 text-3xl cursor-pointer'
            />

            {navlinks.map((d, i) => (
              <Link
                key={i}
                className={path === d.link ? 'text-cyan' : 'text-slate-950 font-textFontBook'}
                onClick={() => setMenu(false)}
                href={d.link}>
                {d.labe}
              </Link>
            ))}

            <section className='flex items-center gap-4'>
              {/* cart icon */}
              <Link
                target='_blank'
                rel='noopener noreferrer'
                href={'https://www.facebook.com/profile.php?id=61566394591206'}>
                <FaFacebook className='text-2xl cursor-pointer' />
              </Link>
              <Link
                target='_blank'
                rel='noopener noreferrer'
                href={'https://www.instagram.com/next.socials/'}>
                <FaInstagram className='text-2xl cursor-pointer' />
              </Link>
              {/* language
              <section className="flex items-center gap-2">
                <Image
                  src="/images/flags/usa.svg"
                  alt="usa"
                  width={20}
                  height={20}ya
                />
                <Image
                  src="/images/flags/germany.svg"
                  alt="germany"
                  width={20}
                  height={20}
                />
              </section> */}
            </section>
          </section>
        </div>
      </div>
    </nav>
  );
}
