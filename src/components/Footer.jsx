import React from "react";
import { logo } from "../assets/assests";
import {useNavigate} from 'react-router-dom';

export default function Footer() {
    return (
        <div className="md:mx-10 bg-gradient-to-b from-gray-50 to-white">
            <div className="flex flex-col sm:grid grid-cols-[3fr_1fr_1fr] gap-14 my-10 mt-40 text-sm">
                
                {/* Footer Left Section */}
                <div>
                    <div className="mb-5 flex items-center">
                        <div className="w-24 h-16 rounded-lg mr-3 flex items-center justify-center">
                            <img src={logo} alt="WellMind AI Logo" className="w-full h-full object-contain p-1.5" />
                        </div>
                        <span className="text-2xl font-bold text-gray-800">WellMind AI</span>
                    </div>
                    <p className="w-full md:w-2/3 text-gray-600 leading-6">
                        WellMind AI is dedicated to revolutionizing mental health care through cutting-edge artificial intelligence technology. Our mission is to provide accessible, personalized, and effective mental health support to individuals worldwide.
                    </p>
                    <div className="flex gap-4 mt-6">
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors duration-200 cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                            </svg>
                        </div>
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors duration-200 cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.827 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
                            </svg>
                        </div>
                        <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600 hover:bg-blue-200 transition-colors duration-200 cursor-pointer">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zM5.838 12a6.162 6.162 0 1112.324 0 6.162 6.162 0 01-12.324 0zM12 16a4 4 0 110-8 4 4 0 010 8zm4.965-10.405a1.44 1.44 0 112.881.001 1.44 1.44 0 01-2.881-.001z"/>
                            </svg>
                        </div>
                    </div>
                </div>

                {/* Footer Middle Section */}
                <div>
                    <p className="text-xl font-medium mb-5 text-gray-800">COMPANY</p>
                    <ul className="flex flex-col gap-2 text-gray-600">
                        <li className='cursor-pointer hover:text-blue-600 transition-colors duration-200 transform hover:translate-x-1'>Home</li>
                        <li className='cursor-pointer hover:text-blue-600 transition-colors duration-200 transform hover:translate-x-1'>About Us</li>
                        <li className='cursor-pointer hover:text-blue-600 transition-colors duration-200 transform hover:translate-x-1'>Contact Us</li>
                        <li className='cursor-pointer hover:text-blue-600 transition-colors duration-200 transform hover:translate-x-1'>Privacy Policy</li>
                    </ul>
                </div>
            
                {/* Footer Right Section */}
                <div>
                    <p className="text-xl font-medium mb-5 text-gray-800">GET IN TOUCH</p>
                    <ul className="flex flex-col gap-2 text-gray-600">
                        <li className="flex items-center gap-2 hover:text-blue-600 transition-colors duration-200">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 5a2 2 0 012-2h3.28a1 1 0 01.948.684l1.498 4.493a1 1 0 01-.502 1.21l-2.257 1.13a11.042 11.042 0 005.516 5.516l1.13-2.257a1 1 0 011.21-.502l4.493 1.498a1 1 0 01.684.949V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                            </svg>
                            +1-212-456-7890
                        </li>
                        <li className="flex items-center gap-2 hover:text-blue-600 transition-colors duration-200">
                            <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                            </svg>
                            contactus@gmail.com
                        </li>
                    </ul>
                </div>
            </div>
            
            {/* Footer Bottom Section */}
            <div>
                <hr className="border-gray-300" />
                <div className="py-5 flex flex-col sm:flex-row justify-between items-center text-sm text-gray-600">
                    <p className="mb-2 sm:mb-0">© 2025 WellMind AI. All rights reserved.</p>
                    <div className="flex gap-4">
                        <p className="hover:text-blue-600 transition-colors duration-200 cursor-pointer">Terms of Service</p>
                        <p className="hover:text-blue-600 transition-colors duration-200 cursor-pointer">Privacy Policy</p>
                    </div>
                </div>
            </div>
        </div>
    )
}