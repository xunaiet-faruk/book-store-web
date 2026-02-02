import React from 'react';
import Nav from '../Navbar/Nav';
import Banner from '../Banner/Banner';
import Footer from '../Navbar/Footer';

const Home = () => {
    return (
        <div className='container mx-auto'>
            <Nav/>
            <Banner/>
            <Footer/>
        </div>
    );
};

export default Home;