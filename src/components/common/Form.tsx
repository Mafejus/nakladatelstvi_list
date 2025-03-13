'use client';
import React, { useRef, useState } from 'react';
import emailjs from '@emailjs/browser';

interface Message {
  message: string;
  type: 'error' | 'sending' | 'success';
}
function Form() {
  const form = useRef<HTMLFormElement | null>(null);
  const [message, setMessage] = useState<Message>({
    message: '',
    type: 'error',
  });

  const sendEmail = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (form.current) {
      setMessage({
        message: 'Formulář se odesílá...',
        type: 'sending',
      });

      emailjs
        .sendForm('service_1fl3zi2', 'template_6wfwa3e', form.current, 'vwrnLuJz3-0bdKwFA')
        .then(
          () => {
            (form.current as HTMLFormElement)?.reset();
            setMessage({
              message: 'Formulář se úspěšně odeslal!',
              type: 'success',
            });
            setTimeout(() => {
              setMessage({
                message: '',
                type: 'error',
              });
            }, 4000);
          },
          (error) => {
            setMessage({
              message: 'Formulář se nepodařilo odeslat! Zkuste to prosím znovu.',
              type: 'error',
            });
            setTimeout(() => {
              setMessage({
                message: '',
                type: 'error',
              });
            }, 4000);
          }
        );
    }
  };
  return (
    <div className='pt-10 mx-auto w-screen max-w-96'>
      <form className='max-w-96 mx-auto sm:px-0 px-10' ref={form} onSubmit={sendEmail}>
        <div className='grid gap-6 mb-6 grid-cols-1'>
          <div>
            <input
              type='text'
              className='hidden'
              name='toEmail'
              value={'kontakt@nextsocials.cz'}
              readOnly
            />
            <label
              htmlFor='first_name'
              className='block mb-2 text-black rounded-xl text-sm font-medium'>
              Jméno
            </label>
            <input
              type='text'
              name='first_name'
              id='first_name'
              className='bg-grey2 hover:bg-grey3 rounded-xl text-sm block w-full p-2.5'
              placeholder='Matěj'
              readOnly={message.type === 'sending'}
              required
            />
          </div>
        </div>
        <div className='mb-6'>
          <label
            htmlFor='email'
            className='block mb-2 text-sm font-medium text-gray-900 dark:text-slate-50'>
            E-mail
          </label>
          <input
            type='email'
            id='email'
            name='email'
            className='bg-grey2 hover:bg-grey3 rounded-xl text-sm block w-full p-2.5'
            placeholder='matej.novak@email.com'
            readOnly={message.type === 'sending'}
            required
          />
        </div>
        <div className='mb-6'>
          <label
            htmlFor='textarea'
            className='block mb-2 text-sm font-medium text-gray-900 dark:text-slate-50'>
            Zpráva
          </label>
          <textarea
            id='textarea'
            name='message'
            className='bg-grey2 text-black hover:bg-grey3 h-60 rounded-xl text-sm block w-full p-2.5'
            placeholder='Dobrý den mám zájem o...'
            readOnly={message.type === 'sending'}
            required
          />
        </div>
        <div className='flex justify-center'>
          <button
            type='submit'
            className='text-slate-50 bg-cyan hover:bg-cyan-dark rounded-lg text-sm sm:w-auto px-12 py-2.5 text-center'
            disabled={message.type === 'sending'}>
            Odeslat
          </button>
        </div>
        {message && (
          <div
            className={`mt-4 text-black text-center text-sm ${
              message.type === 'success' ? 'text-green' : 'text-red'
            }`}>
            {message.message}
          </div>
        )}
      </form>
    </div>
  );
}

export default Form;
