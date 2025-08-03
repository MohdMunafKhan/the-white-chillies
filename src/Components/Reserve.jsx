import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../App.css"
import tableImg from "../assets/restro-img.jpg";

const Reserve = () => {
  const navigate = useNavigate();
  const [showPopup, setShowPopup] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setShowPopup(true);
    e.target.reset();
    setTimeout(() => setShowPopup(false), 4000);
  };

  return (
    <div className="min-h-screen bg-gray-200 flex flex-col items-center justify-center pt-20 pb-20 px-5 animate-fadeIn">
      <h1 className="text-4xl font-bold text-center text-red-600 mb-6">
        Reserve Your Table
      </h1>

      <button
        className="mb-6 bg-red-600 hover:bg-red-700 text-white px-4 py-2 rounded transition-all duration-400 cursor-pointer"
        onClick={() => navigate("/")}
      >← Back to Home</button>

      <div className="flex flex-col md:flex-row justify-center items-center gap-8 px-4 py-10">
        <div className="md:w-1/2 w-full flex justify-center table-img">
          <img
            src={tableImg}
            alt="Reservation"
            className="rounded-lg shadow-lg object-cover w-full max-w-md"
          />
        </div>

        <div className="w-full max-w-lg bg-white shadow-md rounded-lg p-6">
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              type="text"
              placeholder="Name"
              required
              className="w-full border border-gray-300 p-3 rounded"
            />
            <input
              type="tel"
              placeholder="Phone"
              required
              className="w-full border border-gray-300 p-3 rounded"
            />
            <input
              type="email"
              placeholder="Email"
              required
              className="w-full border border-gray-300 p-3 rounded"
            />
            <input
              type="number"
              placeholder="Number of Guests"
              min="1"
              required
              className="w-full border border-gray-300 p-3 rounded"
            />
            <input
              type="date"
              required
              className="w-full border border-gray-300 p-3 rounded"
            />
            <input
              type="time"
              required
              className="w-full border border-gray-300 p-3 rounded"
            />
            <textarea
              placeholder="Special Requests (optional)"
              rows="3"
              className="w-full border border-gray-300 p-3 rounded"
            ></textarea>

            <button
              type="submit"
              className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded text-lg transition-all duration-400 cursor-pointer"
            >Reserve Now</button>
          </form>
        </div>
      </div>

      {showPopup && (
        <div className="mt-6 bg-green-100 border border-green-400 text-green-800 px-6 py-4 rounded shadow-md animate-fadeIn">
          🎉 Your table has been reserved successfully!
        </div>
      )}
    </div>
  );
};

export default Reserve;
