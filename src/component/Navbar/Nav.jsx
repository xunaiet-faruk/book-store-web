import React from 'react';
import { Link, NavLink } from 'react-router-dom';
import './Nav.css'
const Nav = () => {
    return (
        <div>
            <div className="navbar text-black shadow-sm container mx-auto">
                <div className="navbar-start">
                    <div className="dropdown">
                        <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
                        </div>
                        <ul
                            tabIndex="-1"
                            className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
                            
                        </ul>
                    </div>
                    <Link to="/" className="hover:bg-gray-100 text-3xl font-bold">
                        Book Vibe
                    </Link>
                </div>
                <div className="navbar-center hidden lg:flex ">
                    <ul className="menu menu-horizontal px-1 flex gap-16 text-[16px] font-semibold">
                        <NavLink
                            to="/"
                            className={({ isActive }) => (isActive ? "border-2 px-3 py-1 rounded-md border-green-500 text-green-500" : "")}
                        >
                            Home
                        </NavLink>
                        <NavLink to="/sd"
                            className={({ isActive }) => (isActive ? "border-2 px-3 py-1 rounded-md border-green-500 text-green-500" : "")}
                        >
                           Listed Book
                        </NavLink>
                        <NavLink to="/ds"
                            className={({ isActive }) => (isActive ? "border-2 px-3 py-1 rounded-md border-green-500 text-green-500" : "")}>
                           Pages To Read
                        </NavLink>
                    </ul>
                </div>
                <div className="navbar-end flex gap-3">
                    <button className='bg-green-500  px-5 py-1 rounded-md'>Sign In</button>
                    <button className='bg-cyan-300  px-5 py-1 rounded-md'>Sign Up</button>
                </div>
            </div>
        </div>
    );
};

export default Nav;