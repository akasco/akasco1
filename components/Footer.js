// components/Footer.js
import Image from "next/image";
import Link from "next/link";
import {
  FaFacebookF,
  FaTwitter,
  FaInstagram,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 pt-12 pb-6">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Column 1 - Company */}
        <div>
          <h3 className="font-bold text-gray-400 mb-4">Company</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/about" className="hover:text-white">
                About Us
              </Link>
            </li>
            <li>
              <Link href="/careers" className="hover:text-white">
                Careers
              </Link>
            </li>
            <li>
              <Link href="/affiliates" className="hover:text-white">
                Affiliates
              </Link>
            </li>
            <li>
              <Link href="/blog" className="hover:text-white">
                Blog
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 2 - Shop */}
        <div>
          <h3 className="font-bold text-gray-400 mb-4">Shop</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/category/bedding" className="hover:text-white">
                Bedding
              </Link>
            </li>
            <li>
              <Link href="/category/k-beauty" className="hover:text-white">
                K Beauty
              </Link>
            </li>
            <li>
              <Link href="/category/towels" className="hover:text-white">
                Towels
              </Link>
            </li>
            <li>
              <Link href="/shop" className="hover:text-white">
                Shop All
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 3 - Support */}
        <div>
          <h3 className="font-bold text-gray-400 mb-4">Support</h3>
          <ul className="space-y-2">
            <li>
              <Link href="/contact" className="hover:text-white">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="/refunds" className="hover:text-white">
                Refund & Returns
              </Link>
            </li>
            <li>
              <Link href="/faq" className="hover:text-white">
                FAQs
              </Link>
            </li>
            <li>
              <Link href="/privacy" className="hover:text-white">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="/cookie-policy" className="hover:text-white">
                Cookie Policy
              </Link>
            </li>
            <li>
              <Link href="/shipping" className="hover:text-white">
                Shipping
              </Link>
            </li>
          </ul>
        </div>

        {/* Column 4 - Newsletter */}
        <div>
          <h3 className="font-bold text-gray-400 mb-4">Sign up & Subscribe</h3>
          <form className="flex flex-col sm:flex-row sm:items-center gap-2">
            <input
              type="email"
              placeholder="Enter your email"
              className="px-3 py-2 w-full rounded bg-gray-800 text-white"
            />
            <button
              type="submit"
              className="px-4 py-2 bg-yellow-500 text-black font-bold rounded hover:bg-yellow-400"
            >
              Subscribe
            </button>
          </form>
          <div className="flex gap-4 mt-4">
            <FaFacebookF className="hover:text-white cursor-pointer" />
            <FaTwitter className="hover:text-white cursor-pointer" />
            <FaInstagram className="hover:text-white cursor-pointer" />
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="mt-10 border-t border-gray-700 pt-6 flex flex-col md:flex-row items-center justify-between gap-4 px-6">
        {/* Logo + About */}
        <div className="text-sm text-center md:text-left max-w-md">
          <Image src="/images/logofooter.png" alt="Akasco Logo" width={120} height={40} />
          <p className="mt-3">
            Akasco Ltd is a trusted UK retailer offering a wide range of fashion, home
            essentials, children's clothing, and beauty products—all at great
            prices. Shop with confidence for quality, affordability, and fast UK-wide delivery.
          </p>
          <p className="mt-2 text-gray-500">
            © 2025 Akasco. Created by Akasco Team
          </p>
        </div>

        {/* Payment Methods */}
        <div className="flex gap-4 text-3xl text-gray-400">
          <FaCcVisa />
          <FaCcMastercard />
          <FaCcPaypal />
        </div>
      </div>
    </footer>
  );
}
