import React from 'react';
import { BookData } from '@/utils/BookUtils';
import Layout from '@/components/layouts/layout';
import ShortBook from '@/components/common/ShortBook';
import MotionDiv from '@/components/common/MotionDiv';

function knihy() {
  return (
    <div className='pt-32 text-black bg-white-dark'>
      <Layout>
        <main className='max-w-5xl mx-auto'>
          <h1 className='sm:text-6xl text-5xl font-normal text-black'>Knihy</h1>
          <MotionDiv className='max-w-6xl mx-auto'>
            {/* books */}
            {BookData.map((book) => (
              <div>
                <div className='h-1 w-full bg-slate-50'></div>
                <ShortBook key={book.price} book={book} />
              </div>
            ))}
          </MotionDiv>
        </main>
      </Layout>
    </div>
  );
}

export default knihy;
