import HomepageNavbar from "@/components/homePage/HomepageNavbar";
import React from "react";

const PolicyPage: React.FC = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold pb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">
              Cancellation & Refund Policy
            </h1>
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
                  far as possible, and has therefore a liberal cancellation
                  policy. Under this policy:
                </h2>
                <ul className="list-disc pl-5 space-y-3 text-gray-300 font-sans">
                <li>
                  Cancellations will be considered only if the request is made
                  within same day of placing the order. However, the
                  cancellation request may not be entertained if the orders have
                  been communicated to the vendors/merchants and they have
                  initiated the process of shipping them.
                </li>
                <li>
                  RESPAWNHUB PRIVATE LIMITED does not accept cancellation
                  requests for perishable items like flowers, eatables etc.
                  However, refund/replacement can be made if the customer
                  establishes that the quality of product delivered is not good.
                </li>
                <li>
                  In case of receipt of damaged or defective items please report
                  the same to our Customer Service team. The request will,
                  however, be entertained once the merchant has checked and
                  determined the same at his own end. This should be reported
                  within same day of receipt of the products.
                </li>
                <li>
                  In case you feel that the product received is not as shown on
                  the site or as per your expectations, you must bring it to the
                  notice of our customer service within same day of receiving
                  the product. The Customer Service Team after looking into your
                  complaint will take an appropriate decision.
                </li>
                <li>
                  In case of complaints regarding products that come with a
                  warranty from manufacturers, please refer the issue to them.
                </li>
                <li>
                  In case of any Refunds approved by the RESPAWNHUB PRIVATE
                  LIMITED, it’ll take 6-8 days for the refund to be processed to
                  the end customer.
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

export default PolicyPage;
