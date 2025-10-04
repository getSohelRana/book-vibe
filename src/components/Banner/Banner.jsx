import React from 'react';
import BannerImg from "../../assets/book.png"

const Banner = () => {
    return (
        <div className='flex justify-between items-center bg-[#f5f5f5] my-10 rounded-xl py-15 px-20'>
            <div className='flex-2 pl-[100px]'>
                <h1 className='text-[#131313] text-[58px] font-bold'>Books to freshen <br /> up your bookshelf</h1>
                <button className='btn bg-[#23BE0A] border-0 shadow-none mt-8'>View The List</button>
            </div>
            <div className='flex-1'>
                <img src={BannerImg} alt="" />
            </div>
        </div>
    );
};

export default Banner;