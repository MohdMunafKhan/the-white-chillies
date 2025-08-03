import React from 'react';
import "../App.css";
import { Link, useNavigate } from 'react-router-dom';
import restroLogo from "../assets/main-logo-1.jpg";
import biryaniImg from "../assets/menu-1.jpg";
import paneerImg from "../assets/Paneer.jpg";
import chicken from "../assets/Tandoori.jpg";

const Home = () => {

    const navigate = useNavigate();

    return (
        <div className="home-page pt-5 bg-gray-200 text-white animate-fadeIn">
            <section className="flex flex-col md:flex-row items-center justify-between px-6 md:px-20 pt-20 pb-10 custom-shadow">
                <div className="md:w-1/2 space-y-4">
                    <h1 className="text-4xl font-bold text-red-700 text-center">Welcome to The White Chillies</h1>
                    <p className="text-lg text-black text-justify">
                        A blend of style, elegance, and authentic Indian dining experience. Located in the heart of Delhi, we have been serving flavorful delicacies since 2015.
                    </p>
                    <p className="text-lg text-red-600">Fine Dining · Family Friendly</p>
                    <button onClick={() => navigate('/menu')} className="custom-btn bg-red-600 hover:bg-red-700 text-white px-6 py-2 mt-6 rounded transition-all duration-400 cursor-pointer">Order Now</button>
                </div>

                <div className="md:w-1/2 mt-10 md:mt-0 flex justify-center">
                    <img
                        src={restroLogo}
                        alt="Restaurant"
                        className="rounded-lg w-80 h-auto custom-img-shadow"
                    />
                </div>
            </section>

            {/* Popular Picks Section */}
            <section className="px-6 md:px-20 py-15 bg-white">
                <h2 className="text-3xl font-semibold text-center text-red-700 mb-10">Popular Picks</h2>
                <div className="grid md:grid-cols-3 gap-8">

                    <div className="dish-card custom-shadow bg-white-400">
                        <img src={biryaniImg}
                            alt="Biryani" className="rounded-t-md" />
                        <div className="p-4">
                            <h3 className="text-xl font-bold text-gray-900">Chicken Biryani</h3>
                            <p className="text-gray-600">A royal blend of spice & aroma.</p>
                        </div>
                    </div>

                    <div className="dish-card custom-shadow bg-white-400">
                        <img src={paneerImg}
                            alt="Paneer" className="rounded-t-md" />
                        <div className="p-4">
                            <h3 className="text-xl font-bold text-gray-900">Paneer Tikka</h3>
                            <p className="text-gray-600">Grilled to perfection with Indian spices.</p>
                        </div>
                    </div>

                    <div className="dish-card custom-shadow bg-white-400">
                        <img src={chicken}
                            alt="Tandoori Chicken" className="rounded-t-md" />
                        <div className="p-4">
                            <h3 className="text-xl font-bold text-gray-900">Tandoori Chicken</h3>
                            <p className="text-gray-600">Smoky, spicy & unforgettable.</p>
                        </div>
                    </div>
                </div>

                <div className="text-center mt-8">
                    <button onClick={() => navigate('/menu')} className="custom-btn bg-red-600 hover:bg-red-700 text-white px-6 py-2 rounded transition-all duration-400 cursor-pointer">Explore More</button>
                </div>
            </section>

            {/* Reservation Section */}
            <section className="reservation-section bg-gray-200 py-14 px-6 md:px-20 custom-shadow">
                <h2 className="text-3xl font-semibold text-center text-red-700 mb-8">Reserve Your Table</h2>
                <div className="text-center max-w-2xl mx-auto text-black">
                    <p className="mb-6">
                        Whether it's a special occasion or just a cozy dinner, book your table in advance and skip the wait!
                    </p>
                    <button onClick={() => navigate('/reserve')} className="custom-btn bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded transition-all cursor-pointer">Reserve Now</button>

                </div>
            </section>

            {/* Contact & Feedback Section */}
            <section className="contact-section py-14 px-6 md:px-20 bg-white">
                <h2 className="text-3xl font-semibold text-center text-red-700 mb-8">Connect With Us</h2>
                <div className="text-center max-w-2xl mx-auto text-black">
                    <p className="mb-6">
                        Have questions or feedback? We’d love to hear from you! Reach out and help us serve you better.
                    </p>
                    <button onClick={() => navigate('/contact')} className="custom-btn bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded transition-all duration-400 cursor-pointer">Contact Us</button>
                </div>
            </section>

            {/* Testimonials Section */}
            <section className="bg-gray-200 py-14 px-6 md:px-20 border-t custom-shadow">
                <h2 className="text-3xl font-semibold text-center text-red-700 mb-10">What Our Customers Say</h2>
                <div className="grid md:grid-cols-3 gap-6 text-center text-gray-700">
                    <div className="testimonial-card custom-shadow">
                        <p>“The food was amazing and ambiance just perfect. A must visit!”</p>
                        <span className="block mt-4 font-bold text-red-600">— Priya S.</span>
                    </div>
                    <div className="testimonial-card custom-shadow">
                        <p>“Loved their service and the flavors were authentic and rich.”</p>
                        <span className="block mt-4 font-bold text-red-600">— Rohit M.</span>
                    </div>
                    <div className="testimonial-card custom-shadow">
                        <p>“A delightful experience. Definitely coming back with friends!”</p>
                        <span className="block mt-4 font-bold text-red-600">— Zoya K.</span>
                    </div>
                </div>
            </section>
        </div>
    )
}

export default Home
