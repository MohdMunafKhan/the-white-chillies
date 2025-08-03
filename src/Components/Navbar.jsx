import React, { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "../CartContext";
import { FiMenu, FiX } from "react-icons/fi";
import "../App.css";

const Navbar = () => {

    const [isOpen, setIsOpen] = useState(false);
    const { getTotalItems } = useCart();

    const toggleMenu = () => setIsOpen(!isOpen);

    return (
        <>
            <nav className="bg-gray-900 shadow-md fixed w-full z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16 items-center">

                        {/* Logo */}
                        <div className="flex-shrink-0">
                            <Link to="/" className="text-2xl font-bold text-red-600">
                                The White Chillies
                            </Link>
                        </div>

                        {/* Desktop Links */}
                        <div className="hidden md:flex space-x-6">
                            <NavLink
                                to="/"
                                className={({ isActive }) =>
                                    `transition-all duration-400 font-medium ${isActive
                                        ? "text-red-600 font-medium"
                                        : "text-white hover:text-red-600"
                                    }`
                                }
                            >
                                Home
                            </NavLink>
                            <NavLink
                                to="/menu"
                                className={({ isActive }) =>
                                    `transition-all duration-400 font-medium ${isActive
                                        ? "text-red-600 font-medium"
                                        : "text-white hover:text-red-600"
                                    }`
                                }
                            >
                                Menu
                            </NavLink>
                            <NavLink
                                to="/reserve"
                                className={({ isActive }) =>
                                    `transition-all duration-400 font-medium ${isActive
                                        ? "text-red-600 font-medium"
                                        : "text-white hover:text-red-600"
                                    }`
                                }
                            >
                                Reservation
                            </NavLink>
                            <NavLink
                                to="/contact"
                                className={({ isActive }) =>
                                    `transition-all duration-400 font-medium ${isActive
                                        ? "text-red-600 font-medium"
                                        : "text-white hover:text-red-600"
                                    }`
                                }
                            >
                                Contact
                            </NavLink>

                            <NavLink to="/cart" className="relative">
                                <FaShoppingCart className="text-xl text-white hover:text-red-600 transition-all duration-400" />
                                {getTotalItems() > 0 && (
                                    <span className="absolute -top-2 -right-2 bg-red-600 text-white text-xs rounded-full px-1.5 py-0.5">
                                        {getTotalItems()}
                                    </span>
                                )}
                            </NavLink>

                        </div>

                        {/* Mobile menu toggle */}
                        <div className="md:hidden">
                            <button onClick={toggleMenu} className="text-white hover:text-red-600 focus:outline-none">
                                <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    {isOpen ? (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                    ) : (
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                    )}
                                </svg>
                            </button>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu */}
                {isOpen && (
                    <div className="md:hidden px-4 pt-2 pb-4 space-y-2 bg-gray-900 shadow-sm">
                        <NavLink to="/" onClick={toggleMenu} className="block text-white hover:text-red-600 font-medium">Home</NavLink>
                        <NavLink to="/menu" onClick={toggleMenu} className="block text-white hover:text-red-600 font-medium">Menu</NavLink>
                        <NavLink to="/reserve" onClick={toggleMenu} className="block text-white hover:text-red-600 font-medium">Reservation</NavLink>
                        <NavLink to="/contact" onClick={toggleMenu} className="block text-white hover:text-red-600 font-medium">Contact</NavLink>

                        <NavLink to="/cart" className="block nav-link-mobile relative text-white" onClick={toggleMenu}> <FaShoppingCart className='text-lg' />
            {getTotalItems() > 0 && (
              <span className="ml-1 text-red-600 font-bold">({getTotalItems()})</span>
            )}
          </NavLink>
                    </div>
                )}
            </nav>
        </>
    )
}

export default Navbar
