import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../App.css';
import restaurantImage from '../assets/main-logo-2.jpg';

const Checkout = () => {
    const navigate = useNavigate();
    const [showModal, setShowModal] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowModal(true);
    };

    return (
        <div className="min-h-screen bg-gray-100 px-6 pt-20 pb-15 animate-fadeIn">
            <h1 className="text-3xl font-bold text-center mb-6 text-red-600">Confirm Your Order 🍽️</h1>

            <button
                className="bg-red-600 hover:bg-blue-600 text-white font-semibold py-2 px-4 rounded mb-4 transition-all duration-400 cursor-pointer"
                onClick={() => navigate('/')}
            >
                ← Back to Home
            </button>

            <div className="flex flex-col md:flex-row gap-8 bg-white rounded-lg shadow-lg p-6">
                <div className="md:w-1/2">
                    <img
                        src={restaurantImage}
                        alt="The White Chillies Restaurant"
                        className="w-full h-auto rounded-lg"
                    />
                </div>

                <div className="md:w-1/2">
                    <form className="space-y-4" onSubmit={handleSubmit}>
                        <input
                            type="text"
                            placeholder="Full Name"
                            required
                            className="input-field"
                        />
                        <input
                            type="tel"
                            placeholder="Phone Number"
                            required
                            className="input-field"
                        />
                        <input
                            type="email"
                            placeholder="Email Address"
                            required
                            className="input-field"
                        />
                        <textarea
                            placeholder="Delivery Address"
                            required
                            rows="4"
                            className="input-field resize-none"
                        ></textarea>

                        <button
                            type="submit"
                            className="bg-green-600 hover:bg-green-700 text-white py-2 px-6 rounded font-semibold transition-all duration-400 cursor-pointer"
                        >
                            Order Now
                        </button>
                    </form>
                </div>
            </div>

            {/* Modal */}
            {showModal && (
                <div className="modal-overlay">
                    <div className="modal-content">
                        <h2 className="text-xl font-bold mb-2">🎉 Order Placed Successfully!</h2>
                        <p className="mb-4">Thank you for ordering from The White Chillies. We'll reach out shortly.</p>
                        <button
                            onClick={() => {
                                setShowModal(false);
                                navigate('/');
                            }}
                            className="bg-blue-500 hover:bg-blue-600 text-white py-2 px-4 rounded transition-all duration-400 cursor-pointer"
                        >
                            Go to Homepage
                        </button>
                    </div>
                </div>
            )}
        </div>
    );
};

export default Checkout;
