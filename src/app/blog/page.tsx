'use client';
import Layout from '@/components/layouts/layout';
import { BlogData } from '@/utils/BlogUtils';
import React, { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';

export default function Blog() {
  const [activeFilter, setActiveFilter] = useState('Vše');
  const categories = ['Vše', 'Úryvek', 'Povídka', 'Ze zákulisí', 'Novinka'];

  const filteredData = activeFilter === 'Vše' 
    ? BlogData 
    : BlogData.filter(post => post.category === activeFilter);

  return (
    <div className='pt-16'>
      <section className='bg-cyan h-fit py-20 text-white mx-auto'>
        <Layout>
          <div className='w-fit mx-auto'>
            <h2 className='font-serif font-medium text-5xl sm:text-7xl'>Blog</h2>
            <div className='h-[1.5px] mx-auto mb-10 bg-white w-48 sm:w-64'></div>
          </div>
          
          {/* Filters */}
          <div className='flex flex-wrap justify-center gap-4 mb-16'>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                className={`px-6 py-2 rounded-full !outline-none transition-all duration-300 font-medium ${
                  activeFilter === cat 
                    ? 'bg-white text-cyan shadow-lg scale-105' 
                    : 'bg-cyan-dark/50 text-white hover:bg-cyan-dark'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Grid */}
          <div className='grid grid-cols-1 md:grid-cols-2 gap-10 max-w-6xl mx-auto'>
            {filteredData.map((post, i) => (
              <div key={i} className='flex flex-col bg-cyan-dark/30 rounded-2xl overflow-hidden hover:bg-cyan-dark/60 transition duration-300 shadow-sm hover:shadow-xl'>
                <div className='relative h-[300px] w-full'>
                  <Image
                    className='object-cover'
                    src={post.image}
                    alt={post.title}
                    fill
                  />
                  <div className='absolute top-4 left-4 bg-white text-cyan-dark px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider shadow-md'>
                    {post.category}
                  </div>
                </div>
                <div className='p-8 flex flex-col flex-grow'>
                  <div className='text-sm text-cyan-light mb-3 font-semibold'>{post.date}</div>
                  <h4 className='font-serif text-3xl font-semibold mb-4 text-white leading-snug'>{post.title}</h4>
                  <p className='text-slate-200 text-base mb-6 flex-grow leading-relaxed'>{post.excerpt}</p>
                </div>
              </div>
            ))}
          </div>
          
          {filteredData.length === 0 && (
            <div className='text-center py-20'>
              <p className='text-xl'>Pro tuto kategorii momentálně nemáme žádné články.</p>
            </div>
          )}

        </Layout>
      </section>
    </div>
  );
}
