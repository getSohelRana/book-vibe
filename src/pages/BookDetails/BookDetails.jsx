import React from "react";
import { useLoaderData, useParams } from "react-router";
import { addToStoredDB } from "../../Utility/addToDB";
import { toast, ToastContainer } from "react-toastify";

const BookDetails = () => {
  const { bookId } = useParams();
  const id = Number(bookId);
  const bookData = useLoaderData();
  // console.log(bookId)
  // console.log(bookData)
  const singleBook = bookData.find((book) => book.bookId === id);
  // console.log(id, bookData);
  // console.log(singleBook)
  const {
    bookName,
    author,
    category,
    image,
    rating,
    tags,
    review,
    totalPages,
    publisher,
    yearOfPublishing,
  } = singleBook || {};

  const handleMarkAsRead = (id) => {
    toast('Book added for as read')
    addToStoredDB(id)
  }

  return (
    <div className="flex justify-around  my-10 gap-10 items-stretch">
      <div className="bg-[#f5f5f5] p-10 rounded-2xl flex-1">
        <img
          className="w-[300px] h-[450px] object-cover mx-auto"
          src={image}
          alt=""
        />
      </div>
      <div className="flex-2">
        <h1 className="text-[40px] font-bold">{bookName}</h1>
        <h6 className="font-semibold">By : {author}</h6>
        <p className="border-t-2 border-t-gray-100 border-b-2 border-b-gray-100 py-2 my-3 text-xl font-medium">{category}</p>
        <p className="my-6 text-justify"> <span className="text-2xl font-semibold">Review :</span> {review}</p>
        <div className="flex items-center gap-4">
          {tags.map((tag, idx) => (
            <div
              key={idx}
              className="w-auto h-[30px] bg-gray-100 text-[#23BE0A] text-xl rounded-2xl px-3 leading-7"
            >
              # {tag}
            </div>
          ))}
        </div>
        <div className="my-6">
          <table className="w-6/12">
            <tr>
              <td>Total Numbers of page</td>
              <td className="font-semibold">{totalPages}</td>
            </tr>
            <tr>
              <td>Publisher</td>
              <td className="font-semibold">{publisher}</td>
            </tr>
            <tr>
              <td>Year Of Publishing</td>
              <td className="font-semibold">{yearOfPublishing}</td>
            </tr>
            <tr>
              <td>Rating</td>
              <td className="font-semibold">{rating}</td>
            </tr>
          </table>
        </div>
        <div className="flex items-center gap-6 ">
          <button onClick={()=> handleMarkAsRead(id)} className="btn bg-[#fff] text-black  border-gray-500 text-xl">Mark As Read</button>
          <button className="btn bg-[#50B1C9] border-[#50B1C9] text-xl">WishList</button>
        </div>
      </div>
      <ToastContainer ></ToastContainer>
    </div>
    
  );
};

export default BookDetails;
