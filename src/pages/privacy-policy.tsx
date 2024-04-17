import React from "react";
import Head from "next/head";
import HomepageNavbar from "@/components/homePage/HomepageNavbar";

const PrivacyPage: React.FC = () => {
  return (
    <>
      <HomepageNavbar />
      <div className="flex flex-col min-h-screen text-white p-12 w-3/5 mx-auto px-4">
        <Head>
          <title>Privacy Policy</title>
        </Head>

        <div className="flex-grow">
          <div className="flex items-center space-x-2">
            <h1 className="text-2xl font-semibold pb-2">Privacy Policy</h1>
          </div>
          <hr className="w-8 border-t-4 border-blue-600" />
          <h3 className="text-gray-500 mt-2 font-bold">
            Last updated on Apr 3rd 2024
          </h3>

          <div>
            <section className="py-6">
              <p className="max-w-2xl mx-auto text-justify mb-4">
                This privacy policy sets out how RESPAWNHUB PRIVATE LIMITED uses
                and protects any information that you give RESPAWNHUB PRIVATE
                LIMITED when you visit their website and/or agree to purchase
                from them.
              </p>
              <p className="mb-4">
                RESPAWNHUB PRIVATE LIMITED is committed to ensuring that your
                privacy is protected. Should we ask you to provide certain
                information by which you can be identified when using this
                website, and then you can be assured that it will only be used
                in accordance with this privacy statement.
              </p>
              <p>
                RESPAWNHUB PRIVATE LIMITED may change this policy from time to
                time by updating this page. You should check this page from time
                to time to ensure that you adhere to these changes.
              </p>
            </section>
            <section className="py-6">
              <h2 className="text-xl font-semibold mb-3">
                We may collect the following information:
              </h2>
              <ul className="list-disc pl-5 space-y-2">
                <li>Name</li>
                <li>Contact information including email address</li>
                <li>
                  Demographic information such as postcode, preferences and
                  interests, if required
                </li>
                <li>
                  Other information relevant to customer surveys and/or offers
                </li>
              </ul>
            </section>
            <section className="py-6">
              <h2 className="text-xl font-semibold mb-3">
                What we do with the information we gather
              </h2>
              <p className="mb-4">
                We require this information to understand your needs and provide
                you with a better service, and in particular for the following
                reasons:
              </p>
              <ul className="list-disc pl-5 space-y-2 mb-4">
                <li>Internal record keeping.</li>
                <li>
                  We may use the information to improve our products and
                  services.
                </li>
                <li>
                  We may periodically send promotional emails about new
                  products, special offers or other information which we think
                  you may find interesting using the email address which you
                  have provided.
                </li>
                <li>
                  From time to time, we may also use your information to contact
                  you for market research purposes. We may contact you by email,
                  phone, fax or mail. We may use the information to customise
                  the website according to your interests.
                </li>
              </ul>
              <p>
                We are committed to ensuring that your information is secure. In
                order to prevent unauthorised access or disclosure we have put
                in suitable measures.
              </p>
            </section>
            <section className="py-6">
              <h2 className="text-xl font-semibold mb-3">How we use cookies</h2>
              <p className="max-w-2xl mx-auto text-justify">
                A cookie is a small file which asks permission to be placed on
                your computer&apos;s hard drive. Once you agree, the file is
                added and the cookie helps analyze web traffic or lets you know
                when you visit a particular site. Cookies allow web applications
                to respond to you as an individual. The web application can
                tailor its operations to your needs, likes and dislikes by
                gathering and remembering information about your preferences.
              </p>
              <p className="mt-4">
                We use traffic log cookies to identify which pages are being
                used. This helps us analyze data about webpage traffic and
                improve our website in order to tailor it to customer needs. We
                only use this information for statistical analysis purposes and
                then the data is removed from the system.
              </p>
              <p className="mt-4">
                Overall, cookies help us provide you with a better website, by
                enabling us to monitor which pages you find useful and which you
                do not. A cookie in no way gives us access to your computer or
                any information about you, other than the data you choose to
                share with us.
              </p>
              <p className="mt-4">
                You can choose to accept or decline cookies. Most web browsers
                automatically accept cookies, but you can usually modify your
                browser setting to decline cookies if you prefer. This may
                prevent you from taking full advantage of the website.
              </p>
            </section>
            <section className="py-6">
              <h2 className="text-xl font-semibold mb-3">
                Controlling your personal information
              </h2>
              <p className="mb-4">
                You may choose to restrict the collection or use of your
                personal information in the following ways:
              </p>
              <ul className="list-disc pl-5 space-y-2">
                <li>
                  whenever you are asked to fill in a form on the website, look
                  for the box that you can click to indicate that you do not
                  want the information to be used by anybody for direct
                  marketing purposes
                </li>
                <li>
                  if you have previously agreed to us using your personal
                  information for direct marketing purposes, you may change your
                  mind at any time by writing to or emailing us at
                </li>
              </ul>
              <p className="mt-4">
                We will not sell, distribute or lease your personal information
                to third parties unless we have your permission or are required
                by law to do so. We may use your personal information to send
                you promotional information about third parties which we think
                you may find interesting if you tell us that you wish this to
                happen.
              </p>
              <p className="mt-4">
                If you believe that any information we are holding on you is
                incorrect or incomplete, please write to SHIVNAGAR SOCIETY,
                Chikhli Navsari GUJARAT 396521 . or contact us at or as soon as
                possible. We will promptly correct any information found to be
                incorrect.
              </p>
            </section>
          </div>
        </div>
      </div>
    </>
  );
};

export default PrivacyPage;
