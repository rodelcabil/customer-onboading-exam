import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';
import axios from 'axios'
import { useRef, useState } from 'react';
import SignaturePad from './components/SignaturePad';

// ✅ Move schema OUTSIDE the component
const schema = yup.object({
  FirstName: yup.string().required('First Name is required'),
  LastName: yup.string().required('Last Name is required'),
  Email: yup.string().email('Invalid email').required('Email is required'),
  PhoneNumber: yup.string().required('Phone Number is required'),
  Signature: yup.string().required('Signature is required'),
});

function App() {
  const [showResult, setShowResult] = useState(false)
  const ref = useRef(null)
  const [result, setResult] = useState(false)
  const apiUrl = import.meta.env.VITE_API_URL
  const {
    register,
    setValue,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleSubmitForm = (data) => {

    axios
      .post(`${apiUrl}/api/customer/create`, data)
      .then((response) => {
        setShowResult(true)
        reset();
        ref.current.clear();
        console.log(response.data);
        setResult(response.data)
      })
      .catch((error) => {
        console.error(error);
        setResult(error)
      })
      .finally(() => {
        setTimeout(() => { setShowResult(false) }, 5000)
        console.log("Request completed");
      });

  };

  return (
    <>

      <form onSubmit={handleSubmit(handleSubmitForm)} className='flex flex-col justify-center h-full w-[50%] gap-4'>
        <h2>Customer Onboarding Form</h2>
        <div className='flex flex-col w-full'>
          <input className='rounded border border-[#e2e2e2] px-2.5 py-1.5' {...register('FirstName')} placeholder="First Name" />
          {errors.FirstName && <span className='text-red-500'>{errors.FirstName.message}</span>}
        </div>
        <div className='flex flex-col w-full'>
          <input className='rounded border border-[#e2e2e2] px-2.5 py-1.5' {...register('LastName')} placeholder="Last Name" />
          {errors.LastName && <span className='text-red-500'>{errors.LastName.message}</span>}
        </div>
        <div className='flex flex-col w-full'>
          <input className='rounded border border-[#e2e2e2] px-2.5 py-1.5' {...register('Email')} placeholder="Email" />
          {errors.Email && <span className='text-red-500'>{errors.Email.message}</span>}
        </div>
        <div className='flex flex-col w-full'>
          <input className='rounded border border-[#e2e2e2] px-2.5 py-1.5' {...register('PhoneNumber')} placeholder="Phone Number" />
          {errors.PhoneNumber && <span className='text-red-500'>{errors.PhoneNumber.message}</span>}
        </div>
        <div className='flex flex-col w-full'>
          <SignaturePad ref={ref} onChange={(dataUrl) => setValue('Signature', dataUrl, { shouldValidate: true })} />
          {errors.Signature && <span className='text-red-500'>{errors.Signature.message}</span>}
        </div>
        <button className='rounded bg-neutral-950 px-2.5 py-1.5 text-white cursor-pointer hover:bg-neutral-950/75' disabled={isSubmitting}>Submit</button>
        {showResult && <span className='rounded px-2.5 py-1.5 bg-lime-600 text-white'>{result}</span>}
      </form>
    </>
  );
}

export default App;