import React, { useState } from 'react';
import { logo } from '../assets/assests';

function Navbar() {
    return (
        <div className='flex items-center justify-between text-sm py-4 px-6 mb-5 border-b border-gray-200 bg-white shadow-sm'>
            <div className='flex items-center'>
                <div className='w-24 h-16 rounded-lg mr-3 cursor-pointer flex items-center justify-center'>
                    <img src={logo} alt="WellMind AI Logo" className="w-full h-full object-contain p-1.5" />
                </div>
            </div>
            
            <ul className='hidden md:flex items-center gap-8 font-medium'>
                <div className="relative group cursor-pointer">
                    <li className='py-2 px-1 text-gray-700 hover:text-blue-600 transition-colors duration-200'>HOME</li>
                    <hr className='border-none outline-none h-0.5 bg-blue-600 w-0 group-hover:w-full m-auto transition-all duration-300'/>
                </div>
                
                <div className="relative group cursor-pointer">
                    <li className='py-2 px-1 text-gray-700 hover:text-blue-600 transition-colors duration-200'>ABOUT</li>
                    <hr className='border-none outline-none h-0.5 bg-blue-600 w-0 group-hover:w-full m-auto transition-all duration-300'/>
                </div>
                
                <div className="relative group cursor-pointer">
                    <li className='py-2 px-1 text-gray-700 hover:text-blue-600 transition-colors duration-200'>CONTACT</li>
                    <hr className='border-none outline-none h-0.5 bg-blue-600 w-0 group-hover:w-full m-auto transition-all duration-300'/>
                </div>
            </ul>
            
            <div className='hidden md:flex items-center gap-4'>
                <button className='px-4 py-2 text-blue-600 border border-blue-600 rounded-lg hover:bg-blue-50 transition-colors duration-200 font-medium'>
                    Sign In
                </button>
                <button className='px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:shadow-lg transition-all duration-200 font-medium'>
                    Get Started
                </button>
            </div>
            
            {/* Mobile menu button */}
            <div className='md:hidden'>
                <button className='w-10 h-10 flex flex-col justify-center items-center'>
                    <span className='bg-gray-600 block h-0.5 w-6 rounded-sm transform transition duration-300 ease-in-out'></span>
                    <span className='bg-gray-600 block h-0.5 w-6 rounded-sm my-1'></span>
                    <span className='bg-gray-600 block h-0.5 w-6 rounded-sm transform transition duration-300 ease-in-out'></span>
                </button>
            </div>
        </div>
    )
}

export default Navbar;