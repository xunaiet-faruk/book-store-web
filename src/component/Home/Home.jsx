import React from 'react';
import Nav from '../Navbar/Nav';
import Banner from '../Banner/Banner';
import Footer from '../Navbar/Footer';
import Bookslist from '../BooksList/Bookslist';

const Home = () => {

    const handleDetails =() =>{
        console.log("clicked");
    }
    
    return (
        <div className='container mx-auto'>
           <Banner/>
            <Bookslist/>
           
        </div>
    );
};

export default Home;