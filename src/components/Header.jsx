
import React, { useContext } from 'react';
import { Flame, Search, ShoppingBag, User, LogOut } from 'lucide-react';
import { AppContext } from '../context/AppContext';
const Header = () => {
    const { cartCount, setIsAuthModalOpen, setIsCartModalOpen, token, setToken } = useContext(AppContext);

  const handleLogout = () => {
    localStorage.removeItem('token');
    setToken(null);
  };
  return (
    <header className="flex justify-between items-center py-6 px-12">
      
      {/* 1. Logo (Trái) */}
      <div className="flex items-center cursor-pointer">
        {/* Icon ngọn lửa với nền vàng mô phỏng logo */}
        <div className="bg-accent-yellow p-1.5 rounded-full text-white">
          <Flame size={20} className="fill-current text-white" strokeWidth={1.5} />
        </div>
        <span className="font-bold text-2xl ml-2 tracking-tight">Nearfood</span>
      </div>

      {/* 2. Navigation (Giữa) */}
      <nav>
        <ul className="flex items-center gap-10 font-medium text-sm">
          {/* Home được highlight mặc định */}
          <li className="cursor-pointer hover:text-accent-yellow transition-colors">
            Home
          </li>
          <li className="cursor-pointer hover:text-accent-yellow transition-colors text-gray-500">
            Menu
          </li>
          <li className="cursor-pointer hover:text-accent-yellow transition-colors text-gray-500">
            Service
          </li>
          <li className="cursor-pointer hover:text-accent-yellow transition-colors text-gray-500">
            Contact us
          </li>
        </ul>
      </nav>

      <div className="flex items-center gap-6">
        <button className="hover:text-accent-yellow transition-colors"><Search size={20} /></button>
        
        {/* Nút Giỏ hàng */}
        <button onClick={() => setIsCartModalOpen(true)} className="hover:text-accent-yellow transition-colors relative">
          <ShoppingBag size={20} />
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-accent-red text-white text-[10px] font-bold w-4 h-4 flex items-center justify-center rounded-full border border-cream">
              {cartCount}
            </span>
          )}
        </button>
        
        {/* User / Đăng xuất */}
        {token ? (
          <button onClick={handleLogout} title="Logout" className="text-accent-red hover:text-red-700 transition-colors">
            <LogOut size={20} />
          </button>
        ) : (
          <button onClick={() => setIsAuthModalOpen(true)} className="hover:text-accent-yellow transition-colors">
            <User size={20} />
          </button>
        )}
      </div>

    </header>
  );
};

export default Header;