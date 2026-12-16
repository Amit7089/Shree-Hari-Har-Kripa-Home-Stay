
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Phone,
  BedDouble,
  CalendarDays,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

// Optimized Exterior Image
import exterior from "../../assets/images/homestay-exterior-optimized.webp";

export default function Hero() {
  return (
    <section className="bg-[#F7F5EF]">

      {/* MAIN HERO */}
      <div className="relative min-h-[620px] overflow-hidden lg:min-h-[700px]">

        {/* Background Image */}
        <img
          src={exterior}
          alt="Shree Hari Har Kripa Home Stay"
          fetchPriority="high"
          loading="eager"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[center_30%]"
        />

        {/* Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111B16]/85 via-[#111B16]/55 to-[#111B16]/15" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />

        {/* Content */}
        <div className="relative z-10 mx-auto flex min-h-[620px] max-w-[1440px] items-center px-5 sm:px-10 lg:min-h-[700px] lg:px-20">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-[720px] py-16"
          >

            {/* Location */}
            <div className="mb-8 flex items-center gap-3">
              <span className="h-px w-9 bg-[#D6B77F]" />

              <MapPin size={17} className="text-[#E4C58E]" />

              <span className="text-xs font-medium uppercase tracking-[3px] text-white/90">
                Bamitha, Madhya Pradesh
              </span>
            </div>

            {/* Brand */}
            <p className="mb-6 text-xs font-semibold uppercase tracking-[4px] text-[#E4C58E] sm:text-sm">
              Shree Hari Har Kripa Home Stay
            </p>

            {/* Main Heading */}
            <h1 className="font-serif text-5xl leading-[1.08] tracking-tight text-white sm:text-7xl lg:text-[88px]">
              Comfort.
              <br />

              <span className="italic text-[#E4C58E]">
                Care.
              </span>

              <br />

              Hospitality.
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-[520px] text-base leading-8 text-white/85 sm:text-lg">
              A welcoming place to relax and enjoy a comfortable
              stay. Discover our thoughtfully designed Deluxe
              and Comfort Rooms at Shree Hari Har Kripa Home Stay, Bamitha.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-wrap gap-4">

              <Link
                to="/booking"
                className="group flex items-center gap-4 rounded-sm bg-[#D0AC73] px-7 py-4 text-sm font-semibold text-[#17291E] transition-all duration-300 hover:bg-[#E2C28D] sm:px-8"
              >
                Book Your Stay

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <Link
                to="/rooms"
                className="rounded-sm border border-white/80 px-7 py-4 text-sm font-medium text-white transition-all duration-300 hover:bg-white hover:text-[#263D30] sm:px-8"
              >
                Explore Rooms
              </Link>

            </div>

            {/* Updated Contact Number */}
            <a
              href="tel:+919893520532"
              className="mt-9 inline-flex items-center gap-3 text-sm text-white/90 transition hover:text-[#E4C58E]"
            >
              <Phone size={16} />
              +91 98935 20532
            </a>

          </motion.div>

          {/* Right Side Vertical Text */}
          <div className="absolute bottom-14 right-12 hidden [writing-mode:vertical-rl] text-[10px] uppercase tracking-[5px] text-white/80 xl:block">
            A Comfortable Stay In Bamitha
          </div>

          {/* Bottom Image Indicator */}
          <div className="absolute bottom-10 right-20 hidden items-center gap-3 text-white/80 md:flex">
            <span className="h-px w-10 bg-[#D6B77F]" />

            <span className="text-xs uppercase tracking-widest">
              Discover Our Home Stay
            </span>
          </div>

        </div>
      </div>

      {/* RESERVATION PANEL */}
      <div className="relative z-20 mx-auto max-w-[1280px] px-5 py-8 sm:px-8">

        <div className="grid grid-cols-1 border border-[#ECE8DF] bg-white shadow-[0_12px_45px_rgba(0,0,0,0.07)] sm:grid-cols-2 lg:grid-cols-4">

          {/* LOCATION */}
          <div className="flex items-center gap-4 border-b border-[#EAE7DE] p-6 sm:border-r lg:border-b-0 lg:p-7">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7F5EF]">
              <MapPin size={22} className="text-[#AE8750]" />
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[2px] text-gray-400">
                Location
              </p>

              <p className="mt-1 font-serif text-lg text-[#294735]">
                Bamitha, MP
              </p>
            </div>
          </div>

          {/* ROOM OPTIONS */}
          <div className="flex items-center gap-4 border-b border-[#EAE7DE] p-6 sm:border-r lg:border-b-0 lg:p-7">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7F5EF]">
              <BedDouble size={22} className="text-[#AE8750]" />
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[2px] text-gray-400">
                Room Options
              </p>

              <p className="mt-1 font-serif text-lg text-[#294735]">
                Deluxe & Comfort
              </p>
            </div>
          </div>

          {/* HOSPITALITY */}
          <div className="flex items-center gap-4 p-6 lg:p-7">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#F7F5EF]">
              <Users size={22} className="text-[#AE8750]" />
            </div>

            <div>
              <p className="text-[10px] uppercase tracking-[2px] text-gray-400">
                Hospitality
              </p>

              <p className="mt-1 font-serif text-lg text-[#294735]">
                Warm Welcome
              </p>
            </div>
          </div>

          {/* BOOKING BUTTON */}
          <div className="flex items-center p-5">
            <Link
              to="/booking"
              className="flex min-h-[58px] w-full items-center justify-center gap-3 bg-[#294735] text-sm font-semibold text-white transition-all duration-300 hover:bg-[#1C3325]"
            >
              <CalendarDays size={19} />
              Make a Reservation
            </Link>
          </div>

        </div>
      </div>

    </section>
  );
}
