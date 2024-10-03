'use client';
import PageWrapper from './pagewrapper';

export default function NotFound() {
  const naClick = () => {
    window.history.back();
  };
  return (
    <PageWrapper>
      <div className='h-screen text-slate-950 flex flex-col text-xl space-y-10 justify-center items-center'>
        <div> 404 | Stránka nenalezena</div>
        <div className='bg-red rounded-xl'>
          <button onClick={naClick} className='text-rose-700 hover:underline py-1  px-3'>
            Back
          </button>
        </div>
      </div>
    </PageWrapper>
  );
}
