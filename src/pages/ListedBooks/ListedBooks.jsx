import React, { useEffect, useState } from 'react';
import { useLoaderData } from 'react-router';
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';
import { getStoredBook } from '../../Utility/addToDB';
import ReadBooks from './ReadBooks';
import { ChevronDown } from 'lucide-react';

const ListedBooks = () => {
    const [readList, setReadList] = useState([]);
    const [sort, setSort] = useState('')
     const [isOpen, setIsOpen] = useState(false);
    const data = useLoaderData();
    // console.log(data)

    useEffect(() => {
        const storedBookData = getStoredBook();
        // console.log(storedBookData)
        const readListBooks = data.filter(book => storedBookData.includes(book.bookId));
        setReadList(readListBooks);
    }, [data])

    const  handleSort = (sortBy) => {
        setSort(sortBy)
        if(sortBy === 'Pages'){
            const sortPage = [...readList].sort((a,b) => (b.totalPages -a.totalPages));
            setReadList(sortPage)
        }
        if(sortBy === 'Ratings'){
            const sortRating = [...readList].sort((a,b) => (b.rating -a.rating));
            setReadList(sortRating)
        }
        if(sortBy === 'Plublishing Year'){
            const sortPublishingYear = [...readList].sort((a,b) => (b.yearOfPublishing - a.yearOfPublishing));
            setReadList(sortPublishingYear)
        }
       
    }

    return (
        <div className='my-10'>
            <div className='bg-[#f5f5f5] p-10 rounded-2xl mb-10'>
                <h1 className='text-[40px] font-bold text-center'>Books</h1>
            </div>
            <div className='flex justify-center items-center mt-10 mb-15'>
                <details className="dropdown " onToggle={(e) => setIsOpen(e.target.open)}>
                    <summary className="btn m-1 bg-[#23BE0A] border-0">Sort By {sort ? sort : ""} <ChevronDown className={`transition-transform ease-in-out duration-300 ${isOpen ? "rotate-180" : "rotate-0"}`}></ChevronDown></summary>
                    <ul  className="menu dropdown-content bg-green-50 rounded-box z-1 w-52 p-2 shadow-sm">
                        <li><a onClick={()=> handleSort('Pages')}>Pages</a></li>
                        <li><a onClick={()=> handleSort('Ratings')}>Rating</a></li>
                        <li><a onClick={()=> handleSort('Plublishing Year')}>Publishing Year</a></li>
                    </ul>
                </details>
            </div>
            <Tabs>
                <TabList>
                    <Tab>Read Books</Tab>
                    <Tab>Wishlist Books</Tab>
                </TabList>
                <TabPanel>
                    {
                        readList.map((readBook, idx) => <ReadBooks key={idx} readBook={readBook}></ReadBooks>)
                    }
                </TabPanel>
                <TabPanel>wish liste books content</TabPanel>
            </Tabs>
        </div>
    );
};

export default ListedBooks;