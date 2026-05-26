import React, { useState, useEffect } from 'react';
import { Search, Plus } from 'lucide-react';
import api from '../services/api'; // Import file cấu hình axios đã tạo ở Giai đoạn 1

const filters = ['All', 'Appetizer', 'Beef', 'Chicken', 'Fish', 'Dessert'];

// Dữ liệu mẫu hiển thị tạm trong lúc chờ Backend kết nối thành công
const dummyMenu = [
  { _id: '1', name: 'American Special Salad', price: 13, category: 'Appetizer', imageUrl: 'https://png.pngtree.com/png-clipart/20231019/original/pngtree-gourmet-plate-vegetable-salad-png-image_13369651.png' },
  { _id: '2', name: 'Madura Satai', price: 13, category: 'Beef', imageUrl: 'https://png.pngtree.com/png-clipart/20231016/original/pngtree-sate-madura-with-peanut-sauce-png-image_13322194.png' },
  { _id: '3', name: 'Ramen', price: 13, category: 'Appetizer', imageUrl: 'https://png.pngtree.com/png-clipart/20230927/original/pngtree-ramen-noodle-soup-png-image_13143577.png' },
  { _id: '4', name: 'Egg With Bread', price: 13, category: 'Appetizer', imageUrl: 'https://png.pngtree.com/png-clipart/20231016/original/pngtree-toast-with-fried-egg-png-image_13322195.png' },
];

const MenuSection = () => {
  const [activeFilter, setActiveFilter] = useState('All');
  const [menuItems, setMenuItems] = useState([]);
  const [loading, setLoading] = useState(true);

  // Gọi API lấy menu từ Gateway (Port 3000)
  useEffect(() => {
    const fetchMenu = async () => {
      try {
        // Thay 'DEFAULT_RESTAURANT_ID' bằng ID thật trong MongoDB của bạn
        const response = await api.get('/restaurants/DEFAULT_RESTAURANT_ID/menu');
        setMenuItems(response.data);
      } catch (error) {
        console.error("Lỗi khi gọi API, đang sử dụng dữ liệu mẫu:", error.message);
        setMenuItems(dummyMenu); // Dùng dữ liệu mẫu nếu API lỗi/chưa chạy
      } finally {
        setLoading(false);
      }
    };

    fetchMenu();
  }, []);

  // Xử lý thêm vào giỏ hàng
  const handleAddToCart = (item) => {
    console.log("Chuẩn bị gửi lên order-service:", item);
    alert(`Đã thêm ${item.name} vào giỏ hàng!`);
    // Tại đây bạn có thể dispatch Redux action hoặc gọi API POST /orders sau
  };

  return (
    <section className="mt-20">
      
      {/* 1. Tiêu đề & Bộ lọc */}
      <div className="flex flex-col items-center mb-10">
        <p className="text-primary-green font-bold text-sm mb-2">Menu</p>
        <h2 className="text-3xl font-extrabold text-primary-green mb-8">
          What are you craving of?
        </h2>
        
        <div className="flex items-center gap-4 overflow-x-auto w-full justify-center pb-2">
          {/* Nút Search */}
          <button className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center text-gray-500 hover:border-primary-green transition flex-shrink-0">
            <Search size={16} />
          </button>
          
          {/* Danh sách Filters */}
          {filters.map(filter => (
            <button
              key={filter}
              onClick={() => setActiveFilter(filter)}
              className={`px-6 py-2 rounded-full text-sm font-medium transition-all flex-shrink-0 ${
                activeFilter === filter 
                  ? 'bg-primary-green text-white shadow-md' 
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-primary-green'
              }`}
            >
              {filter}
            </button>
          ))}
        </div>
      </div>

      {/* 2. Bố cục Grid Menu */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 items-start">
        
        {/* Khối bên trái: Today's Promo */}
        <div className="col-span-1 bg-primary-green rounded-3xl p-6 relative overflow-hidden flex flex-col justify-center min-h-[400px]">
          <div className="relative z-10 text-center mt-4">
            <h3 className="text-white text-2xl font-bold mb-2">Today's<br/>Promo</h3>
            <p className="text-gray-300 text-xs px-4">
              Enjoy special promos from us, get several menus for the price of one menu.
            </p>
          </div>
          {/* Hình ảnh Promo */}
          <img 
            src="https://png.pngtree.com/png-clipart/20231019/original/pngtree-gourmet-plate-vegetable-salad-png-image_13369651.png" 
            alt="Promo" 
            className="absolute -bottom-16 left-1/2 transform -translate-x-1/2 w-4/5 z-0 drop-shadow-2xl pointer-events-none"
          />
        </div>

        {/* Khối bên phải: Lưới các MenuItemCard */}
        <div className="col-span-1 lg:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-4">
          {loading ? (
            <div className="col-span-2 text-center py-10 text-gray-500">Đang tải thực đơn...</div>
          ) : (
            menuItems.map(item => (
              // 3. Thiết kế MenuItemCard
              <div key={item._id} className="bg-white rounded-2xl p-4 flex items-center gap-4 shadow-sm hover:shadow-md transition">
                {/* Hình ảnh nhỏ */}
                <div className="w-20 h-20 bg-cream rounded-xl flex items-center justify-center p-2 flex-shrink-0">
                  <img src={item.imageUrl} alt={item.name} className="w-full h-full object-cover scale-125 drop-shadow-md" />
                </div>
                
                {/* Thông tin */}
                <div className="flex-1">
                  <h4 className="font-bold text-primary-green text-sm line-clamp-2 leading-tight mb-1">{item.name}</h4>
                  <p className="font-extrabold text-primary-green">${item.price}</p>
                </div>
                
                {/* Nút thêm vào giỏ */}
                <button 
                  onClick={() => handleAddToCart(item)}
                  className="w-10 h-10 rounded-full bg-primary-green text-white flex items-center justify-center flex-shrink-0 hover:bg-accent-yellow transition shadow-md"
                >
                  <Plus size={18} />
                </button>
              </div>
            ))
          )}
        </div>

      </div>
    </section>
  );
};

export default MenuSection;