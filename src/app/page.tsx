import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { BookData } from '@/utils/BookUtils';
import { BlogData } from '@/utils/BlogUtils';
import Layout from '@/components/layouts/layout';
import MotionDiv from '@/components/common/MotionDiv';
import MyCarousel from '@/components/common/MyCarousel';
import LinkButton from '@/components/common/LinkButton';
import HeaderImage from '@/components/common/HeaderImage';
import Hero from '@/components/home/HeroVariants';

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
        <Hero />

        {/* knihy */}
        <div className=''>
          <div className='text-white bg-cyan pt-10 pb-20'>
            <div className='w-fit mx-auto'>
              <h2 className='font-serif font-medium text-5xl sm:text-7xl'>Moje knihy</h2>
              <div className='h-[1.5px] mx-auto mb-20 sm:mb-10 bg-white w-full'></div>
            </div>

            <MyCarousel responsive={responsive} className='max-w-6xl mx-auto'>
              {BookData.map((book) => (
                <div
                  key={book.price}
                  className='text-center flex flex-wrap justify-center items-center'>
                  <Link href={book.link}>
                    <div className='font-normal'>
                      <Image
                        className='sm:w-[300px] mx-auto w-[200px] transition-transform duration-300 hover:scale-105'
                        width={300}
                        height={400}
                        src={book.image}
                        alt={book.title}></Image>
                      <h3 className='font-serif pt-4 font-semibold text-xl sm:text-2xl'>
                        {book.title}
                      </h3>
                      <p className='font-semibold text-xl text-white/90 mt-1'>{book.price} Kč</p>
                    </div>
                  </Link>
                </div>
              ))}
            </MyCarousel>
          </div>
        </div>

        {/* o nakladatelstvi */}
        <section className='bg-white text-cyan-dark h-fit py-20'>
          <Layout>
            <MotionDiv delay={0.2} className='w-fit mx-auto'>
              <h2 className='font-serif font-semibold sm:text-6xl text-4xl text-cyan'>O nakladatelství</h2>
              <div className='h-[1.5px] mx-auto mb-20 sm:mb-10 bg-cyan-light w-full'></div>
            </MotionDiv>

            <div className='flex flex-wrap justify-between sm:pt-20'>
              <MotionDiv delay={0.4}>
                <div className='max-w-lg   pb-10'>
                  <p className='text-base sm:text-xl font-normal leading-relaxed text-slate-800'>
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
                <LinkButton className='sm:text-xl text-base' variant='primary' href={'/centrum'}>
                  zjistit více
                </LinkButton>
              </MotionDiv>

              <MotionDiv delay={0.6}>
                <Image
                  className='rounded-2xl mt-10 sm:mt-0 shadow-lg'
                  width={500}
                  height={300}
                  src={'/listLogoMake.jpg'}
                  alt={'logo nakladatelstvi'}
                />
                <p className='text-center sm:text-base text-sm mx-auto max-w-md pt-5 text-slate-600'>
                  "Člověk si díky knihám může ověřit v jakém příběhu se nachází a v jaký příběh
                  věří"
                </p>
              </MotionDiv>
            </div>
          </Layout>
        </section>

        {/* O Helene */}
        <section className='bg-cyan text-white h-fit py-24'>
          <Layout>
            <div className='flex flex-col lg:flex-row gap-16 lg:gap-24 items-center justify-between max-w-6xl mx-auto'>
              
              <MotionDiv delay={0.3} className='w-full lg:w-1/2'>
                <div className='w-fit mb-8'>
                  <h2 className='font-serif font-semibold sm:text-6xl text-4xl'>Helena</h2>
                  <div className='h-[2px] mt-4 bg-white w-1/2'></div>
                </div>
                <div className='pb-10'>
                  <p className='text-base sm:text-xl font-normal leading-relaxed text-white/95'>
                    Psaní a tvorba knih jsou mým celoživotním posláním. Nakladatelství List vzniklo z potřeby sdílet s vámi magické a inspirativní příběhy, které prosvětlí vaše dny.
                    Podívejte se blíže na mou cestu a zjistěte, jak vzniká každý tištěný list.
                  </p>
                </div>
                <LinkButton className='sm:text-xl text-base' variant='secondary' href={'/helena'}>
                  Zjistit více o mně
                </LinkButton>
              </MotionDiv>

              <MotionDiv delay={0.5} className='w-full lg:w-1/2 flex justify-center lg:justify-end'>
                <div className='relative w-[260px] h-[330px] sm:w-[320px] sm:h-[400px] bg-white p-4 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500'>
                  <div className='relative w-full h-full border border-gray-200'>
                    <Image
                      src={'/helena.jpg'}
                      alt={'Portrét Heleny'}
                      fill
                      className='object-cover'
                    />
                  </div>
                </div>
              </MotionDiv>

            </div>
          </Layout>
        </section>
      </main>

      {/* blog */}
      <section className='bg-white h-fit py-20 text-cyan-dark mx-auto'>
        <Layout>
          <div className='w-fit mx-auto'>
            <h2 className='font-serif font-medium text-5xl sm:text-7xl text-cyan'>Blog</h2>
            <div className='h-[1.5px] mx-auto mb-16 bg-cyan-light w-32 sm:w-48'></div>
          </div>
          
          <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto'>
            {BlogData.slice(0, 3).map((post, i) => (
              <div key={i} className='flex flex-col bg-cyan/5 rounded-xl overflow-hidden hover:bg-cyan/10 transition-colors duration-300 shadow-sm'>
                <div className='relative h-[250px] w-full'>
                  <Image
                    className='object-cover'
                    src={post.image}
                    alt={post.title}
                    fill
                  />
                  <div className='absolute top-4 left-4 bg-cyan text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider'>
                    {post.category}
                  </div>
                </div>
                <div className='p-6 flex flex-col flex-grow'>
                  <div className='text-sm text-cyan mb-2'>{post.date}</div>
                  <h4 className='font-serif text-2xl font-semibold mb-4 leading-tight'>{post.title}</h4>
                  <p className='text-slate-600 text-sm mb-6 flex-grow line-clamp-3'>{post.excerpt}</p>
                </div>
              </div>
            ))}
          </div>

          <div className='flex justify-center pt-16'>
            <LinkButton className='sm:text-xl text-base' variant='primary' href={'/blog'}>
              Zobrazit více
            </LinkButton>
          </div>
        </Layout>
      </section>

      {/* centrum */}
      <section className='h-fit bg-cyan text-white py-20'>
        <Layout>
          <div className='w-fit mx-auto'>
            <h2 className='font-serif font-medium text-5xl sm:text-7xl'>Centrum</h2>
            <div className='h-[1.5px] mx-auto mb-10 bg-white sm:w-64'></div>
          </div>

          <div className='flex flex-wrap justify-between pt-10 sm:pt-20'>
            <div>
              <h3 className='text-2xl sm:text-4xl font-semibold'>MEZI NEBEM A ZEMÍ</h3>
              <div className='max-w-xl py-10'>
                <p className='font-normal text-base sm:text-xl text-white/95'>
                  Centrum, na Moskevské 42. Prostor MEZI NEBEM A ZEMÍ tak to nazývali lidé, kteří
                  zde trávili čas. <br />
                  <br /> Když jsme ho koupili, bylo v dezolátním stavu, ale s pomocí rodiny, hlavně
                  mého táty, který měl jasnou vizi, jsme z ruiny vytvořili místo plné života. <br />
                  <br /> Prostor nyní slouží k umění, setkáním a tvořivosti. Uvnitř se maluje, píše,
                  fotí a pořádají se přednášky. Dříve zničené místo se proměnilo v kreativní
                  centrum, kde lidé přicházejí a odcházejí s novou inspirací, jako hvězdy.
                </p>
              </div>
              <LinkButton className='text-base sm:text-xl' variant='secondary' href={'/centrum'}>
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
      <section className='bg-white h-fit py-20 text-cyan-dark mx-auto'>
        <Layout>
          <div className='mx-auto'>
            <h2 className='font-serif text-cyan text-center font-medium text-3xl sm:text-7xl'>
              HeroHero & YouTube
            </h2>
            <div className='h-[1.5px] mx-auto mb-10 bg-cyan-light w-full max-w-2xl'></div>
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
