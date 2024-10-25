import Layout from '@/components/layouts/layout';
import React from 'react';
import Image from 'next/image';
import Info1 from '@/components/common/centrum/Info1';
import Info2 from '@/components/common/centrum/Info2';
import Info3 from '@/components/common/centrum/Info3';

const info = [
  { title: 'Centrum', image: '/images/centrum.jpg', text: 'Centrum' },
  { title: 'Centrum', image: '/images/centrum.jpg', text: 'Centrum' },
];

export default function Centrum() {
  return (
    <div className='bg-white-dark pt-24'>
      <Layout>
        <main>
          <h1 className='sm:text-6xl text-5xl text-center font-normal pt-10 text-black'>Centrum</h1>
          <div className='h-1 w-full mt-5 bg-slate-50'></div>
          {/* first section */}
          <Info1
            title='Úvodní popis místa a atmosféry'
            image='/centrum1.jpg'
            text='Centrum, na Moskevské 42.  Prostor MEZI NEBEM A ZEMÍ tak to nazývali lidé, kteří zde trávili čas. Rozhodla jsem se ho opět otevřít a ráda se připojím k třeba k filozofickým debatám, které se zde děli u zákusků a kávy celé hodiny. Název je poetický, ale i minulost tohoto místa byla v tom to duchu. V dvacátých letech minulého století se zde opravovali housle. '></Info1>
        </main>
        {/*  */}
        <div className='h-1 w-full bg-slate-50'></div>

        {/* second section */}
        <section className='flex flex-wrap'>
          <Info2
            title='Historie prostoru a jeho úpadek'
            image='/centrum2.jpg'
            text=' Ale v době kdy jsme prostor kupovali, byl úplně zdevastovaný, už to neodpovídalo ničemu o čem jsem před chvílí psala. Ruina bez kusů střechy, propálené podlahy. Rok sem tam v zimě spala v zimní čepici a bundě. Topení na tuhá paliva bylo jen na chodbě. Karma při každém zážehu vydávala zvuk, který k bezpečí a poetice nepatřil.'></Info2>
          <div className='flex justify- items-end'>
            <Image
              className='pb-10 sm:pb-0'
              src={'/list.svg'}
              alt={'strom'}
              height={100}
              width={200}></Image>
          </div>
        </section>

        {/*  */}
        <div className='h-1 w-full bg-slate-50'></div>

        {/* third section */}
        <section className='flex justify-between flex-wrap'>
          <Info3
            title='Osobní zkušenosti s rekonstrukcí a role rodiny'
            image='/centrum4.jpg'
            text='Jen musím podotknout, že to bylo vlastně, když nepomyslím na tu dřinu, která nás čekala romantické. Squatting v soukromém vlastnictví, a ještě k tomu milimetr od Vršovického náměstí. Deset minut na Václavák, kousek Radost FX atd. Mé milované náměstí Míru. Grébovka na dohled. Všechny ty místa nás inspirovali a tak, že se za pár let z úplné ruiny, za pomoci celé mé rodiny…se na Moskevské opět skvěl prostor MEZI NEBEM A ZEMÍ, prostě krásné místo.'></Info3>
          <Image
            className='pb-10 sm:pb-0'
            src={'/strom.svg'}
            alt={'strom'}
            height={400}
            width={600}></Image>
        </section>

        {/*  */}
        <div className='h-1 w-full bg-slate-50'></div>

        {/* fourth section */}
        <section className='flex flex-row-reverse flex-wrap'>
          <Info2
            title='Výsledek rekonstrukce a návrat k původnímu účelu'
            image='/centrum5.jpg'
            text=' A stalo se…. najednou se z prostoru věčné špíny a prachu vyloupnul prach hvězdný. V ateliéru bylo živo a důvod to mělo jasný. Zrekonstruoval se společně a s láskou. Najednou obyvatelná jednotka s číslem 13. Podle mého to číslo harmonizuje prostředí a spojuje lidi a všechno se tam daří… se vrátila k tomu k čemu kdysi sloužila k poetice života!
            '></Info2>
          <div className='flex justify- items-end'>
            <Image
              className='pb-10 sm:pb-0'
              src={'/list.svg'}
              alt={'strom'}
              height={100}
              width={200}></Image>
          </div>
        </section>

        {/*  */}
        <div className='h-1 w-full bg-slate-50'></div>

        {/* fifth section */}
        <section className='pb-32'>
          <Info1
            title='Výsledek rekonstrukce a návrat k původnímu účelu'
            image='/centrum3.jpg'
            text=' Ateliér, kde se malovalo, psalo, focení, přednášky, mezi tím se v kuchyni upekla v kamnech na dřevo pečínka a uvařila polévka. A u toho opět vizáž, focení, natáčení chodila tam celá Nova, Prima všechny hvězdy. Luci. Bílá. A Langerová, na stříhání Hejma:) a mnoho dalších. Z ruiny se stalo dokonalé soukromé místo na krásu. Vcházeli lidé a vycházeli hvězdy z prostoru MEZI NEBEM A ZEMÍ. Dokonalé make-upy, užasne účesy a rozhovory do novin se dělali souběžně se vším již nahoře napsaným. Ten to prostor je opět otevřený, pro odvážné návrhy a život.
            '></Info1>
        </section>
      </Layout>
    </div>
  );
}
