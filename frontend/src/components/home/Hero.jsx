
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Phone,
  BedDouble,
  CalendarDays,
  Users,
  Sparkles,
  ShieldCheck,
} from "lucide-react";
import { Link } from "react-router-dom";

import exterior from "../../assets/images/homestay-exterior-optimized.webp";
import mptbLogo from "../../assets/images/mptb-logo.webp";

export default function Hero() {
  return (
    <section className="overflow-hidden bg-[#F7F5EF]">

      {/* ================= HERO SECTION ================= */}
      <div className="relative min-h-[700px] overflow-hidden lg:min-h-[780px]">

        {/* Background */}
        <img
          src={exterior}
          alt="Shree Hari Har Kripa Home Stay Bamitha"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
        />

        {/* Premium Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#101C15]/95 via-[#101C15]/75 to-[#101C15]/25" />

        <div className="absolute inset-0 bg-gradient-to-t from-[#101C15]/75 via-transparent to-black/10" />

        {/* Decorative Circles */}
        <div className="absolute -left-48 top-20 h-[500px] w-[500px] rounded-full border border-white/10" />
        <div className="absolute -left-36 top-32 h-[380px] w-[380px] rounded-full border border-white/10" />

        {/* Content Container */}
        <div className="relative z-10 mx-auto flex min-h-[700px] max-w-[1440px] items-center px-5 py-14 sm:px-10 lg:min-h-[780px] lg:px-20">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-[850px]"
          >

            {/* MPTB REGISTRATION BADGE */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2, duration: 0.8 }}
              className="mb-8 inline-flex max-w-full items-center gap-3 rounded-2xl border border-[#D6B77F]/60 bg-white p-2.5 pr-4 shadow-[0_12px_40px_rgba(0,0,0,0.22)] sm:gap-4 sm:p-3 sm:pr-6"
            >

              {/* MPTB LOGO */}
              <div className="flex h-[65px] w-[65px] shrink-0 items-center justify-center rounded-xl bg-[#FAF9F5] p-1.5 sm:h-[82px] sm:w-[82px]">
                <img
                  src={mptbLogo}
                  alt="Madhya Pradesh Tourism Board Logo"
                  className="h-full w-full object-contain"
                />
              </div>

              {/* Registration Details */}
              <div className="min-w-0">
                <div className="mb-1.5 flex items-center gap-2">
                  <ShieldCheck
                    size={14}
                    className="shrink-0 text-[#A17B45]"
                  />

                  <span className="text-[9px] font-bold uppercase tracking-[1.5px] text-[#A17B45] sm:text-[10px]">
                    Tourism Registration
                  </span>
                </div>

                <h3 className="font-serif text-sm font-bold leading-tight text-[#294735] sm:text-lg">
                  Madhya Pradesh Tourism
                </h3>

                <p className="mt-1 text-[10px] font-medium text-gray-600 sm:text-xs">
                  Registered with Tourism Board
                </p>
              </div>

            </motion.div>

            {/* LOCATION */}
            <div className="mb-6 flex items-center gap-3">
              <span className="h-px w-10 bg-[#D6B77F]" />

              <MapPin size={17} className="shrink-0 text-[#E4C58E]" />

              <span className="text-[10px] font-medium uppercase tracking-[2px] text-white/90 sm:text-xs sm:tracking-[3px]">
                Bamitha, Near Khajuraho, Madhya Pradesh
              </span>
            </div>

            {/* MAIN HINDI HEADING */}
            <motion.h1
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.35, duration: 0.8 }}
              className="font-serif text-[42px] font-bold leading-[1.3] tracking-tight text-white sm:text-6xl lg:text-[78px]"
            >
              श्री हरिहर कृपा

              <br />

              <span className="text-[#E4C58E]">
                होमस्टे
              </span>
            </motion.h1>

            {/* ENGLISH NAME */}
            <p className="mt-3 text-lg font-medium tracking-wide text-white/95 sm:text-2xl">
              Shree Harihar Kripa Home Stay
            </p>

            {/* DECORATIVE DIVIDER */}
            <div className="my-6 flex items-center gap-3">
              <span className="h-[2px] w-14 bg-[#D6B77F]" />

              <Sparkles size={17} className="text-[#E4C58E]" />

              <span className="h-px w-10 bg-white/40" />
            </div>

            {/* HINDI TAGLINE */}
            <p className="max-w-[720px] text-lg leading-[1.9] text-white sm:text-[22px]">
              खजुराहो में सनातन संस्कृति, शांति और घर जैसे
              अपनेपन का संगम।
            </p>

            {/* ENGLISH TAGLINE */}
            <p className="mt-2 max-w-[680px] font-serif text-base italic leading-8 text-[#E4C58E] sm:text-xl">
              Experience Divine Hospitality &amp; Serene Comfort
              near Khajuraho.
            </p>

            {/* ACTION BUTTONS */}
            <div className="mt-9 flex flex-col gap-3 min-[420px]:flex-row min-[420px]:flex-wrap">

              {/* BOOK NOW */}
              <Link
                to="/booking"
                className="group inline-flex min-h-[56px] items-center justify-center gap-4 rounded-sm bg-[#D0AC73] px-8 text-sm font-bold text-[#17291E] shadow-lg transition-all duration-300 hover:-translate-y-1 hover:bg-[#E2C28D] hover:shadow-xl"
              >
                Book Your Stay

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              {/* EXPLORE ROOMS */}
              <Link
                to="/rooms"
                className="inline-flex min-h-[56px] items-center justify-center rounded-sm border border-white/70 bg-white/5 px-8 text-sm font-semibold text-white backdrop-blur-sm transition-all duration-300 hover:bg-white hover:text-[#263D30]"
              >
                Explore Rooms
              </Link>

            </div>

            {/* CONTACT NUMBER */}
            <a
              href="tel:+919893520532"
              className="mt-8 inline-flex items-center gap-3 text-sm font-medium text-white/90 transition hover:text-[#E4C58E]"
            >
              <span className="flex h-10 w-10 items-center justify-center rounded-full border border-white/30 bg-white/5">
                <Phone size={16} />
              </span>

              <span>
                <span className="block text-[9px] uppercase tracking-[2px] text-white/60">
                  Call For Reservation
                </span>

                <span className="mt-0.5 block font-semibold">
                  +91 98935 20532
                </span>
              </span>
            </a>

          </motion.div>

          {/* RIGHT SIDE VERTICAL TEXT */}
          <div className="absolute bottom-24 right-10 hidden [writing-mode:vertical-rl] text-[10px] uppercase tracking-[5px] text-white/75 xl:block">
            Divine Hospitality • Serene Comfort
          </div>

          {/* BOTTOM RIGHT TEXT */}
          <div className="absolute bottom-12 right-16 hidden items-center gap-3 text-white/80 lg:flex">
            <span className="h-px w-10 bg-[#D6B77F]" />

            <span className="text-[10px] uppercase tracking-[3px]">
              Your Peaceful Stay Near Khajuraho
            </span>
          </div>

        </div>
      </div>

      {/* ================= INFORMATION PANEL ================= */}
      <div className="relative z-20 mx-auto max-w-[1280px] px-5 py-8 sm:px-8 lg:py-10">

        <div className="grid grid-cols-1 overflow-hidden border border-[#EAE5D9] bg-white shadow-[0_15px_50px_rgba(0,0,0,0.08)] sm:grid-cols-2 lg:grid-cols-4">

          {/* LOCATION */}
          <div className="flex items-center gap-4 border-b border-[#EAE5D9] p-6 sm:border-r lg:border-b-0 lg:p-7">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7F5EF]">
              <MapPin size={22} className="text-[#AE8750]" />
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gray-400">
                Our Location
              </p>

              <p className="mt-1 font-serif text-lg text-[#294735]">
                Bamitha, MP
              </p>
            </div>

          </div>

          {/* ROOMS */}
          <div className="flex items-center gap-4 border-b border-[#EAE5D9] p-6 sm:border-b-0 sm:border-r lg:p-7">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7F5EF]">
              <BedDouble size={22} className="text-[#AE8750]" />
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gray-400">
                Accommodation
              </p>

              <p className="mt-1 font-serif text-lg text-[#294735]">
                Deluxe & Comfort
              </p>
            </div>

          </div>

          {/* HOSPITALITY */}
          <div className="flex items-center gap-4 border-b border-[#EAE5D9] p-6 sm:border-r sm:border-b-0 lg:p-7">

            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7F5EF]">
              <Users size={22} className="text-[#AE8750]" />
            </div>

            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[2px] text-gray-400">
                Experience
              </p>

              <p className="mt-1 font-serif text-lg text-[#294735]">
                Warm Hospitality
              </p>
            </div>

          </div>

          {/* BOOKING */}
          <div className="flex items-center p-5 lg:p-6">

            <Link
              to="/booking"
              className="group flex min-h-[58px] w-full items-center justify-center gap-3 bg-[#294735] px-4 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1C3325]"
            >
              <CalendarDays size={19} />

              Make a Reservation

              <ArrowRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>

          </div>

        </div>
      </div>

    </section>
  );
}
