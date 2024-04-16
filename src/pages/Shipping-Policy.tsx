import HomepageNavbar from "@/components/homePage/HomepageNavbar";
import React from "react";

const ShipingPolicy: React.FC = () => {
  return (
    <>
      <HomepageNavbar />
      <div className="flex flex-col min-h-screen  p-12 text-white w-3/5 mx-auto px-4">
        <div className="flex-grow">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-semibold pb-2">Shipping Policy</h1>
          </div>
          <hr className="w-8 border-t-4 border-blue-600" />
          <h3 className="text-gray-500 mt-2 font-bold">
            Last updated on Apr 3rd 2024
          </h3>
          <div>
            <section className="py-6">
              <h2 className="text-xl font-semibold mb-3">
                RESPAWNHUB PRIVATE LIMITED believes in helping its customers as
                far as possible, and has therefore a liberal Shipping Policy.
                Under this policy:
              </h2>
              <ul className="list-disc pl-5 space-y-2">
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
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default ShipingPolicy;
