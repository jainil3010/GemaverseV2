import HomepageNavbar from "@/components/homePage/HomepageNavbar";
import React from "react";

const ShipingPolicy: React.FC = () => {
  return (
    <>
      <HomepageNavbar />
      <div className="relative min-h-screen bg-[#080312] text-white overflow-hidden selection:bg-purple-500/30">
        {/* Dynamic Background */}
        <div className="fixed inset-0 z-0 pointer-events-none">
          <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-purple-900/20 rounded-full blur-[120px] animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-cyan-900/20 rounded-full blur-[120px] animate-pulse delay-1000" />
          <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:4rem_4rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)]" />
        </div>
        <div className="relative z-10 px-4 py-12 md:px-16 lg:px-32 xl:px-48">
          <div className="max-w-5xl mx-auto">
            <div className="flex items-center space-x-2">
            <h1 className="text-4xl md:text-5xl font-bold pb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">Shipping Policy</h1>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mb-6" />
          <h3 className="text-gray-400 mt-2 font-semibold">
            Last updated on Apr 3rd 2024
          </h3>
          <div>
            <section className="py-6">
              <div className="bg-[#120b24] border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
                <h2 className="text-2xl font-bold mb-4 text-white">
                  RESPAWNHUB PRIVATE LIMITED believes in helping its customers as
                  far as possible, and has therefore a liberal Shipping Policy.
                  Under this policy:
                </h2>
                <ul className="list-disc pl-5 space-y-3 text-gray-300 font-sans">
                <li>
                  All of our products are digital products and are therefore
                  delivered immediately after purchase.
                </li>
                <li>
                  You get immediate access to the product after payment. There
                  is no physical mailing or specific delivery time unless
                  otherwise stated.
                </li>
                <li>
                  In the unlikely event that we are unable to deliver a product
                  immediately after purchase, we will notify you as soon as
                  possible.
                </li>
                <li>
                  All our products are delivered digitally and there is no
                  postal delivery method.
                </li>
                <li>
                  Once your payment is complete, you will have immediate access
                  to the product.
                </li>
                <li>
                  We encourage you to keep your email address and other contact
                  information up to date to ensure you get the access you need.
                </li>
                <li>
                  If you have any questions or problems with the delivery of the
                  product, please feel free to contact us. We will do our best
                  to resolve any problems and
                </li>
              </ul>
              </div>
            </section>
          </div>
        </div>
      </div>
      </div>
    </>
  );
};

export default ShipingPolicy;
