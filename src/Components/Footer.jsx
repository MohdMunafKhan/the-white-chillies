import React from "react";
import { FaFacebook, FaInstagram, FaTwitter, FaWhatsapp, FaYoutube } from "react-icons/fa";
import { Link } from "react-router-dom";

const Footer = () => {
    return (
        <footer className="bg-gray-900 text-gray-100 px-6 py-10">
            <div className="max-w-7xl mx-auto grid md:grid-cols-4 sm:grid-cols-2 gap-8">
                
                <div>
                    <h2 className="text-2xl font-bold text-white mb-3">The White Chillies</h2>
                    <p>📍 D-12, Connaught Place, Near Rajiv Chowk Metro Station, New Delhi - 110001, India</p>
                    <p>📞 +91 8375056468</p>
                    <p>📧 whitechillies@restaurant.com</p>
                </div>

                <div>
                    <h3 className="text-xl font-semibold mb-3 text-white">Quick Links</h3>
                    <ul className="space-y-2">
                        <li><Link to="/" className="hover:text-red-500 transition-all duration-400 cursor-pointer">Home</Link></li>
                        <li><Link to="/menu" className="hover:text-red-500 transition-all duration-400 cursor-pointer">Menu</Link></li>
                        <li><Link to="/reserve" className="hover:text-red-500 transition-all duration-400 cursor-pointer">Reservation</Link></li>
                        <li><Link to="/contact" className="hover:text-red-500 transition-all duration-400 cursor-pointer">Contact</Link></li>
                        <li><Link to="/cart" className="hover:text-red-500 transition-all duration-400 cursor-pointer">Cart</Link></li>
                    </ul>
                </div>

                <div>
                    <h3 className="text-xl font-semibold mb-3 text-white">Follow Us</h3>
                    <div className="flex space-x-4 text-lg">
                        <a href="https://instagram.com/_khan_munaf.97" target="_blank" className="hover:text-pink-400 transition-all duration-400 cursor-pointer"><FaInstagram /></a>
                        <a href="https://wa.me/+918375056468" target="_blank" className="hover:text-green-600 transition-all duration-400 cursor-pointer"><FaWhatsapp /></a>
                        <a href="https://x.com/munaf_khan_24" target="_blank" className="hover:text-sky-400 transition-all duration-400 cursor-pointer"><FaTwitter /></a>
                        <a href="https://www.youtube.com/" target="_blank" className="hover:text-red-600 transition-all duration-400 cursor-pointer"><FaYoutube /></a>
                    </div>
                </div>

                <div>
                    <h3 className="text-xl font-semibold mb-3 text-white">🍲 Taste The Tradition</h3>
                    <p className="text-md text-gray-300">Serving happiness on every plate. Join us for unforgettable meals and warm service.</p>
                </div>
            </div>

            <div className="mt-8 border-t border-gray-700 pt-4 text-center text-md text-gray-200">
                © {new Date().getFullYear()} The White Chillies. All Rights Reserved.
            </div>
        </footer>
    );
};

export default Footer;
