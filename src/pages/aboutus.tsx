import { useState } from "react";
import Link from "next/link";
import HomepageNavbar from "@/components/homePage/HomepageNavbar";
import React from "react";

const About: React.FC = () => {
  return (
    <>
      <HomepageNavbar />
      {/* Responsive container */}
      <div className="flex flex-col min-h-screen px-4 py-12 text-white w-full sm:w-4/5 lg:w-3/5 mx-auto">
        <header className="flex items-center space-x-2">
          <h1 className="text-3xl md:text-4xl font-semibold pb-2">About Us</h1>
        </header>
        <hr className="w-8 border-t-4 border-blue-600" />
        <h3 className="text-gray-500 mt-2 font-bold">
          Last updated on Apr 3rd 2024
        </h3>
        <main className="flex-grow">
          <section className="py-6">
            <h1 className="text-xl md:text-2xl font-semibold mb-3">
              Welcome to Gemaverse!
            </h1>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li>
                At Gemaverse, we are pioneering a new era in gaming by
                harmoniously integrating health and wellness into the digital
                realm. Our mission is to transform gaming into a more balanced
                and beneficial part of daily life, ensuring that our community
                not only thrives in virtual worlds but also promotes real-world
                well-being.
              </li>
            </ul>

            <h1 className="text-xl md:text-2xl font-semibold mb-3">
              Our Vision
            </h1>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li>
                Gaming is more than just entertainment; it’s a way of life.
                However, it’s essential to maintain a balance that nurtures both
                mental and physical health. Gemaverse was founded with the
                vision to create a platform that does exactly this—combines the
                excitement of gaming with the importance of health. Our goal is
                to help gamers manage their digital and real-life habits more
                effectively, ensuring a healthier, more fulfilling lifestyle.
              </li>
            </ul>

            <h1 className="text-xl md:text-2xl font-semibold mb-3">
              What We Offer
            </h1>
            <h1 className="text-lg md:text-xl font-semibold mb-3">
              Gemaverse offers a variety of features designed to enrich your
              gaming experience while promoting a healthy lifestyle:
            </h1>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li>
                Daily Solo Challenges: Engage with new, exciting challenges that
                refresh every 24 hours to test your skills.
              </li>
              <li>
                Community Challenges: Connect with friends and gamers worldwide
                in thrilling competitions.
              </li>
              <li>
                Health Challenges: Participate in activities that encourage
                physical and mental fitness.
              </li>
              <li>
                Gaming and Health Tips: Learn how to enhance your gaming skills
                and maintain your health.
              </li>
              <li>
                Stats Analytics: Dive into comprehensive analytics to track your
                gaming progress and health improvements.
              </li>
            </ul>

            <h1 className="text-lg md:text-xl font-semibold mb-3">
              MarketPlace: Redeem tokens earned from challenges for gaming
              accessories and health products.
            </h1>
            <ul className="list-disc pl-5 space-y-2 mb-3">
              <li>
                At Gemaverse, we believe in making gaming both fun and
                beneficial. By participating in our challenges, not only will
                you sharpen your gaming skills, but you’ll also enhance your
                overall health, all while earning rewards that matter. Whether
                you’re looking to compete at higher levels, improve your
                well-being, or find a supportive community of like-minded
                gamers, Gemaverse is here to help you achieve that.
              </li>
            </ul>

            <h1 className="text-lg md:text-xl font-semibold mb-3">
              Join us in redefining gaming. Play, improve, and thrive with
              Gemaverse!
            </h1>
          </section>
        </main>
      </div>
    </>
  );
};

export default About;
