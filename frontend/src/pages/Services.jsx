
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  BedDouble,
  ShieldCheck,
  HeartHandshake,
  MapPin,
  CalendarCheck,
  ArrowRight,
  Check,
  Phone,
  Sparkles,
  Home,
  ChevronRight,
} from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const experiences = [
  {
    icon: BedDouble,
    title: "Comfortable Accommodation",
    description: "Explore our room options and choose a space that suits your stay.",
  },
  {
    icon: Home,
    title: "Homely Atmosphere",
    description: "A welcoming place to relax during your visit to the Khajuraho region.",
  },
  {
    icon: HeartHandshake,
    title: "Guest Hospitality",
    description: "A simple and pleasant homestay experience for every visitor.",
  },
  {
    icon: ShieldCheck,
    title: "Guest Convenience",
    description: "Find useful room and booking information before your visit.",
  },
  {
    icon: MapPin,
    title: "Convenient Location",
    description: "Located in Bamitha, Madhya Pradesh, near Khajuraho.",
  },
  {
    icon: CalendarCheck,
    title: "Easy Booking Enquiry",
    description: "Share your preferred dates to enquire about your stay.",
  },
];

const highlights = [
  "Different room options to explore",
  "Simple booking enquiry process",
  "A welcoming homestay atmosphere",
  "Located in Bamitha near Khajuraho",
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0 },
};

