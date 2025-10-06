import React from "react";
import { Link } from "react-router-dom";
import { useSelector } from "react-redux";

const Navbar = () => {
  const { cart } = useSelector((state) => state.products);

  return (
    <div>
      <header className="border-b">
        <div className="mx-auto max-w-7xl px-4 py-4 flex items-center justify-between">
          <div className="flex items-center gap-2">
            
            <div className="h-8 w-8 rounded-full bg-black" />
            <Link to="/">
              <span className="text-xl font-semibold">ShopSwift</span>
            </Link>
          </div>
          <nav className="hidden md:flex items-center gap-6 text-sm">
            <a className="hover:text-gray-600" href="#features">
              Features
            </a>
            <a className="hover:text-gray-600" href="#collections">
              Collections
            </a>
            <a className="hover:text-gray-600" href="#contact">
              Contact
            </a>
          </nav>
          <div className="flex items-center gap-3">
            <Link to="/cart" className="relative">
              <span className="sr-only">Cart</span>
              <svg className="h-6 w-6 text-gray-600 hover:text-gray-900" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 01-2 2H9a2 2 0 01-2-2v-6m8 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01" />
              </svg>
              {cart.totalQuantity > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {cart.totalQuantity}
                </span>
              )}
            </Link>
            <button className="rounded-md bg-black px-4 py-2 text-white text-sm hover:bg-gray-800">
              Sign in
            </button>
          </div>
        </div>
      </header>
    </div>
  );
};

export default Navbar;
