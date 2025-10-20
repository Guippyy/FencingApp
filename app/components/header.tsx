import React from "react";
import { GlobeIcon, PersonIcon } from "@radix-ui/react-icons";
import './header.css';

const Header = () => {
  return (
    <nav className="fixed top-0 z-50 w-full bg-black border-b border-gray-800">
      <div className="max-w-[2520px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 gap-3 md:gap-0">
          {/* Logo */}
          <div className="flex-shrink-0">
            <span className="text-white text-xl font-bold">LOGO</span>
          </div>

          {/* Center nav */}
          <div className="hidden md:flex md:items-center md:space-x-8">
            <a
              href="#"
              className="text-sm font-medium text-white hover:text-gray-300"
            >
              Products
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-300 hover:text-white"
            >
              Solutions
            </a>
            <a
              href="#"
              className="text-sm font-medium text-gray-300 hover:text-white"
            >
              Resources
            </a>
          </div>

          {/* Right section */}
          <div className="flex items-center gap-2 md:gap-4">
            <button
              className="hidden md:flex text-sm font-medium text-gray-300 hover:text-white hover:bg-gray-800"
            >
              Contact Sales
            </button>
            <button
              className="text-gray-300 hover:text-white hover:bg-gray-800"
            >
              <GlobeIcon className="h-4 w-4" />
            </button>    
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Header;
