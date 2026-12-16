
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Phone,
  Snowflake,
  CalendarDays,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";

import exterior from "../../assets/images/homestay-exterior.webp";

export default function Hero() {
  return (
    <section className="bg-[#F7F5EF]">

      {/* MAIN HERO */}
      <div className="relative min-h-[620px] lg:min-h-[700px] overflow-hidden">

        {/* Background Image */}
        <img
          src={exterior}
          alt="Shree Hari Har Kripa Home Stay"
          className="absolute inset-0 w-full h-full object-cover object-[center_30%]"
        />

        {/* Balanced Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-[#111B16]/85 via-[#111B16]/55 to-[#111B16]/15" />

        <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-black/5" />

        {/* Content */}
        <div className="relative z-10 max-w-[1440px] mx-auto min-h-[620px] lg:min-h-[700px] px-5 sm:px-10 lg:px-20 flex items-center">

          <motion.div
            initial={{ opacity: 0, y: 35 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9 }}
            className="max-w-[720px] py-16"
          >

            {/* Location */}
            <div className="flex items-center gap-3 mb-8">
              <span className="w-9 h-[1px] bg-[#D6B77F]" />
              <MapPin size={17} className="text-[#E4C58E]" />

              <span className="text-white/90 uppercase tracking-[3px] text-xs font-medium">
                Bamitha, Madhya Pradesh
              </span>
            </div>

            {/* Brand */}
            <p className="text-[#E4C58E] uppercase tracking-[4px] text-xs sm:text-sm mb-6 font-semibold">
              Shree Hari Har Kripa Home Stay
            </p>

            {/* Main Heading */}
            <h1 className="font-serif text-white text-5xl sm:text-7xl lg:text-[88px] leading-[1.08] tracking-tight">
              Comfort.
              <br />

              <span className="italic text-[#E4C58E]">
                Care.
              </span>

              <br />

              Hospitality.
            </h1>

            {/* Description */}
            <p className="text-white/85 text-base sm:text-lg leading-8 max-w-[520px] mt-7">
              A welcoming place to relax and enjoy a comfortable
              stay. Choose from our AC and Non-AC rooms
              at Shree Hari Har Kripa Home Stay, Bamitha.
            </p>

            {/* Buttons */}
            <div className="flex flex-wrap gap-4 mt-9">

              <Link
                to="/booking"
                className="group bg-[#D0AC73] hover:bg-[#E2C28D] text-[#17291E] px-7 sm:px-8 py-4 flex items-center gap-4 transition-all duration-300 font-semibold text-sm rounded-sm"
              >
                Book Your Stay

                <ArrowRight
                  size={18}
                  className="group-hover:translate-x-1 transition-transform"
                />
              </Link>

              <Link
                to="/rooms"
                className="border border-white/80 hover:bg-white hover:text-[#263D30] text-white px-7 sm:px-8 py-4 transition-all duration-300 text-sm font-medium rounded-sm"
              >
                Explore Rooms
              </Link>

            </div>

            {/* Contact */}
            <a
              href="tel:9893520532"
              className="inline-flex items-center gap-3 mt-9 text-white/90 hover:text-[#E4C58E] transition text-sm"
            >
              <Phone size={16} />
              +91 99932 63606
            </a>

          </motion.div>

          {/* Right Side Vertical Text */}
          <div className="hidden xl:block absolute right-12 bottom-14 [writing-mode:vertical-rl] text-white/80 text-[10px] tracking-[5px] uppercase">
            A Comfortable Stay In Bamitha
          </div>

          {/* Bottom Image Indicator */}
          <div className="hidden md:flex absolute bottom-10 right-20 items-center gap-3 text-white/80">
            <span className="w-10 h-[1px] bg-[#D6B77F]" />
            <span className="text-xs tracking-widest uppercase">
              Discover Our Home Stay
            </span>
          </div>

        </div>
      </div>

      {/* RESERVATION PANEL */}
      <div className="relative z-20 max-w-[1280px] mx-auto px-5 sm:px-8 py-8">

        <div className="bg-white shadow-[0_12px_45px_rgba(0,0,0,0.07)] border border-[#ECE8DF] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4">

          {/* LOCATION */}
          <div className="p-6 lg:p-7 flex items-center gap-4 border-b sm:border-r lg:border-b-0 border-[#EAE7DE]">
            <div className="w-12 h-12 bg-[#F7F5EF] flex items-center justify-center rounded-full shrink-0">
              <MapPin size={22} className="text-[#AE8750]" />
            </div>

            <div>
              <p className="text-[10px] tracking-[2px] uppercase text-gray-400">
                Location
              </p>

              <p className="font-serif text-lg text-[#294735] mt-1">
                Bamitha, MP
              </p>
            </div>
          </div>

          {/* ROOMS */}
          <div className="p-6 lg:p-7 flex items-center gap-4 border-b lg:border-b-0 lg:border-r border-[#EAE7DE]">
            <div className="w-12 h-12 bg-[#F7F5EF] flex items-center justify-center rounded-full shrink-0">
              <Snowflake size={22} className="text-[#AE8750]" />
            </div>

            <div>
              <p className="text-[10px] tracking-[2px] uppercase text-gray-400">
                Room Options
              </p>

              <p className="font-serif text-lg text-[#294735] mt-1">
                AC & Non-AC
              </p>
            </div>
          </div>

          {/* HOSPITALITY */}
          <div className="p-6 lg:p-7 flex items-center gap-4">
            <div className="w-12 h-12 bg-[#F7F5EF] flex items-center justify-center rounded-full shrink-0">
              <Users size={22} className="text-[#AE8750]" />
            </div>

            <div>
              <p className="text-[10px] tracking-[2px] uppercase text-gray-400">
                Hospitality
              </p>

              <p className="font-serif text-lg text-[#294735] mt-1">
                Warm Welcome
              </p>
            </div>
          </div>

          {/* BOOKING BUTTON */}
          <div className="p-5 flex items-center">
            <Link
              to="/booking"
              className="w-full min-h-[58px] bg-[#294735] text-white flex items-center justify-center gap-3 hover:bg-[#1C3325] transition-all duration-300 text-sm font-semibold"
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
