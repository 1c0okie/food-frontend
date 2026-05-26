// src/components/CartModal.jsx
import React, { useContext, useState } from 'react';
import { AppContext } from '../context/AppContext';
import { X, Trash2 } from 'lucide-react';
import api from '../services/api';

const CartModal = () => {
  const { isCartModalOpen, setIsCartModalOpen, cart, cartTotal, clearCart, token, setIsAuthModalOpen } = useContext(AppContext);
  const [isOrdering, setIsOrdering] = useState(false);

  if (!isCartModalOpen) return null;

  const handleCheckout = async () => {
    if (!token) {
      alert("Vui lòng đăng nhập trước khi đặt hàng!");
      setIsCartModalOpen(false);
      setIsAuthModalOpen(true);
      return;
    }

    if (cart.length === 0) return alert("Giỏ hàng trống!");

    setIsOrdering(true);
    try {
      // Chuẩn bị payload chuẩn bị gửi xuống Order Service
      const payload = {
        restaurantId: cart[0].restaurantId || 'DEFAULT_REST_ID', // Tuỳ thuộc data của bạn
        items: cart.map(item => ({
          menuItemId: item._id,
          name: item.name,
          quantity: item.quantity,
          price: item.price
        })),
        totalAmount: cartTotal,
        deliveryAddress: "123 Default Street", // Cần UI nhập địa chỉ thực tế sau
      };

      // api.js (axios) đã tự động gắn Token vào header nhờ interceptor cài ở Giai đoạn 1
      await api.post('/orders', payload);
      
      alert("Đặt hàng thành công! Đơn hàng đã được chuyển tới nhà hàng.");
      // LÚC NÀY: Backend Kafka của bạn đã nhận ORDER_CREATED và trừ stock tự động!
      
      clearCart();
      setIsCartModalOpen(false);
    } catch (error) {
      alert("Có lỗi xảy ra khi đặt hàng.");
      console.error(error);
    } finally {
      setIsOrdering(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center backdrop-blur-sm">
      <div className="bg-white rounded-2xl p-8 w-full max-w-lg relative max-h-[80vh] flex flex-col">
        <button onClick={() => setIsCartModalOpen(false)} className="absolute top-4 right-4 text-gray-400 hover:text-accent-red">
          <X size={24} />
        </button>
        
        <h2 className="text-2xl font-bold text-primary-green mb-6">Your Cart</h2>
        
        <div className="overflow-y-auto flex-1 pr-2">
          {cart.length === 0 ? (
            <p className="text-center text-gray-500 py-10">Giỏ hàng của bạn đang trống.</p>
          ) : (
            cart.map(item => (
              <div key={item._id} className="flex justify-between items-center mb-4 border-b pb-2">
                <div>
                  <p className="font-bold text-sm text-primary-green">{item.name}</p>
                  <p className="text-xs text-gray-500">${item.price} x {item.quantity}</p>
                </div>
                <p className="font-bold text-primary-green">${item.price * item.quantity}</p>
              </div>
            ))
          )}
        </div>

        {cart.length > 0 && (
          <div className="mt-6 border-t pt-4">
            <div className="flex justify-between items-center mb-4">
              <span className="font-bold text-gray-500">Total:</span>
              <span className="font-extrabold text-xl text-primary-green">${cartTotal}</span>
            </div>
            <button 
              onClick={handleCheckout} disabled={isOrdering}
              className="w-full bg-accent-yellow text-primary-green font-extrabold text-lg rounded-xl py-4 hover:bg-opacity-90 transition disabled:bg-gray-300"
            >
              {isOrdering ? 'Processing...' : 'Checkout ->'}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartModal;