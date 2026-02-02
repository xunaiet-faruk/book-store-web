import React from 'react';

const Banner = () => {
    return (
        <div className=''>
            <div className='bg-[#dcdbd9] rounded-md mb-32 h-[700px]'>
               <div className='flex justify-center items-center px-20 py-14'>
                    <div className='pt-20'>
                        <h1 className='text-[80px] text-black font-bold'>Book For Freshen Up </h1>
                        <h1 className='text-[80px] text-black   font-bold'> Your Bookself </h1>
                        <button className='bg-green-500 px-12 py-5 rounded-md font-bold mt-3'>View The List </button>
                    </div>
                    <div className='flex-1'>
                        <div className=''>
                            <img className='animate-pulse' src="https://i.ibb.co.com/1tFGNJ0C/image.png" alt="" />
                        </div>
                    </div>
               </div>
            </div>
        </div>
    );
};

export default Banner;