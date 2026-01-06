import React from "react";
import Image from "next/image";
import discord from "../../assets/discord 1.png";
import instagram from "../../assets/insta 1.png";
import twitter from "../../assets/twitter 1.png";
import youtube from "../../assets/youtube 1.png";
import facebook from "../../assets/facebook 1.png";
import Link from "next/link";

const HomeFoooter = () => {
  function handleContact() {
    window.location.href = `https://gemaverse.in/Contactus`;
  }
  function handlePrivacy() {
    window.location.href = `https://gemaverse.in/privacy-policy`;
  }
  function handleTerms() {
    window.location.href = `https://gemaverse.in/terms-conditions`;
  }
  function handleCancel() {
    window.location.href = `https://gemaverse.in/Cancellation-Refund`;
  }
  function handleHome() {
    window.location.href = `https://gemaverse.in`;
  }
  return (
    <div className="HomeFoooterMainParent px-6 md:px-12 lg:px-24 xl:px-32">
      <div className="flex flex-wrap mt-10 sm:mt-20 gap-10 sm:gap-[50%] pl-6 ">
        <div className="flex flex-col gap-8 w-72 ">
          <p
            className="text-3xl americanCaptainFontText mb-5 pt-3 text-white"
            onClick={handleHome}
          >
            ClutchPass
          </p>

          <div>
            <div className="flex flex-col mb-4 text-white interFont text-lg space-y-4 underline">
              <p
                className="cursor-pointer hover:underline"
                onClick={handleContact}
              >
                Contact Us
              </p>
              <p
                className="cursor-pointer hover:underline"
                onClick={handleTerms}
              >
                Terms and Conditions
              </p>
              <p
                className="cursor-pointer hover:underline"
                onClick={handlePrivacy}
              >
                Privacy Policy
              </p>
              <p
                className="cursor-pointer hover:underline"
                onClick={handleCancel}
              >
                Cancellation & Refund Policy
              </p>
            </div>

          </div>
        </div>

        <div className="flex flex-wrap gap-8 sm:ml-0 h-fit">
          <Link href={"https://discord.gg/Jzed6pEmYz"} target={"_blank"}>
            <Image
              src={discord}
              quality={100}
              alt="social media"
              className="cursor-pointer socialMediaIcon w-10 h-10 sm:w-8 sm:h-8"
            />
          </Link>

          <Link href={"https://www.instagram.com/gemaverse.in/"} target={"_blank"}>
            <Image
              src={instagram}
              quality={100}
              alt="social media"
              className="cursor-pointer socialMediaIcon w-10 h-10 sm:w-8 sm:h-8"
            />
          </Link>

          <Link href={"https://twitter.com/GemaverseX"} target={"_blank"}>
            <Image
              src={twitter}
              quality={100}
              alt="social media"
              className="cursor-pointer socialMediaIcon w-10 h-10 sm:w-8 sm:h-8"
            />
          </Link>

          <Link href={"https://twitter.com/GemaverseX"} target={"_blank"}>
            <Image
              src={facebook}
              quality={100}
              alt="social media"
              className="cursor-pointer socialMediaIcon w-10 h-10 sm:w-8 sm:h-8"
            />
          </Link>
        </div>

      </div>

      <p className=" text-center interFont madeWLove mt-8">
        Made with Love
        <span className="text-red-500"> ❤ </span>
        By Gamers, For Gamers
      </p>

      <p className=" font-semibold text-center interFont madeWLove mt-3">
        <span className="ml-2 font-semibold mr-2">&copy;</span>
        {new Date().getFullYear()}
        <span className=" ml-1">Respawnhub Pvt Ltd.</span> All rights reserved
      </p>
    </div>
  );
};

export default HomeFoooter;