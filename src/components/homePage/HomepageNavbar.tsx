import React from "react";
import { FcGoogle } from "react-icons/fc";
import { signIn } from "next-auth/react";
import { useRouter } from "next/router";

const HomepageNavbar = () => {
  const router = useRouter();

  function handleLogIn() {
    window.location.href = "http://localhost:7000/auth/google";
  }

  return (
    <div>
      <div className="flex w-full justify-between mt-4 navbarHold mx-auto items-center">
        <p className="md:text-4xl text-2xl blackBoxFont text-white">
          Gemaverse
        </p>
        <div className="login-button-container">
          {/* <div onClick={() => signIn('google').then(res => router.push('dashboard'))} className="flex homepageNavbarLOginButton items-center relative z-10 md: gap-4 justify-evenly"> */}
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
