// components/Header.js
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { FiMenu, FiX, FiHeart, FiSearch, FiUser, FiShoppingCart } from "react-icons/fi";

export default function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header 
    className="text-white sticky top-0 z-50"
    style={{ backgroundColor: "#2F4F4F" }}
  >
      <div className="max-w-7xl mx-auto flex justify-between items-center py-4 px-6">
        {/* Logo */}
        <Link href="/">
          <Image src="/images/logo.png" alt="Akasco Logo" width={130} height={60} />
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden md:flex gap-6 items-center font-medium">
          <Link href="/sale" className="hover:text-yellow-400">Sale</Link>
          <Link href="/shop" className="hover:text-yellow-400">Shop</Link>
          <Link href="/blog" className="hover:text-yellow-400">Blog</Link>
          <Link href="/about" className="hover:text-yellow-400">About Us</Link>
          <Link href="/contact" className="hover:text-yellow-400">Contact Us</Link>
          <Link href="/track-order" className="hover:text-yellow-400">Track Order</Link>
        </nav>

        {/* Right icons */}
        <div className="hidden md:flex items-center gap-4 text-xl">
          <FiSearch className="cursor-pointer hover:text-yellow-400" />
          <FiHeart className="cursor-pointer hover:text-yellow-400" />
          <FiUser className="cursor-pointer hover:text-yellow-400" />
          <button className="flex items-center gap-1 px-3 py-2 bg-yellow-500 text-black rounded hover:bg-yellow-400">
            <FiShoppingCart /> Cart
          </button>
        </div>

        {/* Mobile menu button */}
        <button
          className="md:hidden text-2xl"
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          {mobileOpen ? <FiX /> : <FiMenu />}
        </button>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-green-800 text-white flex flex-col items-start px-6 py-6 space-y-4">
          <Link href="/sale" onClick={() => setMobileOpen(false)}>Sale</Link>
          <Link href="/shop" onClick={() => setMobileOpen(false)}>Shop</Link>
          <Link href="/blog" onClick={() => setMobileOpen(false)}>Blog</Link>
          <Link href="/about" onClick={() => setMobileOpen(false)}>About Us</Link>
          <Link href="/contact" onClick={() => setMobileOpen(false)}>Contact Us</Link>
          <Link href="/track-order" onClick={() => setMobileOpen(false)}>Track Order</Link>

          <div className="flex gap-4 mt-4 text-xl">
            <FiSearch />
            <FiHeart />
            <FiUser />
            <FiShoppingCart />
          </div>
        </div>
      )}
    </header>
  );
}
