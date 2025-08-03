import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Contact = () => {
    const navigate = useNavigate();
    const [showPopup, setShowPopup] = useState(false);

    const handleSubmit = (e) => {
        e.preventDefault();
        setShowPopup(true);
        e.target.reset();

        setTimeout(() => setShowPopup(false), 4000);
    };

    return (
        <div className="min-h-screen flex flex-col items-center justify-center px-6 bg-gray-100 pt-20 pb-20 contact animate-fadeIn">
            <h1 className="text-4xl font-bold text-white mb-6 text-center">
                Contact & Feedback
            </h1>

            <button
                onClick={() => navigate("/")}
                className="mb-6 bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition-all duration-400 cursor-pointer"
            >
                ← Back to Home
            </button>

            <div className="w-full max-w-xl bg-white p-8 rounded shadow-md">
                <form onSubmit={handleSubmit} className="space-y-4">
                    <input
                        type="text"
                        placeholder="Your Name"
                        required
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                    />
                    <input
                        type="email"
                        placeholder="Your Email"
                        required
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                    />
                    <input
                        type="tel"
                        placeholder="Phone Number"
                        required
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                    />
                    <textarea
                        placeholder="Your Message / Feedback"
                        rows="4"
                        required
                        className="w-full p-3 border border-gray-300 rounded focus:outline-none focus:ring-2 focus:ring-red-400"
                    ></textarea>

                    <button
                        type="submit"
                        className="w-full bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition-all duration-400 cursor-pointer"
                    >
                        Submit Feedback
                    </button>
                </form>
            </div>

            {showPopup && (
                <div className="mt-6 bg-green-100 border border-green-400 text-green-800 px-6 py-4 rounded shadow animate-fadeIn">
                    ✅ Thank you for your feedback! We'll get back to you shortly.
                </div>
            )}
        </div>
    );
};

export default Contact;
