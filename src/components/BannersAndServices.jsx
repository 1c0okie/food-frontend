import React from 'react';

const BannersAndServices = () => {
  return (
    <section className="grid grid-cols-1 lg:grid-cols-2 gap-12 mt-16 items-start">
      
      {/* ========================================== */}
      {/* 1. KHỐI BANNERS (BÊN TRÁI)                 */}
      {/* ========================================== */}
      <div className="grid grid-cols-2 gap-4">
        
        {/* Card 1: Burger (Chiếm 1 cột, 2 hàng) */}
        <div className="col-span-1 row-span-2 bg-primary-green rounded-[30px] p-6 relative overflow-hidden flex flex-col justify-between min-h-[350px]">
          <div className="relative z-10 text-center mt-2">
            <p className="text-accent-yellow font-bold text-sm tracking-widest uppercase mb-1">
              Friday Special
            </p>
            <h3 className="text-white text-3xl font-extrabold leading-tight">
              Tasty Burger
            </h3>
          </div>
          
          {/* Ảnh Burger */}
          <img 
            src="https://png.pngtree.com/png-clipart/20221001/ourmid/pngtree-fast-food-big-ham-burger-png-image_6244235.png" 
            alt="Tasty Burger" 
            className="absolute -bottom-8 -left-4 w-[130%] max-w-none z-0 scale-110 drop-shadow-2xl pointer-events-none"
          />
          
          {/* Badge 50% OFF */}
          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-accent-yellow text-primary-green font-bold px-6 py-2 rounded-full text-xl z-20 whitespace-nowrap shadow-lg">
            50% OFF
          </div>
        </div>

        {/* Cột chứa 2 Card nhỏ (Location & Delivery) xếp dọc */}
        <div className="col-span-1 flex flex-col gap-4">
          
          {/* Card 2: Vị trí (Location) */}
          <div className="bg-[#F6E9CD] rounded-[24px] p-5 h-full relative overflow-hidden flex flex-col justify-center">
            <h4 className="text-primary-green font-bold text-lg leading-snug relative z-10 w-3/4">
              We're going to landing in Yogyakarta & Surabaya
            </h4>
            {/* Ảnh minh họa (Tượng đài/Xe máy) */}
            <img 
              src="https://cdn-icons-png.flaticon.com/512/3448/3448400.png" 
              alt="Location" 
              className="absolute -bottom-4 -right-4 w-28 opacity-90 z-0 pointer-events-none"
            />
          </div>

          {/* Card 3: Free Delivery */}
          <div className="bg-accent-red rounded-[24px] p-5 h-full relative overflow-hidden flex items-center">
            <div className="relative z-10">
              <p className="text-white/80 text-[10px] font-bold uppercase tracking-wider mb-0.5">
                New Customer Special
              </p>
              <h4 className="text-accent-yellow font-extrabold text-2xl leading-none mb-2">
                Free<br/>Delivery
              </h4>
              <div className="bg-accent-yellow text-primary-green text-[9px] font-bold px-2 py-1 rounded inline-block">
                PROMO CODE : FREEDELY2022
              </div>
            </div>
            {/* Ảnh Shipper */}
            <img 
              src="https://cdn-icons-png.flaticon.com/512/4346/4346083.png" 
              alt="Delivery" 
              className="absolute -bottom-2 -right-2 w-24 drop-shadow-md pointer-events-none"
            />
          </div>

        </div>
      </div>

      {/* ========================================== */}
      {/* 2. KHỐI SERVICES (BÊN PHẢI)                */}
      {/* ========================================== */}
      <div className="flex flex-col pt-4 lg:pl-10">
        
        {/* Tiêu đề */}
        <div className="text-center mb-10">
          <p className="text-primary-green font-bold text-sm mb-2">Service</p>
          <h2 className="text-3xl font-extrabold text-primary-green mb-4">
            What We Serve Besides<br/>Delicious Food
          </h2>
          <p className="text-gray-500 text-xs font-medium max-w-md mx-auto leading-relaxed">
            Our creative, elevated food and beverage program combines satisfying staples with imaginative twists. From boozy brunches and happy hours to family dinners, special occasions and everything in between.
          </p>
        </div>

        {/* Lưới 4 Icon Services */}
        <div className="grid grid-cols-4 gap-4 mt-2">
          
          {/* Mục 1: Fast Delivery */}
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-20 h-20 rounded-full bg-red-100 overflow-hidden border-4 border-white shadow-md">
              <img src="https://img.freepik.com/free-photo/delivery-concept-handsome-african-american-delivery-man-carrying-package-box-grocery-food-drink-from-store-isolated-grey-studio-background-copy-space_1258-1227.jpg" alt="Fast Delivery" className="w-full h-full object-cover" />
            </div>
            <p className="font-bold text-primary-green text-xs">Fast Delivery</p>
          </div>

          {/* Mục 2: Easy to Order */}
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-20 h-20 rounded-full bg-green-100 overflow-hidden border-4 border-white shadow-md">
              <img src="https://img.freepik.com/free-photo/cheerful-woman-using-mobile-phone_171337-14227.jpg" alt="Easy to Order" className="w-full h-full object-cover" />
            </div>
            <p className="font-bold text-primary-green text-xs">Easy to Order</p>
          </div>

          {/* Mục 3: Fresh Ingredients */}
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-20 h-20 rounded-full bg-yellow-100 overflow-hidden border-4 border-white shadow-md">
              <img src="https://img.freepik.com/free-photo/healthy-vegetables-wooden-table_1150-38014.jpg" alt="Fresh Ingredients" className="w-full h-full object-cover" />
            </div>
            <p className="font-bold text-primary-green text-xs">Fresh Ingredients</p>
          </div>

          {/* Mục 4: Affordable Price */}
          <div className="flex flex-col items-center text-center gap-3">
            <div className="w-20 h-20 rounded-full bg-blue-100 overflow-hidden border-4 border-white shadow-md">
              <img src="https://img.freepik.com/free-photo/young-beautiful-woman-holding-credit-card_171337-2346.jpg" alt="Affordable Price" className="w-full h-full object-cover" />
            </div>
            <p className="font-bold text-primary-green text-xs">Affordable Price</p>
          </div>

        </div>

      </div>

    </section>
  );
};

export default BannersAndServices;