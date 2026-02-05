import React from 'react';
import Banner from '../component/Banner/Banner';
import Nav from '../component/Navbar/Nav';
import { Outlet } from 'react-router-dom';
import Footer from '../component/Navbar/Footer';

const Root = () => {
    return (
        <div>
           <Nav/>
           <Outlet/>
           <Footer/>
        </div>
    );
};

export default Root;