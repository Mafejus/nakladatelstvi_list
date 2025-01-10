'use client';
import { useParams, useRouter } from 'next/navigation';
import { BookData } from '@/utils/BookUtils';
import Layout from '@/components/layouts/layout';
import React, { useEffect, useState } from 'react';
import { BookType } from '@/utils/types/book.types';
import MainBook from '@/components/common/MainBook';
import { LuDot } from 'react-icons/lu';
import { FaArrowLeft } from 'react-icons/fa';
import MotionDiv from '@/components/common/MotionDiv';
import Video from 'next-video';
import myVideo from '../../../../videos/madlenVid.mp4';

function BookPage() {
  // get book id
  const [Book, setBook] = useState<BookType | undefined>(undefined);
  const { id } = useParams();

  // back to books
  const router = useRouter();
  const handleBack = () => {
    router.push('/knihy');
  };

  // active section
  const [activeSection, setActiveSection] = useState<'description' | 'excerpt' | 'author'>(
    'description'
  );

  // set book
  useEffect(() => {
    const bookFind = BookData.find((x) => x.id === id);
    setBook(bookFind);
  }, [id]);

  // not found
  if (!Book) {
    return (
      <MotionDiv>
        <div className='h-screen flex flex-col text-xl space-y-10 bg-white-dark text-black justify-center items-center'>
          <div>Bohužel tuto knihu jsme nenašli</div>
          <div className='bg-cyan rounded-xl'>
            <button onClick={handleBack} className='py-1  px-3'>
              Zpět
            </button>
          </div>
        </div>
      </MotionDiv>
    );
  } else {
    return (
      <div className='pt-40 pb-20 bg-white-dark text-black'>
        <Layout>
          {/* back arrow */}
          <MotionDiv className=''>
            <FaArrowLeft
              onClick={handleBack}
              size={28}
              className='rounded-lg cursor-pointer border-cyan mb-10 border-2 p-1'
            />
          </MotionDiv>
          {/* main book info */}
          <main>
            <MainBook book={Book} />
          </main>

          <MotionDiv className='h-1 w-full rounded-xl mt-20 mb-5 bg-slate-50'></MotionDiv>

          {/* more info of book */}
          <section id='more-info' className='text-black'>
            <h2 className='sm:text-4xl text-3xl font-medium text-cyan'>Více o knize</h2>

            <div className='flex space-x-2 text-sm items-center mt-7'>
              <button
                className={`px-4 py-2 rounded-3xl hover:px-5 hover:py-3 duration-300 ${
                  activeSection === 'description' ? 'bg-cyan' : 'bg-cyan-light'
                }`}
                onClick={() => setActiveSection('description')}>
                Popis
              </button>
              <LuDot size={35} className='text-white' />
              <button
                className={`px-4 py-2 rounded-3xl hover:px-5 hover:py-3 duration-300 ${
                  activeSection === 'excerpt' ? 'bg-cyan' : 'bg-cyan-light'
                }`}
                onClick={() => setActiveSection('excerpt')}>
                Úryvek
              </button>
              <LuDot size={35} className='text-white' />
              <button
                className={`px-4 py-2 sm:w-fit w-full rounded-3xl hover:px-5 hover:py-3 duration-300 ${
                  activeSection === 'author' ? 'bg-cyan' : 'bg-cyan-light'
                }`}
                onClick={() => setActiveSection('author')}>
                O Autorovi
              </button>
            </div>

            <div className='mt-6 max-w-7xl font-medium text-lg'>
              {activeSection === 'description' && (
                <MotionDiv initialX={-100} initialY={0} duration={0.5}>
                  <h3 className='sm:text-3xl text-2xl font-bold pb-5'>Popis knihy</h3>
                  <p className='sm:text-base max-w-3xl text-sm'>
                    {Book.longDescription.split('\n').map((line, index) => (
                      <React.Fragment key={index}>
                        {line}
                        <br />
                        <br />
                      </React.Fragment>
                    ))}
                  </p>
                </MotionDiv>
              )}
              {activeSection === 'excerpt' && (
                <MotionDiv
                  className='flex flex-wrap gap-x-16 justify-center sm:justify-between'
                  initialX={-100}
                  initialY={0}
                  duration={0.5}>
                  <div>
                    <h3 className='sm:text-3xl text-2xl font-bold pb-5'>Úryvek</h3>
                    <p className='sm:text-base max-w-lg text-sm'>
                      {Book.excerpt.split('\n').map((line, index) => (
                        <React.Fragment key={index}>
                          {line}
                          <br />
                          <br />
                        </React.Fragment>
                      ))}
                    </p>
                  </div>
                  <div>
                    <h4 className='text-center pb-5 text-lg sm:text-xl'>Video úryvek</h4>
                    <video
                      height={200}
                      width={600}
                      className='sm:w-[600px] w-[350px] max-h-96 max-w-2xl'
                      src={Book.video}
                      controls
                    />
                  </div>
                </MotionDiv>
              )}
              {activeSection === 'author' && (
                <MotionDiv initialX={-100} initialY={0} duration={0.5}>
                  <h3 className='sm:text-3xl text-2xl font-bold pb-5'>O Autorovi</h3>
                  <h4 className='sm:text-xl text-lg font-semibold pb-2'>{Book.author}</h4>
                  <p className='sm:text-base max-w-3xl text-sm'>
                    {Book.authorDescription.split('\n').map((line, index) => (
                      <React.Fragment key={index}>
                        {line}
                        <br />
                        <br />
                      </React.Fragment>
                    ))}
                  </p>
                </MotionDiv>
              )}
            </div>
          </section>

          <div className='h-1 w-full bg-slate-50 rounded-xl my-10'></div>
        </Layout>
      </div>
    );
  }
}

export default BookPage;
