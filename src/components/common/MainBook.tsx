import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import MotionDiv from './MotionDiv';
import LinkButton from './LinkButton';
import { LuDot } from 'react-icons/lu';
import { TfiEmail } from 'react-icons/tfi';
import { FaArrowDown } from 'react-icons/fa';
import { BookType } from '@/utils/types/book.types';
import { MdOutlineShoppingCart } from 'react-icons/md';
import { IoInformationCircleOutline } from 'react-icons/io5';

export default function MainBook({ book }: { book: BookType }) {
  // show email and shop info
  const [showEmailInfo, setShowEmailInfo] = useState(false);
  const [showShopInfo, setShowShopInfo] = useState(false);

  // hide info after 3 seconds
  useEffect(() => {
    let timeout: NodeJS.Timeout;
    if (showEmailInfo || showShopInfo) {
      timeout = setTimeout(() => {
        setShowEmailInfo(false);
        setShowShopInfo(false);
      }, 5000); // 5 seconds
    }
    return () => clearTimeout(timeout); // Clear timeout if component unmounts or state changes
  }, [showEmailInfo, showShopInfo]);

  const toggleEmailInfo = () => {
    setShowEmailInfo(!showEmailInfo);
    setShowShopInfo(false); // Ensure shop info is hidden
  };

  const toggleShopInfo = () => {
    setShowShopInfo(!showShopInfo);
    setShowEmailInfo(false); // Ensure email info is hidden
  };

  return (
    <div className='flex flex-wrap justify-between max-w- mx-auto bg-white-dark'>
      {/* left infomation section */}
      <MotionDiv className='grid grid-cols-1 content-between'>
        <section className='grid grid-cols-1 max-w-xl content-between'>
          <div>
            <h4 className='sm:text-5xl text-4xl font-medium text-cyan'>{book.title}</h4>
            <MotionDiv className='flex items-end' delay={0.2}>
              <Image
                className='rounded-lg my-5 mx-auto sm:hidden shadow-2xl w-[250px]'
                src={book.image}
                alt={book.image}
                width={250}
                height={300}
              />
            </MotionDiv>
            <div className='grid sm:flex grid-cols-1 sm:text-base text-sm items-center font-normal pt-5'>
              {book.custody && (
                <>
                  <div className='flex items-center'>
                    <LuDot size={35} className='text-cyan sm:hidden' />
                    <p>
                      Vazba: <span className='font-semibold'>{book.custody}</span>
                    </p>
                  </div>

                  <LuDot size={35} className='text-cyan sm:flex hidden' />
                </>
              )}

              <div className='flex items-center'>
                <LuDot size={35} className='text-cyan sm:hidden' />

                <p>
                  Žánr: <span className='font-semibold'>{book.genre}</span>
                </p>
              </div>
            </div>
            <div className='grid sm:flex grid-cols-1 sm:text-base text-sm items-center font-normal'>
              <div className='flex items-center'>
                <LuDot size={35} className='text-cyan sm:hidden' />
                <p>
                  Autor: <span className='font-semibold'>{book.author}</span>
                </p>
              </div>

              {book.illustrator && (
                <>
                  <LuDot size={35} className='text-cyan sm:flex hidden' />

                  <div className='flex items-center'>
                    <LuDot size={35} className='text-cyan sm:hidden' />
                    <p>
                      Ilustrátorka: <span className='font-semibold'>{book.illustrator}</span>
                    </p>
                  </div>
                </>
              )}
            </div>
            {book.tags && book.tags.length > 0 && (
              <div className='flex flex-wrap gap-2 pt-4'>
                {book.tags.map((tag) => (
                  <span
                    key={tag}
                    className='bg-cyan-light text-sm rounded-3xl px-3 py-1 font-medium'>
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <p className='font-medium sm:text-lg text-sm pt-5'>{book.description}</p>
            <Link className='flex items-start pt-5' href={'#more-info'}>
              <p className='font-semibold text-base pr-2 text-cyan hover:text-lg duration-300 '>
                Číst dále
              </p>
              <FaArrowDown size={19} className='text-cyan' />
            </Link>
          </div>
        </section>

        {/* buy section */}
        <section className='bg-slate-50 mt-5 max-w-xl rounded-xl p-4'>
          <div className='bg-gray-300 flex justify-between items-center rounded-2xl p-3'>
            <p className='sm:text-lg text-base'>Cena</p>
            <p className='sm:text-2xl text-xl'>{`${book.price} Kč`}</p>
            <LinkButton
              href={book.buyLink ?? 'mailto:dostalova72@seznam.cz'}
              target={book.buyLink ? '_blank' : undefined}
              className='text-sm sm:text-base'>
              {book.buyLink ? 'Zakoupit' : 'Objednat'}
            </LinkButton>
          </div>

          <div className='border mt-4 rounded-xl p-4 text-base font-medium border-black'>
            {/* Email Order */}
            <div className='flex justify-between items-center'>
              <div className='flex items-center'>
                <p className='sm:text-xl text-base font-semibold pr-2'>Objednat přes e-mail</p>
                <TfiEmail className='text-cyan-500' size={20} />
              </div>
              <IoInformationCircleOutline
                size={25}
                className='text-cyan-500 cursor-pointer'
                onClick={toggleEmailInfo}
              />
            </div>
            <Link href={'mailto:dostalova72@seznam.cz'}>
              <p className='text-gray-500 text-sm sm:text-base hover:underline'>
                dostalova72@seznam.cz
              </p>
            </Link>{' '}
            {showEmailInfo && (
              <MotionDiv>
                <p className='sm:text-sm text-xs text-gray-600 mt-2'>
                  Knihu si můžete objednat přímo u spisovatelky. A ta vám knihu například podepíše
                  nebo k ní přidá malý dárek.
                </p>
              </MotionDiv>
            )}
            {book.buyLink && (
              <>
              {/* E-shop Order */}
              <div className='flex justify-between items-center mt-4'>
                <div className='flex items-center'>
                  <p className='sm:text-xl text-base font-semibold pr-2'>Objednat přes e-shop</p>
                  <MdOutlineShoppingCart className='text-cyan-500' size={20} />
                </div>
                <IoInformationCircleOutline
                  size={25}
                  className='text-cyan-500 cursor-pointer'
                  onClick={toggleShopInfo}
                />
              </div>
              <Link href={book.buyLink} target='_blank' rel='noopener'>
                <p className='text-gray-500 text-sm sm:text-base hover:underline'>
                  www.knihydobrovsky.cz
                </p>
              </Link>
              {showShopInfo && (
                <MotionDiv>
                  <p className='sm:text-sm text-xs text-gray-600 mt-2'>
                    Knihu si můžete objednat v knihkupectví online nebo si ji koupit v kamenné
                    prodejně.
                  </p>
                </MotionDiv>
              )}
              </>
            )}
          </div>
        </section>
      </MotionDiv>

      {/* image */}
      <MotionDiv className='flex items-end' delay={0.2}>
        <Image
          className='rounded-lg sm:flex hidden shadow-2xl sm:w-[450px] w-[150px]'
          src={book.image}
          alt={book.image}
          width={250}
          height={300}
        />
      </MotionDiv>
    </div>
  );
}
