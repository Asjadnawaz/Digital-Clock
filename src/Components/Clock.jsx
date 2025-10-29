import React, { useEffect, useState } from 'react';

export const Clock = () => {
  const [time, setTime] = useState('');
  
  useEffect(() => {

    function UpdateClock() {
      const Current_time = new Date().toLocaleTimeString('en-US', { hour12: true });
      setTime(Current_time);
    }

    UpdateClock();

    const clock = setInterval(UpdateClock, 1000);

    return () => clearInterval(clock);
  }, []);

  return (
    <>
      <h1 className='text-4xl mb-5 font-bold text-gray-600'>DIGITAL CLOCK</h1>
      <div className='h-28 w-82 flex items-center bg-black border-5 border-gray-400 justify-center rounded-xl shadow-[0px_10px_10px_rgba(0,0,0,0.3)] hover:transform'>
        <h1 className='text-6xl font-semibold text-center text-red-600 '>{time}</h1>
      </div>
    </>
  )
}
