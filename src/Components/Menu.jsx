// components/Menu.jsx
import React, { useState } from 'react';
import { useCart } from '../CartContext';
import '../App.css'; // Optional: for extra custom styles

const dishes = [
    { name: 'Butter Chicken', price: 250, category: 'Non-Veg' },
    { name: 'Paneer Tikka', price: 200, category: 'Veg' },
    { name: 'Veg Manchurian', price: 180, category: 'Chinese' },
    { name: 'Chicken Hakka Noodles', price: 220, category: 'Chinese' },
    { name: 'Pasta Alfredo', price: 240, category: 'Continental' },
    { name: 'French Fries', price: 120, category: 'Snacks' },
    { name: 'Cold Coffee', price: 100, category: 'Drinks' },
    { name: 'Vanilla Ice Cream', price: 90, category: 'Ice Cream' },
    { name: 'Gulab Jamun', price: 80, category: 'Sweets' },
    { name: 'Chicken Biryani', price: 280, category: 'Non-Veg' },
    { name: 'Tandoori Chicken', price: 220, category: 'Non-Veg' },
    { name: 'Mutton Rogan Josh', price: 320, category: 'Non-Veg' },
    { name: 'Fish Fry', price: 230, category: 'Non-Veg' },
    { name: 'Chicken Korma', price: 260, category: 'Non-Veg' },
    { name: 'Egg Curry', price: 180, category: 'Non-Veg' },
    { name: 'Veg Biryani', price: 180, category: 'Veg' },
    { name: 'Dal Makhani', price: 160, category: 'Veg' },
    { name: 'Shahi Paneer', price: 210, category: 'Veg' },
    { name: 'Chole Bhature', price: 100, category: 'Veg' },
    { name: 'Mix Veg Curry', price: 170, category: 'Veg' },
    { name: 'Palak Paneer', price: 200, category: 'Veg' },
    { name: 'Chilli Paneer', price: 190, category: 'Chinese' },
    { name: 'Chicken Fried Rice', price: 200, category: 'Chinese' },
    { name: 'Spring Rolls', price: 150, category: 'Chinese' },
    { name: 'Schezwan Noodles', price: 210, category: 'Chinese' },
    { name: 'Gobi Manchurian', price: 170, category: 'Chinese' },
    { name: 'Veg Lasagna', price: 260, category: 'Continental' },
    { name: 'Grilled Chicken', price: 280, category: 'Continental' },
    { name: 'Cheese Garlic Bread', price: 120, category: 'Continental' },
    { name: 'Chicken Steak', price: 300, category: 'Continental' },
    { name: 'Veg Burger', price: 150, category: 'Continental' },
    { name: 'BBQ Chicken Pizza', price: 320, category: 'Continental' },
    { name: 'Samosa', price: 30, category: 'Snacks' },
    { name: 'Veg Cutlet', price: 60, category: 'Snacks' },
    { name: 'Aloo Tikki', price: 50, category: 'Snacks' },
    { name: 'Cheese Balls', price: 90, category: 'Snacks' },
    { name: 'Dhokla', price: 80, category: 'Snacks' },
    { name: 'Kachori', price: 40, category: 'Snacks' },
    { name: 'Masala Chai', price: 40, category: 'Drinks' },
    { name: 'Lemon Soda', price: 60, category: 'Drinks' },
    { name: 'Mango Shake', price: 90, category: 'Drinks' },
    { name: 'Lassi', price: 70, category: 'Drinks' },
    { name: 'Virgin Mojito', price: 110, category: 'Drinks' },
    { name: 'Sweet Lime Juice', price: 80, category: 'Drinks' },
    { name: 'Chocolate Sundae', price: 120, category: 'Ice Cream' },
    { name: 'Strawberry Scoop', price: 100, category: 'Ice Cream' },
    { name: 'Butterscotch Cone', price: 110, category: 'Ice Cream' },
    { name: 'Mango Ice Cream', price: 90, category: 'Ice Cream' },
    { name: 'Kulfi', price: 80, category: 'Ice Cream' },
    { name: 'Oreo Blast', price: 130, category: 'Ice Cream' },
    { name: 'Rasgulla', price: 70, category: 'Sweets' },
    { name: 'Jalebi', price: 60, category: 'Sweets' },
    { name: 'Rasmalai', price: 90, category: 'Sweets' },
    { name: 'Kheer', price: 80, category: 'Sweets' },
    { name: 'Gajar Ka Halwa', price: 100, category: 'Sweets' },
    { name: 'Malpua', price: 90, category: 'Sweets' },

];

const categories = ['All', 'Non-Veg', 'Veg', 'Chinese', 'Continental', 'Snacks', 'Drinks', 'Ice Cream', 'Sweets'];

const Menu = () => {
    const [selectedCategory, setSelectedCategory] = useState('All');
    const { addToCart, removeFromCart, cartItems } = useCart();

    const filteredDishes = selectedCategory === 'All'
        ? dishes
        : dishes.filter(dish => dish.category === selectedCategory);

    const getQuantity = (dishName) => {
        const item = cartItems.find(item => item.name === dishName);
        return item ? item.quantity : 0;
    };

    return (
        <div className="px-10 pt-20 pb-15 bg-gray-200 animate-fadeIn">
            <h2 className="text-3xl font-bold text-center mb-6 text-red-600">Our Menu</h2>
            <div className="flex flex-wrap gap-2 justify-center mb-6">
                {categories.map(cat => (
                    <button
                        key={cat}
                        onClick={() => setSelectedCategory(cat)}
                        className={`px-4 py-2 border rounded-full text-sm font-medium transition-all ${selectedCategory === cat ? 'bg-red-600 text-white' : 'bg-gray-200 text-gray-800 hover:bg-gray-300 cursor-pointer'
                            }`}
                    >
                        {cat}
                    </button>
                ))}
            </div>


            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                {filteredDishes.map((dish, index) => (
                    <div key={index} className="border bg-gray-100 rounded shadow-lg p-4 flex flex-col items-center transition-all hover:scale-[1.02]">
                        <h3 className="text-xl font-semibold mb-1">{dish.name}</h3>
                        <p className="text-gray-600 mb-2">₹{dish.price}</p>

                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">
                            <button
                                onClick={() => removeFromCart(dish.name)}
                                className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 transition-all duration-400 cursor-pointer"
                            >
                                −
                            </button>
                            <span>{getQuantity(dish.name)}</span>
                            <button
                                onClick={() => addToCart(dish)}
                                className="bg-green-500 text-white px-3 py-1 rounded hover:bg-green-600 transition-all duration-400 cursor-pointer"
                            >
                                ＋
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
};

export default Menu;
