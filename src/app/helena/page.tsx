import Layout from '@/components/layouts/layout';
import React from 'react';
import Image from 'next/image';
import MotionDiv from '@/components/common/MotionDiv';

function HelenaPage() {
  return (
    <div className='pt-16'>
      
      {/* Hero sekce - hlavička stránky */}
      <section className='bg-cyan text-white py-20 min-h-[300px] flex items-center'>
        <Layout>
          <div className='w-full text-center'>
            <MotionDiv delay={0.2}>
              <h1 className='font-serif font-bold text-6xl sm:text-8xl tracking-wider'>Helena</h1>
              <div className='h-[2px] mx-auto mt-6 bg-white w-24 sm:w-32'></div>
            </MotionDiv>
          </div>
        </Layout>
      </section>

      {/* Hlavní obsah o autorce */}
      <section className='bg-white text-cyan-dark py-24'>
        <Layout>
          <div className='flex flex-col lg:flex-row gap-16 items-center lg:items-start max-w-6xl mx-auto'>
            
            {/* Levý sloupec s fotografií */}
            <MotionDiv delay={0.3} className='w-full lg:w-1/3 flex justify-center'>
              <div className='relative w-[280px] h-[350px] sm:w-[320px] sm:h-[400px] bg-white p-4 shadow-2xl -rotate-2 hover:-rotate-0 transition-transform duration-500'>
                <div className='relative w-full h-full border border-gray-200'>
                  <Image 
                    src='/helena.jpg' 
                    alt='Portrét Heleny' 
                    fill 
                    className='object-cover'
                  />
                </div>
              </div>
            </MotionDiv>

            {/* Pravý sloupec s textem */}
            <MotionDiv delay={0.5} className='w-full lg:w-2/3'>
              <h2 className='font-serif font-semibold text-4xl sm:text-5xl mb-6 text-cyan'>
                Příběh autorky a nakladatelky
              </h2>
              
              <div className='space-y-6 text-lg text-slate-800 leading-relaxed'>
                <p>
                  Vítejte v mém světě, ve světě příběhů, fantazie a lásky ke slovu. Nakladatelství List vzniklo z hluboké vnitřní potřeby přivádět na svět knihy, které potěší duši, inspirují mysl a zavedou čtenáře na místa, o kterých doposud jen snili. Jsem Helena a psaní pro mě nikdy nebylo jen povoláním – je to má životní cesta.
                </p>
                
                <p>
                  Každá kniha, kterou připravujeme, prochází mouma rukama. V každém z našich titulů hledám kousek magie. A ačkoliv bojuji – s gramatikou, technickými zádrhely a běžnými obtížemi – to nadšení z oživení postav mi dodává neuvěřitelnou sílu a chuť do tvorby. Vím totiž, že v psaní nejde primárně o bezchybný pravopis, ale o sílu emocí a krásu příběhu samotného.
                </p>
                
                <p>
                  Největší poctou pro mě je, když se mé myšlenky protnou s těmi vašimi. Když v mých řádcích naleznete inspiraci, když z knih Nakladatelství List ucítíte teplo osobního přístupu. Tvořím pro vás, pro ty z vás, kteří věříte, že knihy mohou léčit a rozjasňovat všední dny.
                </p>
                
                <p className='font-serif text-xl italic text-cyan-dark pt-8 border-t border-gray-200 mt-8'>
                  "Díky knihám si často uvědomíme, v jakém příběhu se zrovna nacházíme – a v jaký příběh bychom chtěli uvěřit."
                </p>
              </div>
            </MotionDiv>
            
          </div>
        </Layout>
      </section>

    </div>
  );
}

export default HelenaPage;
