import { useState } from "react";
import Link from "next/link";
import { FcGoogle } from "react-icons/fc";

const HomepageNavbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  const toggleMenu = () => {
    setIsOpen(!isOpen);
  };

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }

  return (
    <nav className="text-white bg-transparent p-2">
      <div className="max-w-7xl mx-auto px-6 md:px-12 lg:px-24 xl:px-32">
        <div className="flex justify-between items-center">
          <Link href="/">
            <p className="md:text-5xl text-3xl lg:text-4xl proxonFont text-white cursor-pointer">
              CLUTCHPASS
            </p>
          </Link>

          <div className="flex items-center space-x-7">
            <div className="hidden lg:flex items-center space-x-1">
              <Link href="/premium">
                <p className="py-4 px-6 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
                  Pricing
                </p>
              </Link>
              {/* <Link href="/analyze-url">
                <p className="py-4 px-6 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
                  Fake Website Checker
                </p>
              </Link> */}
              <Link href="/aboutus">
                <p className="py-4 px-7 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
                  About Us
                </p>
              </Link>
              <Link href="/Contactus">
                <p className="py-4 px-7 text-white proxonFont font-bold tracking-wider hover:text-blue-400">
                  Contact Us
                </p>
              </Link>
              <div
                onClick={handleLogIn}
                className="flex homepageNavbarLOginButton items-center relative z-10 gap-4 justify-evenly ml-20"
              >
                <p className="text-white uppercase proxonFont cursor-pointer pl-5">
                  log in with
                </p>
                <div className="bg-white rounded cursor-pointer w-9 h-9 flex justify-center items-center">
                  <FcGoogle className="text-2xl" />
                </div>
              </div>
            </div>

            <div className="lg:hidden flex items-center">
              <button
                onClick={toggleMenu}
                className="outline-none mobile-menu-button"
              >
                <svg
                  className="w-6 h-6 text-gray-500 hover:text-gray-400"
                  fill="none"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path d="M4 6h16M4 12h16m-7 6h7"></path>
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className={`lg:hidden ${isOpen ? "block" : "hidden"}`}>
        <Link href="/premium">
          <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
            Pricing
          </p>
        </Link>
        <Link href="/analyze-url">
          <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
            Fake Website Checker
          </p>
        </Link>
        <Link href="/Contactus">
          <p className="block text-sm px-2 py-4 text-white font-bold tracking-wider transition duration-300">
            Contact Us
          </p>
        </Link>
        <div
          onClick={handleLogIn}
          className="flex gap-4 homepageNavbarLOginButton items-center relative z-10 justify-evenly"
        >
          <p className="text-white uppercase cursor-pointer hover:text-blue-500 pr-5">
            log in with
          </p>
          <div className="bg-white rounded cursor-pointer w-9 h-9 flex justify-center items-center">
            <FcGoogle className="text-2xl" />
          </div>
        </div>
      </div>

    </nav>
  );
};

export default HomepageNavbar;
