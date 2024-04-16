import React from "react";

const PolicyPage: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen  p-12 text-white">
      <div className="flex-grow">
        <div className="flex items-center space-x-2">
          <h1 className="text-2xl font-semibold pb-2">
            Cancellation & Refund Policy
          </h1>
        </div>
        <hr className="w-8 border-t-4 border-blue-600" />
        <h3 className="text-gray-500 mt-2 font-bold">
          Last updated on Apr 3rd 2024
        </h3>
        <div>
          <section className="py-6">
            <h2 className="text-xl font-semibold mb-3">
              RESPAWNHUB PRIVATE LIMITED believes in helping its customers as
              far as possible, and has therefore a liberal cancellation policy.
              Under this policy:
            </h2>
            <ul className="list-disc pl-5 space-y-2">
              <li>
                Cancellations will be considered only if the request is made
                within same day of placing the order. However, the cancellation
                request may not be entertained if the orders have been
                communicated to the vendors/merchants and they have initiated
                the process of shipping them.
              </li>
              <li>
                RESPAWNHUB PRIVATE LIMITED does not accept cancellation requests
                for perishable items like flowers, eatables etc. However,
                refund/replacement can be made if the customer establishes that
                the quality of product delivered is not good.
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
                notice of our customer service within same day of receiving the
                product. The Customer Service Team after looking into your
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
          </section>
        </div>
      </div>
      <footer className="py-4">
        <p className="max-w-2xl mx-auto ">
          Disclaimer: The above content is created at RESPAWNHUB PRIVATE
          LIMITED's sole discretion. Razorpay shall not be liable for any
          content provided here and shall not be responsible for any claims and
          liability that may arise due to merchant’s non-adherence to it.
        </p>
      </footer>
    </div>
  );
};

export default PolicyPage;
