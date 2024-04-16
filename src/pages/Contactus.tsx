import HomepageNavbar from "@/components/homePage/HomepageNavbar";
import React from "react";

const ContactUs: React.FC = () => {
  return (
    <>
      <HomepageNavbar />
      <div className="flex flex-col min-h-screen p-12 text-white w-3/5 mx-auto px-4">
        <header className="flex items-center space-x-2">
          <h1 className="text-2xl font-semibold pb-2">Contact us</h1>
        </header>
        <hr className="w-8 border-t-4 border-blue-600" />
        <h3 className="text-gray-500 mt-2 font-bold">
          Last updated on Apr 3rd 2024
        </h3>
        <main className="flex-grow">
          <section className="py-6">
            <h2 className="text-xl font-semibold mb-3">
              You may contact us using the information below:
            </h2>
            <p className="mb-2">
              Merchant Legal entity name: RESPAWNHUB PRIVATE LIMITED
            </p>
            <p className="mb-2">
              Registered Address: SHIVNAGAR SOCIETY, Chikhli Navsari GUJARAT
              396521
            </p>
            <p className="mb-2">
              Operational Address: SHIVNAGAR SOCIETY, Chikhli Navsari GUJARAT
              396521
            </p>
            <p className="mb-2">Phone No: 9409631357</p>
            <p className="mb-2">E-Mail ID: hello@gemaverse.in</p>
          </section>
        </main>
      </div>
    </>
  );
};

export default ContactUs;
