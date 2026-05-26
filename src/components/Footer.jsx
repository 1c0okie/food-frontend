import React from 'react';
import { Flame } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="border-t border-gray-200 pt-10 pb-6 mt-10">
      <div className="max-w-7xl mx-auto px-12 flex flex-col md:flex-row justify-between items-center gap-6">
        
        {/* Logo */}
        <div className="flex items-center">
          <div className="bg-accent-yellow p-1.5 rounded-full text-white">
            <Flame size={18} className="fill-current text-white" strokeWidth={1.5} />
          </div>
          <span className="font-bold text-xl ml-2 tracking-tight text-primary-green">Nearfood</span>
        </div>

        {/* Links */}
        <ul className="flex flex-wrap justify-center gap-6 text-sm font-medium text-gray-500">
          <li className="cursor-pointer hover:text-primary-green transition">Privacy Policy</li>
          <li className="cursor-pointer hover:text-primary-green transition">Terms of Service</li>
          <li className="cursor-pointer hover:text-primary-green transition">FAQ</li>
        </ul>

        {/* Copyright */}
        <p className="text-xs text-gray-400">
          © 2026 Nearfood Microservices. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;