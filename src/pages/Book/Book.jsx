import React, { use } from "react";
import { Star } from "lucide-react";
import { Link } from "react-router";

const Book = ({ singleBook }) => {
  // const bookData = use(bookPromise)
//   console.log(singleBook);
  const { bookName, author, category, image, rating, tags, bookId } =
    singleBook;
  return (
    <Link to={`bookDetails/${bookId}`}>
      <div className="card  shadow-sm  border-1 border-gray-200 p-10 rounded-3xl">
        <figure className="bg-[#f5f5f5] p-4 rounded-3xl">
          <img
            className="w-[130px] h-[160px] object-cover"
            src={image}
            alt=""
          />
        </figure>
        <div className="flex items-center gap-5 mt-4 px-5 ">
          <div className="flex items-center gap-4">
            {tags.map((tag, idx) => (
              <div
                key={idx}
                className="w-auto h-[30px] bg-green-200 rounded-2xl px-3 leading-7.5"
              >
                {tag}
              </div>
            ))}
          </div>
        </div>
        <div className="card-body p-5">
          <h2 className="card-title text-2xl">{bookName}</h2>
          <p className="border-b-3 border-dashed border-gray-400 pb-3">
            By : {author}
          </p>
          <div className="flex justify-between items-center gap-4 text-xl">
            <div className="">{category}</div>
            <div className="flex items-center gap-4 ">
              {" "}
              {rating} <Star />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default Book;
