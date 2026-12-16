
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FileText,
  CalendarCheck,
  CreditCard,
  ShieldCheck,
  Users,
  Ban,
  MessageCircle,
  ArrowLeft,
} from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const terms = [
  {
    icon: CalendarCheck,
    title: "1. Booking Enquiries",
    content:
      "Submitting a booking enquiry through our website does not automatically confirm a reservation. Guests must contact the property and receive confirmation of room availability and booking details.",
  },
  {
    icon: CreditCard,
    title: "2. Room Rates and Payments",
    content:
      "Room prices displayed on the website are indicative until confirmed by the property. Please verify the final room rate, applicable charges and accepted payment methods before making a reservation or payment.",
  },
  {
    icon: Ban,
    title: "3. Cancellation and Changes",
    content:
      "Cancellation, refund and booking modification conditions must be confirmed directly with the property at the time of reservation. Please clarify these conditions before confirming your booking.",
  },
  {
    icon: Users,
    title: "4. Guest Information",
    content:
      "Guests are expected to provide accurate contact and booking information. The property may request appropriate identification during check-in in accordance with applicable requirements.",
  },
  {
    icon: ShieldCheck,
    title: "5. Guest Responsibilities",
    content:
      "Guests are expected to respect the property, its staff and other guests. Any applicable house rules and safety instructions communicated by the property should be followed.",
  },
  {
    icon: FileText,
    title: "6. Website Information",
    content:
      "Room descriptions, photographs, facilities and prices on this website are provided for general information. Please confirm actual room features, facilities and availability directly with the property.",
  },
  {
    icon: Ban,
    title: "7. Prohibited Activities",
    content:
      "Guests must follow applicable laws and property rules. Activities that cause damage, disturbance or safety concerns may be addressed by the property in accordance with applicable law.",
  },
  {
    icon: MessageCircle,
    title: "8. Contact and Support",
    content:
      "For booking-related questions, changes or clarification about these terms, please contact Shree Hari Har Kripa Home Stay through the Contact page before making a reservation.",
  },
];

export default function TermsConditions() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F7F2] text-[#294735]">

        {/* HERO */}
        <section className="relative overflow-hidden bg-[#263F30]">
          <div className="absolute -right-24 -top-28 w-80 h-80 rounded-full border border-white/10" />
          <div className="absolute -left-20 -bottom-32 w-72 h-72 rounded-full border border-white/10" />

          <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-px bg-[#D7B77C]" />
                <span className="text-[#D7B77C] text-xs uppercase tracking-[0.25em]">
                  Important Information
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-[#D7B77C]">
                  <FileText size={29} />
                </div>

                <h1 className="font-serif text-4xl sm:text-6xl text-white">
                  Terms & Conditions
                </h1>
              </div>

              <p className="text-white/65 text-sm sm:text-base leading-7 mt-6 max-w-2xl">
                Please read these terms carefully before
                submitting a booking enquiry or arranging
                your stay with us.
              </p>
            </motion.div>
          </div>
        </section>

        {/* CONTENT */}
        <section className="max-w-5xl mx-auto px-4 sm:px-8 py-14 sm:py-20">

          <div className="bg-white border border-[#EAE7DE] rounded-2xl p-5 sm:p-8 mb-8">
            <p className="text-gray-500 text-sm leading-7">
              These Terms & Conditions apply to the use of
              the Shree Hari Har Kripa Home Stay website and
              booking enquiry facilities. The property is
              located in Bamitha, Madhya Pradesh, India.
            </p>
          </div>

          <div className="space-y-4">
            {terms.map((term, index) => {
              const Icon = term.icon;

              return (
                <motion.article
                  key={term.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{
                    duration: 0.35,
                    delay: index * 0.04,
                  }}
                  className="bg-white border border-[#EAE7DE] rounded-2xl p-5 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-[#294735]/10 flex items-center justify-center text-[#294735]">
                      <Icon size={19} />
                    </div>

                    <div>
                      <h2 className="font-serif text-xl sm:text-2xl">
                        {term.title}
                      </h2>

                      <p className="text-gray-500 text-sm leading-7 mt-3">
                        {term.content}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </div>

          {/* CONTACT CTA */}
          <div className="bg-[#EAE8DF] rounded-2xl p-6 sm:p-9 mt-10 text-center">
            <h2 className="font-serif text-2xl sm:text-3xl">
              Need More Information?
            </h2>

            <p className="text-gray-500 text-sm mt-3 leading-7">
              Please contact our property team if you need
              clarification about booking conditions.
            </p>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 bg-[#294735] text-white px-7 py-3.5 rounded-full text-xs font-semibold mt-6 hover:bg-[#1D3927] transition"
            >
              Contact Us
            </Link>
          </div>

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-sm text-[#A17B43] font-semibold mt-9 hover:text-[#294735] transition"
          >
            <ArrowLeft size={16} />
            Back to Home
          </Link>
        </section>
      </main>

      <Footer />
    </>
  );
}
