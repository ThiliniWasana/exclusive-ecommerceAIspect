import { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import {
  FiSearch,
  FiHeart,
  FiShoppingCart,
  FiUser,
  FiMenu,
  FiX,
} from "react-icons/fi";
import {
  AiOutlineUser,
  AiOutlineShoppingCart,
  AiOutlineHeart,
  AiOutlineLogout,
} from "react-icons/ai";
import { useAuth } from "../context/AuthContext";
import { useWishlist } from "../context/WishlistContext";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const { user, logout } = useAuth();
  const { wishlist } = useWishlist(); // ← this line
  const navigate = useNavigate();
  const dropdownRef = useRef(null);
  const { cartCount } = useCart();

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleLogout = () => {
    logout();
    setDropdownOpen(false);
    navigate("/");
  };

  return (
    <>
      {/* Announcement bar */}
      <div className="bg-black text-white text-center text-sm py-2 px-4">
        Summer Sale For All Swim Suits And Free Express Delivery – OFF 50%!{" "}
        <a href="#" className="underline font-semibold ml-1">
          ShopNow
        </a>
        <span className="absolute right-6 top-2 text-xs hidden md:inline">
          English ▾
        </span>
      </div>

      {/* Main navbar */}
      <nav className="border-b border-gray-200 px-6 py-4 relative">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          {/* Logo */}
          <Link to="/" className="text-2xl font-bold text-black">
            Exclusive
          </Link>

          {/* Desktop nav links */}
          <ul className="hidden md:flex items-center gap-8 text-sm">
            <li>
              <Link to="/" className="hover:underline">
                Home
              </Link>
            </li>
            <li>
              <Link to="/contact" className="hover:underline">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:underline">
                About
              </Link>
            </li>
            <li>
              {user ? (
                <span className="text-gray-500 text-sm">
                  Hi, {user.name.split(" ")[0]} 👋
                </span>
              ) : (
                <Link to="/signup" className="hover:underline">
                  Sign Up
                </Link>
              )}
            </li>
          </ul>

          {/* Right icons */}
          <div className="flex items-center gap-4">
            {/* Search */}
            <div className="hidden md:flex items-center bg-gray-100 rounded px-3 py-1.5 gap-2">
              <input
                type="text"
                placeholder="What are you looking for?"
                className="bg-transparent text-sm outline-none w-48"
              />
              <FiSearch className="text-gray-500" />
            </div>

            {/* Wishlist — ONE heart with count badge */}
            <Link to="/wishlist" className="relative">
              <FiHeart className="text-xl cursor-pointer hover:text-red-500" />
              {wishlist.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </Link>

            {/* Cart */}
            <Link to="/cart" className="relative">
              <FiShoppingCart className="text-xl cursor-pointer hover:text-red-500" />
              {cartCount > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </Link>

            {/* User icon / dropdown */}
            {user ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(!dropdownOpen)}
                  className="flex items-center gap-1 bg-red-500 text-white rounded-full p-1.5 hover:bg-red-600 transition"
                >
                  <FiUser className="text-lg" />
                </button>

                {dropdownOpen && (
                  <div className="absolute right-0 top-10 w-52 bg-gray-800 bg-opacity-95 text-white rounded-md shadow-lg z-50 py-2">
                    <DropItem
                      icon={<AiOutlineUser />}
                      label="Manage My Account"
                      onClick={() => {
                        navigate("/account");
                        setDropdownOpen(false);
                      }}
                    />
                    <DropItem
                      icon={<AiOutlineShoppingCart />}
                      label="My Order"
                      onClick={() => {
                        navigate("/orders");
                        setDropdownOpen(false);
                      }}
                    />
                    <DropItem
                      icon={<AiOutlineShoppingCart />}
                      label="My Cancellations"
                      onClick={() => {
                        navigate("/cancellations");
                        setDropdownOpen(false);
                      }}
                    />
                    <DropItem
                      icon={<AiOutlineHeart />}
                      label="My Reviews"
                      onClick={() => {
                        navigate("/reviews");
                        setDropdownOpen(false);
                      }}
                    />
                    <DropItem
                      icon={<AiOutlineLogout />}
                      label="Logout"
                      onClick={handleLogout}
                    />
                  </div>
                )}
              </div>
            ) : (
              <Link to="/login">
                <FiUser className="text-xl cursor-pointer hover:text-red-500" />
              </Link>
            )}

            {/* Mobile hamburger */}
            <button
              className="md:hidden text-xl"
              onClick={() => setMenuOpen(!menuOpen)}
            >
              {menuOpen ? <FiX /> : <FiMenu />}
            </button>
          </div>
        </div>

        {/* Mobile menu */}
        {menuOpen && (
          <ul className="md:hidden flex flex-col gap-4 mt-4 text-sm px-4 pb-4">
            <li>
              <Link to="/" onClick={() => setMenuOpen(false)}>
                Home
              </Link>
            </li>
            <li>
              <Link to="/contact" onClick={() => setMenuOpen(false)}>
                Contact
              </Link>
            </li>
            <li>
              <Link to="/about" onClick={() => setMenuOpen(false)}>
                About
              </Link>
            </li>
            <li>
              {user ? (
                <span className="text-gray-500">
                  Hi, {user.name.split(" ")[0]} 👋
                </span>
              ) : (
                <Link to="/signup" onClick={() => setMenuOpen(false)}>
                  Sign Up
                </Link>
              )}
            </li>
            {user && (
              <li>
                <button onClick={handleLogout} className="text-red-500">
                  Logout
                </button>
              </li>
            )}
          </ul>
        )}
      </nav>
    </>
  );
}

function DropItem({ icon, label, onClick }) {
  return (
    <button
      onClick={onClick}
      className="flex items-center gap-3 w-full px-4 py-2.5 text-sm hover:bg-white hover:bg-opacity-10 transition text-left"
    >
      <span className="text-base">{icon}</span>
      {label}
    </button>
  );
}
