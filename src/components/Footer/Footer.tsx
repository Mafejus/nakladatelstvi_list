import React from 'react';
import Link from 'next/link';

function Footer() {
  return (
    <footer className='bg-white rounded-lg shadow p-5 dark:bg-gray-800'>
      <div className='w-full mx-auto max-w-screen-xl p-4 md:flex md:items-center md:justify-between'>
        <span className='text-sm text-gray-500 sm:text-center '>
          © 2024{' '}
          <Link href='/' className='hover:underline'>
            Nakladatelství List
          </Link>
          . Všechna práva vyhrazena.
        </span>
        <ul className='flex flex-wrap items-center mt-3 text-sm font-medium text-gray-600 sm:mt-0'>
          <li>
            <Link href='/o-nas' className='hover:underline me-4 md:me-6'>
              O nás
            </Link>
          </li>
          <li>
            <Link href='/knihy' className='hover:underline me-4 md:me-6'>
              Knihy
            </Link>
          </li>
          <li>
            <Link href='/Novinky' className='hover:underline me-4 md:me-6'>
              Novinky
            </Link>
          </li>
          <li>
            <Link href='/kontakt' className='hover:underline'>
              Kontakt
            </Link>
          </li>
        </ul>
      </div>
      <hr className=' w-80 my-2 border-gray-400 mx-auto  ' />
      <span className='block text-sm text-gray-500 text-center '>
        Vyrobeno společností{' '}
        <Link
          target='_blank'
          rel='noopener noreferrer'
          href='https://nextsocials.cz/'
          className='hover:underline'>
          Next Socials.cz
        </Link>
      </span>
    </footer>
  );
}

export default Footer;
