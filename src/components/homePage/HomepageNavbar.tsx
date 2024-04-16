import React from "react";
import { FcGoogle } from "react-icons/fc";
import { useRouter } from "next/router";

const HomepageNavbar = () => {
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_BASE_URL;

  function handleLogIn() {
    window.location.href = `${API_BASE_URL}/auth/google`;
  }

  function handleHome() {
    window.location.href = `https://gemaverse.in`;
  }

  return (
    <div>
      <div className="flex w-full justify-between mt-4 navbarHold mx-auto items-center">
        <p
          className="md:text-4xl text-2xl blackBoxFont text-white cursor-pointer"
          onClick={handleHome}
        >
          Gemaverse
        </p>
        <div className="login-button-container">
          <div
            onClick={handleLogIn}
            className="flex homepageNavbarLOginButton items-center relative z-10 md: gap-4 justify-evenly"
          >
            <p className="text-white uppercase cursor-pointer">log in with</p>
            <div className="bg-white rounded cursor-pointer md:w-9 h-8 flex justify-center items-center md:h-9 w-8">
              <FcGoogle className="md:text-2xl text-xl" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HomepageNavbar;
