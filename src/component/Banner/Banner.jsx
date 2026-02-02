import React from 'react';

const Banner = () => {
    return (
        <div className='container mx-auto'>
            <div className='bg-gray-300 rounded-md'>
               <div className='flex '>
                    <div>
                        <h1 className='text-[80px] text-black italic  font-bold'>Book For Freshen Up </h1>
                        <h1 className='text-[80px] text-black italic  font-bold'> Your Bookself </h1>
                        <button className='bg-green-500 px-12 py-5 rounded-md font-bold '>View The List </button>
                    </div>
                    <div>
                        <div>
                            <img src="https://i.ibb.co.com/H1KbmR6/Chat-GPT-Image-Feb-2-2026-10-31-24-PM-removebg-preview.png" alt="" />
                        </div>
                    </div>
               </div>
            </div>
        </div>
    );
};

export default Banner;