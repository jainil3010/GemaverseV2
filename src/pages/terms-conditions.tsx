import HomepageNavbar from "@/components/homePage/HomepageNavbar";
import React from "react";

const TermsPage: React.FC = () => {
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
            <h1 className="text-4xl md:text-5xl font-bold pb-2 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 to-cyan-400">Terms & Conditions</h1>
          </div>
          <div className="w-24 h-1 bg-gradient-to-r from-purple-500 to-cyan-500 mb-6" />
          <h3 className="text-gray-400 mt-2 font-semibold">
            Last updated on Apr 3rd 2024
          </h3>
          <section className="py-6">
            <div className="bg-[#120b24] border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
              <p className="text-gray-300 text-justify font-sans leading-relaxed">
                For the purpose of these Terms and Conditions, The term
                &quot;we&quot;, &quot;us&quot;, &quot;our&quot; used anywhere on
                this page shall mean RESPAWNHUB PRIVATE LIMITED, whose
                registered/operational office is CIO DINESHBHAI LAXMANBHAI, PATEL
                SHIVNAGAR SOCIETY, Chikhli Navsari GUJARAT 396521 .
                &quot;you&quot;, &quot;your&quot;, &quot;user&quot;, &quot;visitor&quot;
                shall mean any natural or legal person who is visiting our website
                and/or agreed to purchase from us.
              </p>
            </div>
          </section>
          <section className="py-6">
            <div className="bg-[#120b24] border border-white/10 rounded-3xl p-8 backdrop-blur-sm">
              <h2 className="text-2xl font-bold mb-4 text-white">
                Your use of the website and/or purchase from us are governed by
                following Terms and Conditions:
              </h2>
              <ul className="list-disc pl-5 space-y-3 text-gray-300 font-sans">
              <li>
                The content of the pages of this website is subject to change
                without notice.
              </li>
              <li>
                Neither we nor any third parties provide any warranty or
                guarantee as to the accuracy, timeliness, performance,
                completeness or suitability of the information and materials
                found or offered on this website for any particular purpose. You
                acknowledge that such information and materials may contain
                inaccuracies or errors and we expressly exclude liability for
                any such inaccuracies or errors to the fullest extent permitted
                by law.
              </li>
              <li>
                Your use of any information or materials on our website and/or
                product pages is entirely at your own risk, for which we shall
                not be liable. It shall be your own responsibility to ensure
                that any products, services or information available through our
                website and/or product pages meet your specific requirements.
              </li>
              <li>
                Our website contains material which is owned by or licensed to
                us. This material includes, but are not limited to, the design,
                layout, look, appearance and graphics. Reproduction is
                prohibited other than in accordance with the copyright notice,
                which forms part of these terms and conditions.
              </li>
              <li>
                All trademarks reproduced in our website which are not the
                property of, or licensed to, the operator are acknowledged on
                the website.
              </li>
              <li>
                Unauthorized use of information provided by us shall give rise
                to a claim for damages and/or be a criminal offense.
              </li>
              <li>
                From time to time our website may also include links to other
                websites. These links are provided for your convenience to
                provide further information.
              </li>
              <li>
                You may not create a link to our website from another website or
                document without RESPAWNHUB PRIVATE LIMITED’s prior written
                consent.
              </li>
              <li>
                Any dispute arising out of use of our website and/or purchase
                with us and/or any engagement with us is subject to the laws of
                India .
              </li>
              <li>
                We, shall be under no liability whatsoever in respect of any
                loss or damage arising directly or indirectly out of the decline
                of authorization for any Transaction, on Account of the
                Cardholder having exceeded the preset limit mutually agreed by
                us with our acquiring bank from time to time
              </li>
            </ul>
            </div>
          </section>
        </div>
      </div>
      </div>
    </>
  );
};

export default TermsPage;
