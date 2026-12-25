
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
  Globe,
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
  const emailAddress = "shrihariharkripahomestay@gmail.com";

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setSubmitted(false);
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

    window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    setSubmitted(true);
    setForm(initialForm);
  };

  const inputClass =
    "w-full bg-[#F8F7F2] border border-[#E8E5DA] rounded-xl px-4 py-3.5 text-sm text-[#294735] outline-none focus:border-[#A17B43] focus:ring-2 focus:ring-[#A17B43]/10 transition placeholder:text-gray-400";

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F7F2] text-[#294735]">
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#263F30]">
          <div className="absolute -right-20 -top-32 h-80 w-80 rounded-full border border-white/10 sm:h-96 sm:w-96" />
          <div className="absolute -left-24 -bottom-40 h-80 w-80 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-[1400px] px-5 py-16 sm:px-8 sm:py-24">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#D7B77C]" />
                <span className="text-xs uppercase tracking-[0.25em] text-[#D7B77C]">
                  Get in Touch · संपर्क करें
                </span>
              </div>

              <h1 className="font-serif text-4xl leading-tight text-white sm:text-6xl lg:text-7xl">
                We'd love to
                <span className="block italic text-[#D7B77C]">
                  hear from you.
                </span>
              </h1>

              <p className="mt-6 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                क्या आप Khajuraho की यात्रा की योजना बना रहे हैं?
                कमरे की बुकिंग या किसी भी जानकारी के लिए हमसे संपर्क करें।
                <span className="mt-2 block text-white/60">
                  Planning a visit to Khajuraho? Contact us for room
                  bookings, travel information or any assistance.
                </span>
              </p>
            </motion.div>
          </div>
        </section>

        {/* CONTACT CONTENT */}
        <section className="mx-auto max-w-[1400px] px-4 py-12 sm:px-8 sm:py-20">
          <div className="grid gap-8 lg:grid-cols-[0.85fr_1.15fr] lg:gap-12">
            {/* LEFT CONTACT INFO */}
            <div>
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A17B43]">
                Contact Information · संपर्क जानकारी
              </span>

              <h2 className="mt-3 font-serif text-3xl text-[#294735] sm:text-4xl">
                आइए जुड़ते हैं
              </h2>

              <p className="mt-3 max-w-md text-sm leading-7 text-gray-500">
                अपने कमरे की बुकिंग, उपलब्धता या यात्रा से जुड़ी जानकारी
                के लिए हमसे संपर्क करें।
                <span className="mt-2 block">
                  Reach out to us for room enquiries, booking information
                  or any questions about your visit.
                </span>
              </p>

              <div className="mt-8 space-y-4">
                {/* LOCATION */}
                <div className="flex gap-4 rounded-2xl border border-[#ECE9E0] bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#294735]/10 text-[#294735]">
                    <MapPin size={21} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#294735]">
                      हमारा पता / Our Location
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      Shree Hari Har Kripa Home Stay,
                      <br />
                      NH-339B, Bamitha,
                      <br />
                      Madhya Pradesh, India.
                      <br />
                      Near Khajuraho.
                    </p>
                  </div>
                </div>

                {/* PHONE */}
                <div className="flex gap-4 rounded-2xl border border-[#ECE9E0] bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#294735]/10 text-[#294735]">
                    <Phone size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#294735]">
                      फोन नंबर / Phone Number
                    </h3>

                    <a
                      href={`tel:+91${phoneNumber}`}
                      className="mt-2 block text-sm text-gray-500 transition hover:text-[#A17B43]"
                    >
                      +91 {phoneNumber}
                    </a>
                  </div>
                </div>

                {/* EMAIL */}
                <div className="flex gap-4 rounded-2xl border border-[#ECE9E0] bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#294735]/10 text-[#294735]">
                    <Mail size={20} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="text-sm font-semibold text-[#294735]">
                      ईमेल पता / Email Address
                    </h3>

                    <a
                      href={`mailto:${emailAddress}`}
                      className="mt-2 block break-all text-sm text-gray-500 transition hover:text-[#A17B43]"
                    >
                      {emailAddress}
                    </a>
                  </div>
                </div>

                {/* ENQUIRY SUPPORT */}
                <div className="flex gap-4 rounded-2xl border border-[#ECE9E0] bg-white p-5">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#294735]/10 text-[#294735]">
                    <Clock size={20} />
                  </div>

                  <div>
                    <h3 className="text-sm font-semibold text-[#294735]">
                      Enquiry Support · सहायता
                    </h3>

                    <p className="mt-2 text-sm leading-6 text-gray-500">
                      बुकिंग और अन्य जानकारी के लिए हमसे संपर्क करें।
                      <span className="mt-1 block">
                        Contact us for booking assistance and information.
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              {/* QUICK BUTTONS */}
              <div className="mt-6 grid grid-cols-2 gap-3">
                <a
                  href={`tel:+91${phoneNumber}`}
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#294735] py-3.5 text-xs font-semibold text-white transition hover:bg-[#1F3426]"
                >
                  <Phone size={16} />
                  Call Now
                </a>

                <a
                  href={`https://wa.me/91${phoneNumber}`}
                  target="_blank"
                  rel="noreferrer"
                  className="flex items-center justify-center gap-2 rounded-xl bg-[#D7B77C] py-3.5 text-xs font-semibold text-[#263F30] transition hover:bg-[#C7A66A]"
                >
                  <MessageCircle size={16} />
                  WhatsApp
                </a>

                <a
                  href={`mailto:${emailAddress}`}
                  className="col-span-2 flex items-center justify-center gap-2 rounded-xl border border-[#294735]/20 bg-white py-3.5 text-xs font-semibold text-[#294735] transition hover:bg-[#294735] hover:text-white"
                >
                  <Mail size={16} />
                  Email Us
                </a>
              </div>
            </div>

            {/* RIGHT FORM */}
            <div className="rounded-2xl border border-[#ECE9E0] bg-white p-5 shadow-sm sm:rounded-3xl sm:p-9 lg:p-10">
              <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A17B43]">
                Send an Enquiry · पूछताछ भेजें
              </span>

              <h2 className="mt-3 font-serif text-3xl text-[#294735]">
                हम आपकी कैसे मदद कर सकते हैं?
              </h2>

              <p className="mb-8 mt-3 text-sm leading-6 text-gray-500">
                नीचे दी गई जानकारी भरें और अपनी enquiry WhatsApp पर भेजें।
                <span className="mt-1 block">
                  Fill in your details and send your enquiry directly
                  through WhatsApp.
                </span>
              </p>

              {submitted && (
                <div className="mb-6 flex gap-3 rounded-xl bg-green-50 p-4 text-sm text-green-800">
                  <CheckCircle2 size={20} className="shrink-0" />
                  <div>
                    WhatsApp enquiry opened. कृपया WhatsApp में Send
                    बटन दबाकर enquiry पूरी करें।
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[#294735]">
                      पूरा नाम / Full Name *
                    </label>

                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="अपना नाम लिखें / Enter your name"
                      className={inputClass}
                      required
                    />
                  </div>

                  <div>
                    <label className="mb-2 block text-xs font-semibold text-[#294735]">
                      फोन नंबर / Phone Number *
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
                  <label className="mb-2 block text-xs font-semibold text-[#294735]">
                    ईमेल / Email Address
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
                  <label className="mb-2 block text-xs font-semibold text-[#294735]">
                    पूछताछ का विषय / Enquiry Subject *
                  </label>

                  <select
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    className={inputClass}
                  >
                    <option>Booking Enquiry</option>
                    <option>Room Information</option>
                    <option>Room Availability</option>
                    <option>Location Enquiry</option>
                    <option>Travel Information</option>
                    <option>Other Question</option>
                  </select>
                </div>

                <div>
                  <label className="mb-2 block text-xs font-semibold text-[#294735]">
                    आपका संदेश / Your Message *
                  </label>

                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="अपना संदेश लिखें / Write your message here..."
                    rows={5}
                    className={`${inputClass} resize-none`}
                    required
                  />
                </div>

                <button
                  type="submit"
                  className="flex w-full items-center justify-center gap-3 rounded-xl bg-[#294735] py-4 text-sm font-semibold text-white transition hover:bg-[#1F3426]"
                >
                  WhatsApp पर Enquiry भेजें
                  <Send size={17} />
                </button>

                <p className="text-center text-[11px] leading-5 text-gray-400">
                  आपकी enquiry WhatsApp में खुलेगी। भेजने के लिए वहाँ
                  Send बटन दबाएँ।
                  <span className="block">
                    Your enquiry will open in WhatsApp for you to send.
                  </span>
                </p>
              </form>
            </div>
          </div>
        </section>

        {/* LOCATION MAP */}
        <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8 sm:pb-24">
          <div className="overflow-hidden rounded-2xl bg-[#EAE8DF] sm:rounded-3xl">
            <div className="grid lg:grid-cols-[0.7fr_1.3fr]">
              <div className="flex flex-col justify-center p-7 sm:p-10 lg:p-12">
                <span className="text-xs font-semibold uppercase tracking-[0.22em] text-[#A17B43]">
                  Find Us · हमसे मिलें
                </span>

                <h2 className="mt-4 font-serif text-3xl text-[#294735] sm:text-4xl">
                  हमारे Home Stay आएँ
                </h2>

                <p className="mt-4 text-sm leading-7 text-gray-600">
                  हमारा Home Stay Bamitha, Madhya Pradesh में स्थित है,
                  जो Khajuraho के खूबसूरत पर्यटन स्थल के पास है।
                  <span className="mt-2 block">
                    We are located in Bamitha, Madhya Pradesh, near
                    the beautiful destination of Khajuraho.
                  </span>
                </p>

                <a
                  href="https://www.google.com/maps/search/?api=1&query=Shree+Hari+Har+Kripa+Home+Stay+Bamitha"
                  target="_blank"
                  rel="noreferrer"
                  className="mt-7 inline-flex w-fit items-center gap-2 rounded-full bg-[#294735] px-6 py-3.5 text-xs font-semibold text-white transition hover:bg-[#1F3426]"
                >
                  <Navigation size={16} />
                  Get Directions
                  <ArrowRight size={15} />
                </a>
              </div>

              <div className="min-h-[300px] bg-[#DAD8CE] sm:min-h-[380px]">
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
        <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-8">
          <div className="text-center">
            <h2 className="font-serif text-3xl text-[#294735] sm:text-4xl">
              अपनी यात्रा की योजना बना रहे हैं?
            </h2>

            <p className="mt-3 text-sm text-gray-500">
              Planning your visit? Explore our rooms and send us
              your booking enquiry.
            </p>

            <Link
              to="/rooms"
              className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-[#A17B43] transition hover:text-[#294735]"
            >
              कमरे देखें / Explore Our Rooms
              <ArrowRight size={17} />
            </Link>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
