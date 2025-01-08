import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookData } from '@/utils/BookUtils';
import { NewsData } from '@/utils/NewsUtils';
import Layout from '@/components/layouts/layout';
import MotionDiv from '@/components/common/MotionDiv';
import MyCarousel from '@/components/common/MyCarousel';
import LinkButton from '@/components/common/LinkButton';
import HeaderImage from '@/components/common/HeaderImage';

export default function Home(this: any) {
  const responsive = {
    superLargeDesktop: {
      breakpoint: { max: 4000, min: 3000 },
      items: 2,
    },
    desktop: {
      breakpoint: { max: 3000, min: 1024 },
      items: 2,
    },
    tablet: {
      breakpoint: { max: 1024, min: 464 },
      items: 2,
    },
    mobile: {
      breakpoint: { max: 464, min: 0 },
      items: 1,
    },
  };

  return (
    <div>
      <main className='pt-20'>
        <div className='sm:flex hidden'>
          <HeaderImage image={'/Home-list.svg'} header={'Nakladatelsví List'}></HeaderImage>
        </div>
        <div className='sm:hidden flex'>
          <HeaderImage image={'/Home-list2.png'} header={'Nakladatelsví List'}></HeaderImage>
        </div>

        {/* o nakladatelstvi */}
        <section className='bg-cyan h-fit py-20'>
          <Layout>
            <MotionDiv delay={0.2} className='w-fit mx-auto'>
              <h2 className='font-serif font-semibold sm:text-6xl text-4xl'>O nakladatelství</h2>
              <div className='h-[1.5px] mx-auto mb-20 sm:mb-10 bg-white w-full'></div>
            </MotionDiv>

            <div className='flex flex-wrap justify-between sm:pt-20'>
              <MotionDiv delay={0.4}>
                <div className='max-w-lg   pb-10'>
                  <p className='text-base sm:text-xl font-normal'>
                    V dobách mého dětství mi bylo sděleno, že nemohu a nedokážu psát. Psala jsem a
                    vlastně stále píšu, když mě nehlídá počítač – zrcadlově. <br />
                    <br /> Svět příběhů jsem ale navzdory nezvládnutí češtiny milovala, a tak jsem
                    si ho ve své fantazii zavřela do sebe, aby mi úplně nezmizel. <br />
                    <br /> Ale slova a věty se uvnitř mé představivosti neustále draly ven v podobě
                    obrazů, které tvořily příběhy tak silné, že když jsem začala ve své hlavě
                    pomyslně psát, bylo to tak mocné, že to vůbec nešlo zastavit. A já najednou
                    nemohla jinak a opět začala tvořit...
                  </p>
                </div>
                <LinkButton className='sm:text-xl text-base' variant='secondary' href={'/centrum'}>
                  zjistit více
                </LinkButton>
              </MotionDiv>

              <MotionDiv delay={0.6}>
                <Image
                  className='rounded-2xl mt-10 sm:mt-0'
                  width={500}
                  height={300}
                  src={'/listLogoMake.jpg'}
                  alt={'logo nakladatelstvi'}
                />
                <p className='text-center sm:text-base text-sm mx-auto max-w-md pt-5'>
                  "Člověk si díky knihám může ověřit v jakém příběhu se nachází a v jaký příběh
                  věří"
                </p>
              </MotionDiv>
            </div>
          </Layout>
        </section>
      </main>

      {/* knihy */}
      <div className=''>
        <div className='text-cyan bg-white py-20'>
          <div className='w-fit mx-auto'>
            <h2 className='font-serif font-medium text-5xl sm:text-7xl'>Knihy</h2>
            <div className='h-[1.5px] mx-auto mb-20 sm:mb-10 bg-cyan-light w-full'></div>
          </div>

          <MyCarousel responsive={responsive} className='max-w-6xl mx-auto'>
            {BookData.map((book) => (
              <div
                key={book.price}
                className='text-center flex flex-wrap justify-center items-center'>
                <Link href={book.link}>
                  <div className='font-normal'>
                    <Image
                      className='sm:w-[300px] mx-auto w-[200px]'
                      width={300}
                      height={400}
                      src={book.image}
                      alt={book.title}></Image>
                    <h3 className='font-serif pt-2 font-semibold text-xl sm:text-2xl'>
                      {book.title}
                    </h3>
                    <p className='font-semibold text-xl'>{book.price} Kč</p>
                    <p>{book.author}</p>
                    <p>{book.genre}</p>
                  </div>
                </Link>
              </div>
            ))}
          </MyCarousel>
        </div>
      </div>

      {/* novinky */}
      <section className='bg-cyan h-fit py-20 text-white mx-auto'>
        <Layout>
          <div className='w-fit mx-auto'>
            <h2 className='font-serif font-medium text-5xl sm:text-7xl'>Novinky</h2>
            <div className='h-[1.5px] mx-auto mb-10 bg-white w-48 sm:w-64'></div>
          </div>
          <div>
            {NewsData.map((New, i) => (
              <>
                {i <= 2 && (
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

          <div className='flex justify-center pt-10'>
            <LinkButton className='p-20 sm:text-xl text-base' variant='secondary' href={'/novinky'}>
              Zobrazit více
            </LinkButton>
          </div>
        </Layout>
      </section>

      {/* centrum */}
      <section className='h-fit bg-white text-cyan py-20'>
        <Layout>
          <div className='w-fit mx-auto'>
            <h2 className='font-serif font-medium text-5xl sm:text-7xl'>Centrum</h2>
            <div className='h-[1.5px] mx-auto mb-10 bg-cyan-light sm:w-64'></div>
          </div>

          <div className='flex flex-wrap justify-between pt-10 sm:pt-20'>
            <div>
              <h3 className='text-2xl sm:text-4xl font-semibold'>MEZI NEBEM A ZEMÍ</h3>
              <div className='max-w-xl py-10'>
                <p className='font-normal text-base sm:text-xl'>
                  Centrum, na Moskevské 42. Prostor MEZI NEBEM A ZEMÍ tak to nazývali lidé, kteří
                  zde trávili čas. <br />
                  <br /> Když jsme ho koupili, bylo v dezolátním stavu, ale s pomocí rodiny, hlavně
                  mého táty, který měl jasnou vizi, jsme z ruiny vytvořili místo plné života. <br />
                  <br /> Prostor nyní slouží k umění, setkáním a tvořivosti. Uvnitř se maluje, píše,
                  fotí a pořádají se přednášky. Dříve zničené místo se proměnilo v kreativní
                  centrum, kde lidé přicházejí a odcházejí s novou inspirací, jako hvězdy.
                </p>
              </div>
              <LinkButton className='text-base sm:text-xl' href={'/centrum'}>
                zjistit více
              </LinkButton>
            </div>

            <Image
              className='rounded-2xl mt-10 sm:mt-0'
              width={500}
              height={300}
              src={'/centrumHome.jpg'}
              alt={'logo nakladatelstvi'}></Image>
          </div>
        </Layout>
      </section>

      {/* YTB a herohero */}
      <section className='bg-cyan h-fit py-20 text-white mx-auto'>
        <Layout>
          <div className='mx-auto'>
            <h2 className='font-serif text-center font-medium text-3xl sm:text-7xl'>
              HeroHero & YouTube
            </h2>
            <div className='h-[1.5px] mx-auto mb-10 bg-white w-full max-w-2xl'></div>
          </div>

          <div className='max-w-4xl flex justify-center mx-auto py-20 text-2xl font-medium'>
            <div className='space-y-8 text-lg sm:text-2xl'>
              <Link
                href={'https://www.youtube.com/@elvinavypravipohadkupribeh3946'}
                className='flex  items-center gap-10'>
                <Image
                  className='w-[50px] sm:w-[150px]'
                  src={'/YouTubeLogo.svg'}
                  alt={'ytb logo'}
                  height={200}
                  width={150}
                />
                <p>/Helena Dostálová-Elvína vypráví pohádku, příběh</p>
              </Link>
              <Link
                href={'https://herohero.co/hopefulppznjuogwdfnc'}
                className='flex gap-10 items-center'>
                <Image
                  className='w-[50px] sm:w-[150px]'
                  src={'/heroheroLogo.svg'}
                  alt={'herohero logo'}
                  height={200}
                  width={150}
                />
                <p>/Helena Dostálová-Elvína vypráví pohádku, příběh</p>
              </Link>
            </div>
          </div>
        </Layout>
      </section>
    </div>
  );
}
