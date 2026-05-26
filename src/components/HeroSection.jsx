import React from 'react';
import { ArrowRight, Play, ArrowLeft } from 'lucide-react';

const HeroSection = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-8 items-center">
      
      {/* 1. CỘT TRÁI: Nội dung & Kêu gọi hành động */}
      <div className="flex flex-col gap-6">
        
        {/* Heading với chữ #One được highlight bằng nền vàng hơi nghiêng */}
        <h1 className="text-5xl lg:text-7xl font-bold leading-tight text-primary-green">
          The Number{' '}
          <span className="inline-block relative">
            <span className="absolute inset-0 bg-accent-yellow transform -skew-x-12 -z-10 top-2 bottom-1 -left-2 -right-2"></span>
            <span className="relative z-10">#One</span>
          </span>
          <br />
          Choice Your
          <br />
          Hunger Solution
        </h1>

        {/* Mô tả */}
        <p className="text-gray-500 text-sm max-w-md font-medium leading-relaxed">
          The number one restaurant you are looking for to quench your hunger 
          or just want to taste delicious things.
        </p>

        {/* Cụm Nút bấm */}
        <div className="flex items-center gap-6 mt-2">
          <button className="bg-primary-green text-white px-8 py-3.5 rounded-full flex items-center gap-2 font-medium hover:bg-opacity-90 transition shadow-lg">
            Order <ArrowRight size={18} />
          </button>
          
          <button className="flex items-center gap-3 font-medium hover:text-accent-yellow transition group">
            <div className="w-12 h-12 rounded-full border border-gray-300 flex items-center justify-center group-hover:border-accent-yellow transition">
              <Play size={18} className="fill-current" />
            </div>
            How to order
          </button>
        </div>

        {/* Review Chef */}
        <div className="mt-8 flex gap-4 items-start max-w-md">
          {/* Bạn có thể thay bằng link ảnh thật */}
          <img 
            src="https://i.pravatar.cc/150?img=11" 
            alt="Arnold Pramono" 
            className="w-14 h-14 rounded-full object-cover border-2 border-accent-yellow"
          />
          <div>
            <h4 className="font-bold text-lg text-primary-green">Arnold Pramono</h4>
            <p className="text-gray-500 text-xs mb-2">Chef</p>
            <p className="text-xs text-gray-500 italic relative">
              "This restaurant passed my quality test. There's no doubt about the taste. 100% recommended."
              {/* Chữ ký giả lập bằng font cursive (nếu không có ảnh chữ ký) */}
              <span className="block mt-2 font-serif text-lg text-gray-400 opacity-60 transform -rotate-6">
                Arnold P.
              </span>
            </p>
          </div>
        </div>
      </div>

      {/* 2. CỘT PHẢI: Khối hình ảnh món ăn */}
      {/* Container có padding để chứa phần ảnh bị tràn viền */}
      <div className="relative py-10 lg:pl-10">
        
        {/* Khối nền vàng bo góc lớn */}
        <div className="bg-accent-yellow rounded-[40px] p-8 h-[500px] flex flex-col justify-between relative w-full lg:w-11/12 ml-auto">
          
          {/* Header trong khối vàng */}
          <div className="flex justify-between items-start z-20">
            <div>
              <p className="text-sm font-medium text-primary-green mb-1">Today's Choice</p>
              <h3 className="text-3xl font-bold text-primary-green max-w-[150px] leading-tight">
                American Special Salad
              </h3>
            </div>
            {/* Carousel Controls */}
            <div className="flex gap-2">
              <button className="w-10 h-10 rounded-full border border-primary-green flex items-center justify-center text-primary-green hover:bg-primary-green hover:text-white transition">
                <ArrowLeft size={18} />
              </button>
              <button className="w-10 h-10 rounded-full border border-primary-green flex items-center justify-center text-primary-green hover:bg-primary-green hover:text-white transition">
                <ArrowRight size={18} />
              </button>
            </div>
          </div>

          {/* Nút Explore Menu ở dưới cùng */}
          <div className="z-20 flex justify-center mb-4">
            <button className="border-2 border-primary-green text-primary-green rounded-full px-8 py-2.5 font-bold hover:bg-primary-green hover:text-white transition">
              Explore Menu
            </button>
          </div>

        </div>

        {/* Hình ảnh đĩa thức ăn (Position Absolute để nổi lên trên khối vàng) */}
        {/* LƯU Ý: Để đẹp nhất, bạn cần 1 ảnh đĩa thức ăn định dạng PNG (đã tách nền). Ở đây tôi dùng ảnh minh họa */}
        <img 
          src="https://png.pngtree.com/png-clipart/20231019/original/pngtree-gourmet-plate-vegetable-salad-png-image_13369651.png" 
          alt="Salad Plate" 
          className="absolute top-1/2 left-0 transform -translate-y-1/2 w-[120%] max-w-none z-10 drop-shadow-2xl scale-110 lg:-ml-12 pointer-events-none"
        />

        {/* Badge nổi (Extra Mayonnaise) */}
        <div className="absolute top-1/2 right-4 z-20 bg-white/90 backdrop-blur-sm rounded-full py-2 px-4 shadow-lg flex items-center gap-2 transform -translate-y-12">
          <div className="w-8 h-8 bg-gray-200 rounded-full flex-shrink-0 border border-white">
            <img src="https://cdn-icons-png.flaticon.com/512/2454/2454269.png" alt="Mayo" className="w-full h-full p-1" />
          </div>
          <div>
            <p className="text-xs font-bold text-primary-green">Extra Mayo</p>
            <p className="text-[10px] text-gray-500">+$0.5</p>
          </div>
        </div>

      </div>
    </section>
  );
};

export default HeroSection;