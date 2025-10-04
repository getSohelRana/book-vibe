import React, { Suspense, useEffect, useState } from 'react';
import Book from '../../Book/Book';

const Books = ({data}) => {
    // const [allBooks, setAllBooks] = useState([]);
    // useEffect (()=> {
    //     fetch('booksData.json')
    //     .then(res => res.json())
    //     .then(data => {
    //         // console.log(data)
    //         setAllBooks(data)
    //     })
    // }, [])
    // const bookPromise = fetch('./booksData.json').then(res => res.json());
    return (
        <div className='mb-10'>
            <h1 className='text-center text-4xl font-bold my-10'>Books</h1>
            <div className='grid grid-cols-3 gap-4'>
                {
                    data.map((singleBook, idx ) => <Book key={idx} singleBook={singleBook}></Book>)
                }
            </div>
        </div>
    );
};

export default Books;