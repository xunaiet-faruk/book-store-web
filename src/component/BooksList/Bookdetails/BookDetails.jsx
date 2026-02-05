import React from 'react';
import { useLoaderData, useParams } from 'react-router-dom';

const BookDetails = () => {
    const {id} =useParams()
    const bookId =parseInt(id)
    const booksData =useLoaderData();
    const findBooks =booksData.find(book => book.bookId === bookId);
    const { image, author, bookName } =findBooks
    return (
        <div className='flex gap-5 justify-center items-center'>
           <div className='py-32'>
            <img className='w-[500px] h-[500px] object-contain' src={image} alt="" />
          
           </div>
           <div className=''>
                <h1 className='text-4xl text-black'>{author}</h1>
                <p className='text-black text-2xl'>{bookName}</p>
                <button className='btn btn-accent m-2'>Read</button>
                <button className='btn btn-primary'>Wishlist</button>
           </div>
        </div>
    );
};

export default BookDetails;