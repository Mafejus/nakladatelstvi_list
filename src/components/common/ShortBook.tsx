import React from 'react';
import { BookType } from '@/utils/types/book.types';
import Image from 'next/image';
import { LuDot } from 'react-icons/lu';
import LinkButton from './LinkButton';

export default function ShortBook({ book }: { book: BookType }) {
  return (
    <div className='max-w-4xl mx-auto'>
      <div className={`flex flex-wrap gap-16 mx-auto max-w-4xl py-20 justify-between`}>
        {/* left side information */}
        <div className='grid grid-cols-1 max-w-lg pt-10 sm:pt-0 content-between'>
          <div>
            <h4 className='sm:text-5xl text-3xl font-medium text-cyan'>{book.title}</h4>
            <Image
              className='rounded-lg mx-auto sm:hidden my-10 shadow-2xl w-[250px]'
              src={book.image}
              alt={book.image}
              width={250}
              height={300}
            />
            <div
              className={`grid sm:flex ${
                book.custody ? 'grid-cols-5' : 'grid-cols-3'
              } items-center px-3 sm:px-0 justify-center font-normal pt-5`}>
              {book.custody && (
                <>
                  <p>
                    Vazba: <span className='font-semibold'>{book.custody}</span>
                  </p>
                  <LuDot size={35} className='text-cyan mx-auto' />
                </>
              )}
              <p>
                Autor: <span className='font-semibold'>{book.author}</span>
              </p>
              <LuDot size={35} className='text-cyan mx-auto' />
              <p>
                Žánr: <span className='font-semibold'>{book.genre}</span>
              </p>
            </div>
            {book.tags && book.tags.length > 0 && (
              <div className='flex flex-wrap gap-2 pt-5 justify-center sm:justify-start'>
                {book.tags.map((tag) => (
                  <span
                    key={tag}
                    className='bg-cyan-light text-sm rounded-3xl px-3 py-1 font-medium'>
                    {tag}
                  </span>
                ))}
              </div>
            )}
            <p className='font-medium sm:text-lg text-base pt-5 sm:pb-2 pb-5'>{book.description}</p>
          </div>
          <div className=' bg-gray-300 flex justify-between items-center rounded-2xl p-3'>
            <p className='sm:text-base text-sm'>Cena</p>
            <p className='sm:text-2xl text-xl'>{`${book.price}Kč`}</p>
            <LinkButton className='sm:text-base text-sm' href={`knihy/${book.id}`}>
              Zobrazit více
            </LinkButton>
          </div>
        </div>
        {/* image */}
        <Image
          className='rounded-lg hidden sm:flex shadow-2xl sm:w-[300px] w-[150px]'
          src={book.image}
          alt={book.image}
          width={250}
          height={300}
        />
      </div>
      <div className='h-[1px] bg-white w-full'></div>
    </div>
  );
}
