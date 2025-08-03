import { createContext, useContext, useState } from 'react';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([]);

  const addToCart = (dish) => {
    const existingItem = cartItems.find((item) => item.name === dish.name);
    if (existingItem) {
      setCartItems(
        cartItems.map((item) =>
          item.name === dish.name
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      );
    } else {
      setCartItems([...cartItems, { ...dish, quantity: 1 }]);
    }
  };

  const removeFromCart = (dishName) => {
    const existingItem = cartItems.find((item) => item.name === dishName);
    if (existingItem.quantity === 1) {
      setCartItems(cartItems.filter((item) => item.name !== dishName));
    } else {
      setCartItems(
        cartItems.map((item) =>
          item.name === dishName
            ? { ...item, quantity: item.quantity - 1 }
            : item
        )
      );
    }
  };

  const getTotalItems = () =>
    cartItems.reduce((total, item) => total + item.quantity, 0);

  const getTotalPrice = () =>
    cartItems.reduce((total, item) => total + item.quantity * item.price, 0);

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, removeFromCart, getTotalItems, getTotalPrice }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
