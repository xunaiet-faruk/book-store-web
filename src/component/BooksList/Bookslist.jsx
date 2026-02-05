import React, { useEffect, useState } from 'react';
import Book from './Book';

const Bookslist = () => {
    const [books, setBooks] = useState([]);

    useEffect(() => {
        fetch('/Bookslist.json')
            .then(res => res.json())
            .then(booksData => {
                console.log("Books:", booksData);  
                setBooks(booksData);
            })
            .catch(err => console.error("Fetch error:", err));
    }, []);

    return (
        <div>
            <h1 className="text-center text-5xl font-bold text-black p-12">
                Books
            </h1>

            <div className='grid grid-cols-3 gap-8 mx-32'>
                {
                    books.map(book =><Book book={book}></Book>)
                }
            </div>
        </div>
    );
};

export default Bookslist;
