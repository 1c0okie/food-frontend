// src/context/AppContext.jsx
import React, { createContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [cart, setCart] = useState([]);
  const [token, setToken] = useState(localStorage.getItem('token') || null);
  
  // State quản lý hiển thị Modal
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCartModalOpen, setIsCartModalOpen] = useState(false);

  // Thêm vào giỏ hàng
  const addToCart = (item) => {
    setCart(prev => {
      const existing = prev.find(i => i._id === item._id);
      if (existing) {
        return prev.map(i => i._id === item._id ? { ...i, quantity: i.quantity + 1 } : i);
      }
      return [...prev, { ...item, quantity: 1 }];
    });
  };

  // Tổng số lượng item trong giỏ
  const cartCount = cart.reduce((total, item) => total + item.quantity, 0);

  // Tổng tiền
  const cartTotal = cart.reduce((total, item) => total + (item.price * item.quantity), 0);

  // Xóa giỏ hàng (sau khi checkout thành công)
  const clearCart = () => setCart([]);

  return (
    <AppContext.Provider value={{
      cart, addToCart, cartCount, cartTotal, clearCart,
      token, setToken,
      isAuthModalOpen, setIsAuthModalOpen,
      isCartModalOpen, setIsCartModalOpen
    }}>
      {children}
    </AppContext.Provider>
  );
};