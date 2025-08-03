import { useCart } from '../CartContext';
import "../App.css";
import { useNavigate } from 'react-router-dom';


const Cart = () => {
    const { cartItems, removeFromCart, addToCart, getTotalPrice } = useCart();
    const navigate = useNavigate();

    return (
        <div className="px-8 pt-20 pb-15 animate-fadeIn bg-gray-200">
            <h2 className="text-3xl font-bold mb-6 text-center text-red-600">🛒 Your Cart</h2>

            {cartItems.length === 0 ? (
                <p className="text-center text-gray-600">Your cart is currently empty.</p>
            ) : (
                <div className="max-w-3xl mx-auto">
                    {cartItems.map((item) => (
                        <div key={item.name} className="flex justify-between items-center border-b py-4">
                            <div>
                                <h3 className="text-lg font-semibold">{item.name}</h3>
                                <p>₹{item.price} x {item.quantity} = ₹{item.price * item.quantity}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <button
                                    className="bg-red-500 text-white px-2 py-1 rounded hover:bg-red-600 transition-all duration-400 cursor-pointer"
                                    onClick={() => removeFromCart(item.name)}
                                >
                                    -
                                </button>
                                <span>{item.quantity}</span>
                                <button
                                    className="bg-green-600 text-white px-2 py-1 rounded hover:bg-green-700 transition-all duration-400 cursor-pointer"
                                    onClick={() => addToCart(item)}
                                >
                                    +
                                </button>
                            </div>
                        </div>
                    ))}

                    <div className="mt-6 text-right">
                        <h3 className="text-xl font-bold">Total: ₹{getTotalPrice()}</h3>
                        <button onClick={() => navigate('/checkout')} className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition-all duration-400 cursor-pointer">
                            Proceed to Checkout
                        </button>

                    </div>
                </div>
            )}
        </div>
    );
};

export default Cart;
