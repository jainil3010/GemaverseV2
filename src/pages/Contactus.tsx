import React from "react";

const Contactus: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen p-12 text-white">
      <header className="flex items-center space-x-2">
        <h1 className="text-2xl font-semibold pb-2">
          Contact us
        </h1>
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
            Registered Address: CIO DINESHBHAI LAXMANBHAI, PATEL SHIVNAGAR
            SOCIETY, Chikhli Navsari GUJARAT 396521
          </p>
          <p className="mb-2">
            Operational Address: CIO DINESHBHAI LAXMANBHAI, PATEL SHIVNAGAR
            SOCIETY, Chikhli Navsari GUJARAT 396521
          </p>
          <p className="mb-2">Telephone No: 9409631357</p>
          <p className="mb-2">
            E-Mail ID: hello@gemaverse.in
          </p>
        </section>
      </main>
      <footer className="py-4">
        <p className="max-w-2xl mx-auto ">
          Disclaimer: The above content is created at RESPAWNHUB PRIVATE
          LIMITED's sole discretion. Razorpay shall not be liable for any
          content provided here and shall not be responsible for any claims
          and liability that may arise due to merchant’s non-adherence to it.
        </p>
      </footer>
    </div>
  );
};

export default Contactus;
