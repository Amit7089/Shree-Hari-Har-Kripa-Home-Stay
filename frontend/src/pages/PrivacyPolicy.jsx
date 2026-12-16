
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  ShieldCheck,
  LockKeyhole,
  UserRound,
  Phone,
  Database,
  Mail,
  ArrowLeft,
} from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const sections = [
  {
    icon: UserRound,
    title: "1. Information We Collect",
    content:
      "When you contact us or submit a booking enquiry, you may provide information such as your name, phone number, email address, travel dates and booking preferences.",
  },
  {
    icon: Database,
    title: "2. How We Use Your Information",
    content:
      "We may use the information you provide to respond to enquiries, discuss room availability, coordinate your booking and communicate important information about your stay.",
  },
  {
    icon: LockKeyhole,
    title: "3. Information Protection",
    content:
      "We take reasonable steps to protect the information shared with us. However, no method of online communication or electronic storage can be guaranteed to be completely secure.",
  },
  {
    icon: Phone,
    title: "4. Third-Party Communication",
    content:
      "If you choose to contact us through WhatsApp, phone or other external services, your interaction may also be subject to the privacy policies of those service providers.",
  },
  {
    icon: ShieldCheck,
    title: "5. Sharing of Information",
    content:
      "We do not intend to sell your personal information. Information may be shared when necessary to respond to your request, provide a service or comply with applicable legal requirements.",
  },
  {
    icon: Mail,
    title: "6. Contact Us",
    content:
      "If you have questions about this Privacy Policy or how your information is handled, please contact Shree Hari Har Kripa Home Stay through our Contact page.",
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F7F2] text-[#294735]">

        {/* HERO */}
        <section className="bg-[#263F30] relative overflow-hidden">
          <div className="absolute -right-20 -top-24 w-80 h-80 border border-white/10 rounded-full" />

          <div className="relative max-w-6xl mx-auto px-5 sm:px-8 py-16 sm:py-24">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-8 h-px bg-[#D7B77C]" />
                <span className="text-[#D7B77C] text-xs uppercase tracking-[0.25em]">
                  Your Privacy Matters
                </span>
              </div>

              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/10 flex items-center justify-center text-[#D7B77C]">
                  <ShieldCheck size={30} />
                </div>

                <h1 className="font-serif text-4xl sm:text-6xl text-white">
                  Privacy Policy
                </h1>
              </div>

              <p className="text-white/65 text-sm sm:text-base leading-7 mt-6 max-w-2xl">
                Your trust is important to us. Learn how
                Shree Hari Har Kripa Home Stay handles the
                information you share with us.
              </p>
            </motion.div>
          </div>
        </section>

        {/* POLICY CONTENT */}
        <section className="max-w-5xl mx-auto px-4 sm:px-8 py-14 sm:py-20">

          <div className="bg-white border border-[#EAE7DE] rounded-2xl p-5 sm:p-8 mb-8">
            <p className="text-gray-500 text-sm leading-7">
              This Privacy Policy explains how Shree Hari Har
              Kripa Home Stay, Bamitha, Madhya Pradesh,
              handles personal information shared through
              its website and communication channels.
            </p>
            <p className="text-gray-400 text-xs mt-4">
              Please review this policy before submitting
              your personal information.
            </p>
          </div>

          <div className="space-y-4">
            {sections.map((section, index) => {
              const Icon = section.icon;

              return (
                <motion.article
                  key={section.title}
                  initial={{ opacity: 0, y: 15 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.35, delay: index * 0.04 }}
                  className="bg-white border border-[#EAE7DE] rounded-2xl p-5 sm:p-7"
                >
                  <div className="flex items-start gap-4">
                    <div className="w-10 h-10 shrink-0 rounded-xl bg-[#294735]/10 flex items-center justify-center text-[#294735]">
                      <Icon size={19} />
                    </div>

                    <div>
                      <h2 className="font-serif text-xl sm:text-2xl text-[#294735]">
                        {section.title}
                      </h2>

                      <p className="text-gray-500 text-sm leading-7 mt-3">
                        {section.content}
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
              Have a Privacy Question?
            </h2>

            <p className="text-gray-500 text-sm mt-3 leading-7">
              Contact us if you need more information about
              how your details are handled.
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
