import { BookOpen, MapPin, Users } from 'lucide-react';
import React from 'react';

const ReadBooks = ({ readBook }) => {
    const {
        bookName,
        author,
        category,
        image,
        rating,
        tags,

        totalPages,
        publisher,
        yearOfPublishing,
    } = readBook || {};
    return (
        <div className="flex justify-around  my-10 gap-10 items-center border-1 border-gray-200 rounded-2xl p-4">
            <div className="bg-[#f5f5f5] p-5 rounded-2xl flex-1">
                <img
                    className="w-[180px] h-[250px] object-cover  mx-auto"
                    src={image}
                    alt=""
                />
            </div>
            <div className="flex-2">
                <h1 className="text-[40px] font-bold">{bookName}</h1>
                <h6 className="font-semibold">By : {author}</h6>

                <div className="flex items-center gap-4 mt-5">
                    <span className='font-bold'>Tag </span>
                    {tags.map((tag, idx) => (
                        <div
                            key={idx}
                            className="w-auto h-[30px] bg-gray-100 text-[#23BE0A] text-xl rounded-2xl px-3 leading-7"
                        >
                            # {tag}
                        </div>
                    ))}
                    <MapPin></MapPin><p className='text-gray-500'> Year of Publishing : {yearOfPublishing}</p>
                </div>

                <div className="flex items-center gap-6 my-3 ">
                    <div className='flex items-center gap-5 text-gray-500'> <Users></Users> Publisher: {publisher}</div>
                    <div className='flex items-center gap-5 text-gray-500'><BookOpen></BookOpen> Page: {totalPages}</div>
                </div>
                <div className='flex items-center gap-4'>
                    <div className="w-auto h-[30px] bg-blue-100 text-blue-400 rounded-2xl px-3 leading-7.5">
                        Category: {category}
                    </div>
                    <div className="w-auto h-[30px] bg-amber-100 text-amber-400 rounded-2xl px-3 leading-7.5">
                        Rating: {rating}
                    </div>
                    <div className="w-auto h-[30px] bg-green-500 text-white rounded-2xl px-3 leading-7.5">
                        View Details
                    </div>
                </div>
            </div>
        </div>
    );
};

export default ReadBooks;