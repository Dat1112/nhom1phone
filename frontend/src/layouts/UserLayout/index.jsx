// src/layouts/UserLayout/index.jsx

import React, { useState } from "react";
import { Link, Outlet } from "react-router-dom";
import {
  FaBars,
  FaTimes,
  FaShoppingCart,
  FaUser,
  FaSearch,
} from "react-icons/fa";

const UserLayout = () => {
  const [user, setUser] = useState(localStorage.getItem("token"));
  const [search, setSearch] = useState("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLogout = () => {
    localStorage.removeItem("token");
    window.location.reload();
  };

  const toggleMobileMenu = () => {
    setMobileMenuOpen(!mobileMenuOpen);
  };

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Top bar */}
      <div className="bg-gray-800 text-gray-200 px-4 py-1 flex justify-between items-center text-sm">
        <div>Trung tâm CSKH</div>
        <div className="flex items-center space-x-4">
          {!user ? (
            <>
              <Link to="/login" className="hover:text-white transition">
                Đăng nhập
              </Link>
              <Link to="/signup" className="hover:text-white transition">
                Đăng ký
              </Link>
            </>
          ) : (
            <button
              onClick={handleLogout}
              className="hover:text-white transition"
            >
              Đăng xuất
            </button>
          )}
        </div>
      </div>

      {/* Header + nav */}
      <header className="bg-black text-white">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <img
              src="/img/anh1.jpg"
              alt="Logo"
              className="h-10 w-auto object-contain"
            />
            <span className="text-xl font-bold hidden sm:inline">BestShop</span>
          </Link>

          {/* Desktop nav */}
          <nav className="hidden md:flex items-center space-x-6 text-sm font-medium">
            <Link
              to="/"
              className="hover:text-orange-500 transition"
            >
              Trang chủ
            </Link>

            <div className="relative group">
              <span className="cursor-pointer hover:text-orange-500 transition">
                Sản phẩm
              </span>
              <div className="absolute left-0 top-full mt-2 bg-white text-black shadow-lg rounded-md p-4 hidden group-hover:block w-64 z-50">
                <h4 className="font-bold mb-2 text-gray-700">Danh mục</h4>
                <ul className="space-y-1 text-sm">
                  <li>
                    <Link
                      to="/products?category=iphone"
                      className="hover:text-orange-500 transition"
                    >
                      iPhone
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/products?category=samsung"
                      className="hover:text-orange-500 transition"
                    >
                      Samsung
                    </Link>
                  </li>
                  <li>
                    <Link
                      to="/products?category=oppo"
                      className="hover:text-orange-500 transition"
                    >
                      OPPO
                    </Link>
                  </li>
                </ul>
              </div>
            </div>

            <Link
              to="/accessories"
              className="hover:text-orange-500 transition"
            >
              Phụ kiện
            </Link>
            <Link
              to="/news"
              className="hover:text-orange-500 transition"
            >
              Tin tức
            </Link>
            <Link
              to="/promotions"
              className="hover:text-orange-500 transition"
            >
              Khuyến mãi
            </Link>
          </nav>

          {/* Actions: search, cart, user, mobile toggle */}
          <div className="flex items-center space-x-4">
            <div className="hidden md:flex items-center bg-white rounded-md overflow-hidden">
              <input
                type="text"
                placeholder="Tìm sản phẩm..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="px-2 py-1 text-gray-800 outline-none text-sm"
              />
              <button className="px-3 text-gray-600 hover:text-orange-500 transition">
                <FaSearch />
              </button>
            </div>

            <Link
              to="/cart"
              className="relative text-white hover:text-orange-500 transition"
            >
              <FaShoppingCart size={20} />
              <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
                0
              </span>
            </Link>

            {user && (
              <Link
                to="/account"
                className="text-white hover:text-orange-500 transition"
              >
                <FaUser size={20} />
              </Link>
            )}

            {/* Mobile menu button */}
            <button
              className="md:hidden text-white hover:text-orange-500 transition"
              onClick={toggleMobileMenu}
            >
              {mobileMenuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {mobileMenuOpen && (
          <div className="md:hidden bg-black text-white px-4 py-4 space-y-3">
            <Link
              to="/"
              onClick={toggleMobileMenu}
              className="block hover:text-orange-500"
            >
              Trang chủ
            </Link>

            <div>
              <span className="block hover:text-orange-500 cursor-pointer">
                Sản phẩm
              </span>
              <div className="mt-1 pl-4 space-y-1">
                <Link
                  to="/products?category=iphone"
                  onClick={toggleMobileMenu}
                  className="block hover:text-orange-500"
                >
                  iPhone
                </Link>
                <Link
                  to="/products?category=samsung"
                  onClick={toggleMobileMenu}
                  className="block hover:text-orange-500"
                >
                  Samsung
                </Link>
                <Link
                  to="/products?category=oppo"
                  onClick={toggleMobileMenu}
                  className="block hover:text-orange-500"
                >
                  OPPO
                </Link>
              </div>
            </div>

            <Link
              to="/accessories"
              onClick={toggleMobileMenu}
              className="block hover:text-orange-500"
            >
              Phụ kiện
            </Link>
            <Link
              to="/news"
              onClick={toggleMobileMenu}
              className="block hover:text-orange-500"
            >
              Tin tức
            </Link>
            <Link
              to="/promotions"
              onClick={toggleMobileMenu}
              className="block hover:text-orange-500"
            >
              Khuyến mãi
            </Link>

            <div className="pt-2 border-t border-gray-700">
              {!user ? (
                <>
                  <Link
                    to="/login"
                    onClick={toggleMobileMenu}
                    className="block hover:text-orange-500"
                  >
                    Đăng nhập
                  </Link>
                  <Link
                    to="/signup"
                    onClick={toggleMobileMenu}
                    className="block hover:text-orange-500"
                  >
                    Đăng ký
                  </Link>
                </>
              ) : (
                <button
                  onClick={() => {
                    handleLogout();
                    toggleMobileMenu();
                  }}
                  className="block w-full text-left hover:text-orange-500"
                >
                  Đăng xuất
                </button>
              )}
            </div>
          </div>
        )}
      </header>

      {/* Main content */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-gray-200 text-gray-600 text-center py-4 text-sm">
        © 2025 BestShop. All rights reserved.
      </footer>
    </div>
  );
};

export default UserLayout;