export default function Services() {
  return (
    <>
      <Navbar />

      <main className="overflow-x-hidden bg-[#FAF9F6]">

        {/* MOBILE FIRST HERO */}
        <section className="relative flex min-h-[490px] items-center overflow-hidden bg-[#20392B] sm:min-h-[540px] lg:min-h-[620px]">
          <img
            src="/images/homestay-exterior.webp"
            alt="Shree Hari Har Kripa Home Stay"
            className="absolute inset-0 h-full w-full object-cover opacity-40"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-b from-[#14291e]/70 via-[#20392B]/70 to-[#14291e]" />

          <div className="relative mx-auto w-full max-w-7xl px-5 py-16 sm:px-8 lg:py-24">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              transition={{ duration: 0.7 }}
              className="max-w-2xl"
            >
              <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#D7B77C]/40 bg-black/20 px-3.5 py-2">
                <Sparkles size={13} className="text-[#D7B77C]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#D7B77C] sm:text-xs">
                  Shree Hari Har Kripa Home Stay
                </span>
              </div>

              <h1 className="text-[38px] font-semibold leading-[1.12] tracking-tight text-white sm:text-5xl md:text-6xl lg:text-7xl">
                A Place to Stay,
                <span className="mt-1 block font-serif italic text-[#D7B77C]">
                  A Place to Relax.
                </span>
              </h1>

              <p className="mt-5 max-w-lg text-sm leading-7 text-white/75 sm:text-base sm:leading-8">
                Discover a welcoming homestay experience in Bamitha,
                near the beautiful Khajuraho region.
              </p>

              <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                <Link
                  to="/rooms"
                  className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#D7B77C] px-6 py-3.5 text-sm font-bold text-[#20392B] transition hover:bg-white sm:w-auto"
                >
                  Explore Our Rooms
                  <ArrowRight size={17} />
                </Link>

                <Link
                  to="/booking"
                  className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/40 bg-white/5 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#20392B] sm:w-auto"
                >
                  Make An Enquiry
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-0 left-0 right-0 border-t border-white/15 bg-black/20 px-5 py-3 backdrop-blur-sm">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3">
              <span className="text-[9px] font-semibold tracking-wider text-white/70 sm:text-xs">
                A WELCOMING STAY EXPERIENCE
              </span>
              <span className="flex items-center gap-1.5 text-[10px] text-white/80 sm:text-xs">
                <MapPin size={13} className="text-[#D7B77C]" />
                Bamitha, MP
              </span>
            </div>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2 lg:gap-16">

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ duration: 0.6 }}
            >
              <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B58A45] sm:text-xs">
                <span className="h-px w-7 bg-[#B58A45]" />
                ABOUT THE EXPERIENCE
              </p>

              <h2 className="text-[30px] font-semibold leading-tight text-[#294735] sm:text-4xl lg:text-5xl">
                Simple Comfort.
                <span className="block font-serif italic text-[#B58A45]">
                  Memorable Moments.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                Shree Hari Har Kripa Home Stay welcomes visitors
                looking for a place to stay in Bamitha, near Khajuraho.
                Explore our accommodation options and plan your visit
                with ease.
              </p>

              <div className="mt-6 space-y-3.5">
                {highlights.map((item) => (
                  <div key={item} className="flex items-start gap-3">
                    <div className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#EDE9DD] text-[#294735]">
                      <Check size={14} />
                    </div>
                    <span className="text-sm leading-6 text-[#294735]">
                      {item}
                    </span>
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="mt-7 inline-flex items-center gap-2 border-b border-[#B58A45] pb-1.5 text-sm font-bold text-[#294735]"
              >
                Discover Our Home Stay
                <ArrowRight size={16} />
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <img
                src="/images/room-bedroom.webp"
                alt="Home Stay Room"
                className="h-[260px] w-full rounded-2xl object-cover shadow-lg sm:h-[380px] lg:h-[470px]"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <div className="absolute bottom-3 left-3 right-3 rounded-xl border border-white/60 bg-white/95 p-4 shadow-lg backdrop-blur sm:bottom-5 sm:left-5 sm:right-5 sm:p-5">
                <p className="text-[9px] font-bold uppercase tracking-[0.2em] text-[#B58A45] sm:text-[10px]">
                  YOUR HOME AWAY FROM HOME
                </p>
                <h3 className="mt-1 text-base font-bold text-[#294735] sm:text-xl">
                  Welcome to a Comfortable Stay
                </h3>
              </div>
            </motion.div>
          </div>
        </section>

        {/* EXPERIENCE CARDS */}
        <section className="bg-[#F1F0E9] px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <div className="mx-auto max-w-7xl">

            <div className="mb-9 sm:mb-12">
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B58A45] sm:text-xs">
                <span className="h-px w-7 bg-[#B58A45]" />
                THE EXPERIENCE
              </p>

              <h2 className="text-[30px] font-semibold leading-tight text-[#294735] sm:text-4xl lg:text-5xl">
                A Stay Made
                <span className="block font-serif italic text-[#B58A45]">
                  Simple & Comfortable.
                </span>
              </h2>

              <p className="mt-4 max-w-xl text-sm leading-7 text-gray-600">
                Explore the basic aspects of your stay and find
                the information you need before your visit.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
              {experiences.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                    variants={fadeUp}
                    transition={{
                      duration: 0.45,
                      delay: index * 0.05,
                    }}
                    className="group flex gap-4 rounded-2xl border border-[#e6e2d8] bg-[#FAF9F6] p-4 transition duration-300 hover:border-[#D7B77C] hover:bg-white hover:shadow-lg sm:block sm:p-6 lg:p-7"
                  >
                    <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#294735] text-[#D7B77C] transition group-hover:bg-[#D7B77C] group-hover:text-[#294735] sm:mb-5 sm:h-12 sm:w-12">
                      <Icon size={21} />
                    </div>

                    <div className="min-w-0">
                      <h3 className="text-sm font-bold leading-5 text-[#294735] sm:text-lg sm:leading-6">
                        {item.title}
                      </h3>

                      <p className="mt-1.5 text-xs leading-6 text-gray-500 sm:mt-3 sm:text-sm sm:leading-7">
                        {item.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* ROOMS SECTION */}
        <section className="px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-9 lg:grid-cols-2 lg:gap-16">
            <div className="relative">
              <img
                src="/images/corridor.webp"
                alt="Home Stay Interior"
                className="h-[250px] w-full rounded-2xl object-cover sm:h-[360px] lg:h-[440px]"
                onError={(e) => {
                  e.currentTarget.style.display = "none";
                }}
              />

              <div className="absolute -bottom-4 right-3 max-w-[205px] rounded-xl bg-[#294735] p-4 text-white shadow-xl sm:-bottom-5 sm:right-5 sm:max-w-[240px] sm:p-6">
                <BedDouble size={23} className="mb-3 text-[#D7B77C]" />
                <p className="text-base font-bold sm:text-lg">
                  Find Your Room
                </p>
                <p className="mt-1 text-xs leading-5 text-white/65">
                  Explore available room categories.
                </p>
              </div>
            </div>

            <div className="pt-5 lg:pl-6">
              <p className="mb-3 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B58A45] sm:text-xs">
                <span className="h-px w-7 bg-[#B58A45]" />
                ACCOMMODATION
              </p>

              <h2 className="text-[30px] font-semibold leading-tight text-[#294735] sm:text-4xl lg:text-5xl">
                Choose a Room
                <span className="block font-serif italic text-[#B58A45]">
                  That Suits You.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-gray-600 sm:text-base sm:leading-8">
                Explore the available room categories and select
                an option that matches your travel requirements.
              </p>

              <Link
                to="/rooms"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#294735] px-6 py-3.5 text-sm font-bold text-white transition hover:bg-[#20392B] sm:inline-flex sm:w-auto"
              >
                Explore All Rooms
                <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </section>

        {/* LOCATION */}
        <section className="bg-[#20392B] px-5 py-14 text-white sm:px-8 sm:py-20 lg:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div>
              <p className="mb-4 flex items-center gap-2 text-[10px] font-bold uppercase tracking-[0.22em] text-[#D7B77C] sm:text-xs">
                <span className="h-px w-7 bg-[#D7B77C]" />
                OUR LOCATION
              </p>

              <h2 className="text-[32px] font-semibold leading-tight sm:text-4xl lg:text-5xl">
                Your Stay in
                <span className="block font-serif italic text-[#D7B77C]">
                  Bamitha.
                </span>
              </h2>

              <p className="mt-5 text-sm leading-7 text-white/65 sm:text-base sm:leading-8">
                Visit Shree Hari Har Kripa Home Stay in Bamitha,
                Madhya Pradesh, near the Khajuraho area. Explore
                our accommodation and plan your stay.
              </p>

              <div className="mt-6 flex items-center gap-3 rounded-xl border border-white/10 bg-white/5 p-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white/10 text-[#D7B77C]">
                  <MapPin size={20} />
                </div>
                <div>
                  <p className="text-sm font-semibold">Bamitha, Madhya Pradesh</p>
                  <p className="mt-0.5 text-xs text-white/50">Near Khajuraho</p>
                </div>
              </div>

              <Link
                to="/contact"
                className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl bg-[#D7B77C] px-6 py-3.5 text-sm font-bold text-[#20392B] transition hover:bg-white sm:inline-flex sm:w-auto"
              >
                Contact Us
                <ArrowRight size={17} />
              </Link>
            </div>

            <img
              src="/images/homestay-exterior.webp"
              alt="Home Stay Exterior"
              className="h-[250px] w-full rounded-2xl object-cover sm:h-[360px] lg:h-[420px]"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />
          </div>
        </section>

        {/* CTA */}
        <section className="px-5 py-14 sm:px-8 sm:py-20 lg:py-24">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ duration: 0.6 }}
            className="mx-auto max-w-5xl rounded-3xl border border-[#e8e3d7] bg-white px-5 py-10 text-center shadow-sm sm:px-10 sm:py-14 lg:px-16 lg:py-16"
          >
            <div className="mx-auto mb-5 flex h-12 w-12 items-center justify-center rounded-full bg-[#F1F0E9] text-[#B58A45] sm:h-14 sm:w-14">
              <CalendarCheck size={24} />
            </div>

            <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#B58A45] sm:text-xs">
              PLAN YOUR VISIT
            </p>

            <h2 className="text-[28px] font-semibold leading-tight text-[#294735] sm:text-4xl lg:text-5xl">
              We Would Be Happy
              <span className="block font-serif italic text-[#B58A45]">
                To Welcome You.
              </span>
            </h2>

            <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500">
              Explore our rooms and send a booking enquiry for
              your preferred dates.
            </p>

            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                to="/booking"
                className="flex items-center justify-center gap-2 rounded-xl bg-[#294735] px-7 py-3.5 text-sm font-bold text-white transition hover:bg-[#20392B]"
              >
                Enquire For Your Stay
                <ArrowRight size={17} />
              </Link>

              <a
                href="tel:9893520532"
                className="flex items-center justify-center gap-2 rounded-xl border border-[#294735]/20 px-7 py-3.5 text-sm font-bold text-[#294735] transition hover:bg-[#F1F0E9]"
              >
                <Phone size={17} />
                Call Us
              </a>
            </div>
          </motion.div>
        </section>

      </main>

      <Footer />
    </>
  );
}
