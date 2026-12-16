
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  MapPin,
  Phone,
  Mail,
  Clock,
  MessageCircle,
  ArrowRight,
  Send,
  CheckCircle2,
  Navigation,
} from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const initialForm = {
  name: "",
  phone: "",
  email: "",
  subject: "Booking Enquiry",
  message: "",
};

export default function Contact() {
  const [form, setForm] = useState(initialForm);
  const [submitted, setSubmitted] = useState(false);

  const phoneNumber = "9893520532";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const whatsappMessage = `
Hello Shree Hari Har Kripa Home Stay,

Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "Not provided"}
Subject: ${form.subject}

Message:
${form.message}
    `.trim();

    const whatsappUrl = `https://wa.me/91${phoneNumber}?text=${encodeURIComponent(
      whatsappMessage
    )}`;

    window.open(whatsappUrl, "_blank");
    setSubmitted(true);
    setForm(initialForm);
  };

  const inputClass =
    "w-full bg-[#F8F7F2] border border-[#E8E5DA] rounded-xl px-4 py-3.5 text-sm text-[#294735] outline-none focus:border-[#A17B43] focus:ring-2 focus:ring-[#A17B43]/10 transition placeholder:text-gray-400";

  return (
    <>
      <Navbar />

      <main className="bg-[#F8F7F2] min-h-screen">

        {/* HERO */}
        <section className="relative bg-[#263F30] overflow-hidden">
          <div className="absolute -right-20 -top-32 w-96 h-96 rounded-full border border-white/10" />
          <div className="absolute -left-24 -bottom-40 w-96 h-96 rounded-full border border-white/10" />

          <div className="relative max-w-[1400px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-9 h-px bg-[#D7B77C]" />
                <span className="text-[#D7B77C] text-xs uppercase tracking-[0.28em]">
                  Get in Touch
                </span>
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white leading-tight">
                We'd love to
                <span className="block italic text-[#D7B77C]">
                  hear from you.
                </span>
              </h1>

              <p className="text-white/65 text-sm sm:text-base leading-7 mt-6 max-w-xl">
                Have a question or planning a visit to Khajuraho?
                Get in touch with us. We will be happy to help
                you plan a comfortable stay.
              </p>
            </motion.div>
          </div>
        </section>

        {/* CONTACT CONTENT */}
        <section className="max-w-[1400px] mx-auto px-4 sm:px-8 py-14 sm:py-20">
          <div className="grid lg:grid-cols-[0.85fr_1.15fr] gap-8 lg:gap-12">

            {/* LEFT CONTACT INFO */}
            <div>
              <span className="text-[#A17B43] text-xs uppercase tracking-[0.25em] font-semibold">
                Contact Information
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl text-[#294735] mt-3">
                Let's connect.
              </h2>

              <p className="text-gray-500 text-sm leading-7 mt-4 max-w-md">
                Reach out to us for room enquiries, booking
                information or any questions about your visit.
              </p>

              <div className="space-y-4 mt-9">

                {/* LOCATION */}
                <div className="flex gap-4 p-5 bg-white rounded-2xl border border-[#ECE9E0]">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-[#294735]/10 flex items-center justify-center text-[#294735]">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#294735] text-sm">
                      Our Location
                    </h3>
                    <p className="text-gray-500 text-sm mt-2 leading-6">
                      Shree Hari Har Kripa Home Stay,
                      <br />
                      Bamitha, Madhya Pradesh, India.
                      <br />
                      Near Khajuraho.
                    </p>
                  </div>
                </div>

                {/* PHONE */}
                <div className="flex gap-4 p-5 bg-white rounded-2xl border border-[#ECE9E0]">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-[#294735]/10 flex items-center justify-center text-[#294735]">
                    <Phone size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#294735] text-sm">
                      Phone Number
                    </h3>

                    <a
                      href={`tel:+91${phoneNumber}`}
                      className="text-gray-500 text-sm mt-2 block hover:text-[#A17B43] transition"
                    >
                      +91 {phoneNumber}
                    </a>
                  </div>
                </div>

                {/* EMAIL */}
                <div className="flex gap-4 p-5 bg-white rounded-2xl border border-[#ECE9E0]">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-[#294735]/10 flex items-center justify-center text-[#294735]">
                    <Mail size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#294735] text-sm">
                      Email
                    </h3>
                    <p className="text-gray-400 text-sm mt-2">
                      Email address to be added
                    </p>
                  </div>
                </div>

                {/* TIMING */}
                <div className="flex gap-4 p-5 bg-white rounded-2xl border border-[#ECE9E0]">
                  <div className="w-11 h-11 shrink-0 rounded-xl bg-[#294735]/10 flex items-center justify-center text-[#294735]">
                    <Clock size={20} />
                  </div>

                  <div>
                    <h3 className="font-semibold text-[#294735] text-sm">
                      Enquiry Support
                    </h3>
                    <p className="text-gray-500 text-sm mt-2">
                      Contact us for booking assistance.
                    </p>
                  </div>
                </div>
              </div>

              {/* QUICK BUTTONS */}
              <div className="grid grid-cols-2 gap-3 mt-6">
                <a
                  href={`tel:+91${phoneNumber}`}
                  className="flex items-center justify-center gap-2 bg-[#294735] text-white py-3.5 rounded-xl text-xs font-semibold hover:bg-[#1F3426] transition"
                >
                  <Phone size={16} />
                  Call Now
                </a>

                <a
                  href={`https://wa.me/91${phoneNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 bg-[#D7B77C] text-[#263F30] py-3.5 rounded-xl text-xs font-semibold hover:bg-[#C7A66A] transition"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="bg-white rounded-2xl sm:rounded-3xl border border-[#ECE9E0] p-5 sm:p-9 lg:p-10 shadow-sm">
              <span className="text-[#A17B43] text-xs uppercase tracking-[0.25em] font-semibold">
                Send an Enquiry
              </span>

              <h2 className="font-serif text-3xl text-[#294735] mt-3">
                How can we help?
              </h2>

              <p className="text-gray-500 text-sm mt-3 mb-8">
                Fill in your details and send your enquiry
                directly through WhatsApp.
              </p>

              {submitted && (
                <div className="flex gap-3 p-4 rounded-xl bg-green-50 text-green-800 text-sm mb-6">
                  <CheckCircle2 size={20} className="shrink-0" />
                  WhatsApp enquiry opened. Please send the
                  message to complete your enquiry.
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid sm:grid-cols-2 gap-5">
                  <div>
                    <label className="block text-xs font-semibold text-[#294735] mb-2">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Enter your name"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-[#294735] mb-2">
                      Phone Number *
                    </label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="10-digit mobile number"
                      pattern="[0-9]{10}"
                      maxLength={10}
                      className={inputClass}
                      required
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#294735] mb-2">
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Enter your email (optional)"
                    className={inputClass}
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#294735] mb-2">
                    Enquiry Subject *
                  </label>
                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option>Booking Enquiry</option>
                    <option>Room Information</option>
                    <option>Location Enquiry</option>
                    <option>Other Question</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#294735] mb-2">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Write your message here..."
                    rows={5}
                    className={`${inputClass} resize-none`}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-3 bg-[#294735] text-white py-4 rounded-xl text-sm font-semibold hover:bg-[#1F3426] transition"
                >
                  Send Enquiry on WhatsApp
                  <Send size={17} />
                </button>

                <p className="text-center text-[11px] text-gray-400">
                  Your enquiry will open in WhatsApp for you to send.
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* LOCATION MAP */}
        <section className="max-w-[1400px] mx-auto px-4 sm:px-8 pb-16 sm:pb-24">
          <div className="bg-[#EAE8DF] rounded-2xl sm:rounded-3xl overflow-hidden">
            <div className="grid lg:grid-cols-[0.7fr_1.3fr]">
              <div className="p-7 sm:p-10 lg:p-12 flex flex-col justify-center">
                <span className="text-[#A17B43] text-xs uppercase tracking-[0.25em] font-semibold">
                  Find Us
                </span>

                <h2 className="font-serif text-3xl sm:text-4xl text-[#294735] mt-4">
                  Visit Our Home Stay
                </h2>

                <p className="text-gray-600 text-sm leading-7 mt-4">
                  We are located in Bamitha, Madhya Pradesh,
                  near the beautiful destination of Khajuraho.
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Shree+Hari+Har+Kripa+Home+Stay+Bamitha"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 mt-7 bg-[#294735] text-white px-6 py-3.5 rounded-full text-xs font-semibold w-fit hover:bg-[#1F3426] transition"
                >
                  <Navigation size={16} />
                  Get Directions
                  <ArrowRight size={15} />
                </a>
              </div>

              <div className="min-h-[280px] sm:min-h-[380px] bg-[#DAD8CE]">
                <iframe
                  title="Shree Hari Har Kripa Home Stay location"
                  src="https://maps.google.com/maps?q=Bamitha%2C%20Madhya%20Pradesh&t=&z=13&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0, minHeight: "300px" }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                />
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="max-w-[1400px] mx-auto px-4 sm:px-8 pb-16">
          <div className="text-center">
            <h2 className="font-serif text-3xl sm:text-4xl text-[#294735]">
              Planning your visit?
            </h2>

            <p className="text-gray-500 text-sm mt-3">
              Explore our rooms and send us your booking enquiry.
            </p>

            <Link
              to="/rooms"
              className="inline-flex items-center gap-2 mt-6 text-[#A17B43] text-sm font-semibold hover:text-[#294735] transition"
            >
              Explore Our Rooms
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
