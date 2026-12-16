
import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Heart,
  BedDouble,
  Utensils,
  Car,
  Landmark,
  Sparkles,
  Coffee,
  Leaf,
} from "lucide-react";

import { Link } from "react-router-dom";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

// Optimized and existing images
import receptionLobby from "../assets/images/premium-reception-lobby-01.png";
import bedroom1 from "../assets/images/deluxe-bedroom-orange-01-optimized.webp";
import bedroom2 from "../assets/images/deluxe-bedroom-orange-02.png";
import staircase from "../assets/images/staircase.webp";

// Animation Variants
const fadeUp = {
  hidden: { opacity: 0, y: 35 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

// ABOUT HIGHLIGHTS
const highlights = [
  {
    icon: BedDouble,
    title: "Comfortable Rooms",
    description:
      "Relax in thoughtfully designed rooms with a welcoming atmosphere.",
  },
  {
    icon: Utensils,
    title: "Food & Refreshments",
    description:
      "Enjoy food and soft drink services during your stay.",
  },
  {
    icon: Car,
    title: "Transport Services",
    description:
      "Convenient transport assistance for exploring nearby attractions.",
  },
  {
    icon: Landmark,
    title: "Temple Tours",
    description:
      "Explore the famous temples and cultural attractions of Khajuraho.",
  },
];

// FACILITIES
const facilities = [
  {
    icon: BedDouble,
    title: "Room Services",
    description: "A comfortable and relaxing room experience.",
  },
  {
    icon: Car,
    title: "Transport",
    description: "Transport assistance for local travel.",
  },
  {
    icon: Landmark,
    title: "Local Temple Tour",
    description: "Explore the beautiful temples of Khajuraho.",
  },
  {
    icon: Utensils,
    title: "Food & Soft Drinks",
    description: "Food and refreshment services for guests.",
  },
  {
    icon: Coffee,
    title: "Travel Assistance",
    description: "Flight and train ticket booking assistance.",
  },
  {
    icon: Sparkles,
    title: "Laundry Services",
    description: "Laundry assistance for a convenient stay.",
  },
];

export default function About() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#FAF9F5]">

        {/* HERO SECTION */}
        <section className="relative flex min-h-[480px] items-center overflow-hidden bg-[#20392B] md:min-h-[570px]">

          <img
            src={receptionLobby}
            alt="Shree Hari Har Kripa Home Stay Reception"
            loading="eager"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover opacity-35"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#14291D]/95 via-[#20392B]/75 to-transparent" />

          <div className="relative mx-auto w-full max-w-[1440px] px-5 py-24 md:px-10 lg:px-16">

            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeUp}
              className="max-w-3xl"
            >
              <div className="mb-6 flex items-center gap-3">
                <span className="h-px w-10 bg-[#D4B77F]" />

                <p className="text-xs font-semibold uppercase tracking-[4px] text-[#D4B77F]">
                  Discover Our Story
                </p>
              </div>

              <h1 className="font-serif text-5xl leading-tight text-white md:text-7xl">
                A Place to Stay,
                <br />
                <span className="italic text-[#D4B77F]">
                  A Feeling to Remember.
                </span>
              </h1>

              <p className="mt-7 max-w-xl text-sm leading-8 text-white/80 md:text-base">
                Welcome to Shree Hari Har Kripa Home Stay,
                your welcoming place to relax, explore and
                experience the beauty of Khajuraho.
              </p>

              <div className="mt-9 flex flex-wrap gap-4">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-3 bg-[#D4B77F] px-7 py-4 text-sm font-semibold text-[#20392B] transition hover:bg-white"
                >
                  Book Your Stay
                  <ArrowRight size={18} />
                </Link>

                <Link
                  to="/gallery"
                  className="inline-flex items-center gap-3 border border-white/50 px-7 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#20392B]"
                >
                  Explore Gallery
                </Link>
              </div>
            </motion.div>
          </div>

          <div className="absolute bottom-8 right-8 hidden items-center gap-3 text-white/80 md:flex">
            <MapPin size={18} className="text-[#D4B77F]" />
            <span className="text-sm tracking-wide">
              Bamitha, Khajuraho, Madhya Pradesh
            </span>
          </div>
        </section>

        {/* OUR STORY */}
        <section className="px-5 py-20 md:py-28">
          <div className="mx-auto grid max-w-[1300px] items-center gap-14 lg:grid-cols-2 lg:gap-20">

            {/* IMAGES */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="relative"
            >
              <div className="overflow-hidden rounded-sm">
                <img
                  src={bedroom1}
                  alt="Deluxe room at our homestay"
                  loading="lazy"
                  decoding="async"
                  className="h-[420px] w-full object-cover transition duration-700 hover:scale-105 md:h-[530px]"
                />
              </div>

              <div className="absolute -bottom-8 -right-3 w-[58%] overflow-hidden border-[8px] border-[#FAF9F5] md:-right-8">
                <img
                  src={bedroom2}
                  alt="Comfortable guest room"
                  loading="lazy"
                  decoding="async"
                  className="h-[170px] w-full object-cover md:h-[220px]"
                />
              </div>

              <div className="absolute -left-3 top-8 flex h-20 w-20 items-center justify-center rounded-full bg-[#294735] text-[#D4B77F] md:-left-8 md:h-24 md:w-24">
                <Leaf size={38} strokeWidth={1.2} />
              </div>
            </motion.div>

            {/* CONTENT */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="pt-5 lg:pt-0"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="h-px w-9 bg-[#B58A45]" />

                <p className="text-xs font-semibold uppercase tracking-[3px] text-[#A98149]">
                  About Our Homestay
                </p>
              </div>

              <h2 className="font-serif text-4xl leading-tight text-[#294735] md:text-5xl">
                Welcome to
                <br />
                <span className="italic text-[#B58A45]">
                  Your Home Away From Home.
                </span>
              </h2>

              <p className="mt-7 text-sm leading-8 text-gray-600">
                Shree Hari Har Kripa Home Stay welcomes you
                to enjoy a comfortable and peaceful stay
                near the beautiful destination of Khajuraho.
              </p>

              <p className="mt-5 text-sm leading-8 text-gray-600">
                Whether you are visiting for sightseeing,
                exploring the famous temples or spending
                quality time with your loved ones, our
                aim is to make your stay convenient and
                memorable.
              </p>

              <p className="mt-5 text-sm leading-8 text-gray-600">
                From comfortable accommodation to travel
                assistance and local experiences, we want
                to help you enjoy every moment of your visit.
              </p>

              <div className="mt-9 flex items-center gap-4 border-t border-[#E5E0D5] pt-7">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#EDEDE4] text-[#294735]">
                  <Heart size={22} />
                </div>

                <div>
                  <h3 className="font-serif text-lg text-[#294735]">
                    Hospitality with Care
                  </h3>

                  <p className="mt-1 text-xs text-gray-500">
                    Making every guest feel welcome.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* HIGHLIGHTS */}
        <section className="bg-[#20392B] px-5 py-20 md:py-24">
          <div className="mx-auto max-w-[1300px]">
            <div className="mb-14 text-center">
              <p className="text-xs font-semibold uppercase tracking-[3px] text-[#D4B77F]">
                Why Stay With Us
              </p>

              <h2 className="mt-4 font-serif text-4xl text-white md:text-5xl">
                Experience Comfort & Convenience
              </h2>

              <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/60">
                Thoughtful services and a welcoming environment
                to make your Khajuraho visit more enjoyable.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {highlights.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-2 hover:bg-white/[0.08]"
                  >
                    <Icon
                      size={32}
                      strokeWidth={1.3}
                      className="text-[#D4B77F]"
                    />

                    <h3 className="mt-7 font-serif text-xl text-white">
                      {item.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-white/60">
                      {item.description}
                    </p>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* FACILITIES */}
        <section className="px-5 py-20 md:py-28">
          <div className="mx-auto max-w-[1300px]">
            <div className="mb-12 text-center">
              <div className="mb-4 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-[#B58A45]" />

                <p className="text-xs font-semibold uppercase tracking-[3px] text-[#A98149]">
                  Our Services
                </p>

                <span className="h-px w-8 bg-[#B58A45]" />
              </div>

              <h2 className="font-serif text-4xl text-[#294735] md:text-5xl">
                Everything You Need
                <br />
                <span className="italic text-[#B58A45]">
                  For a Pleasant Stay.
                </span>
              </h2>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {facilities.map((facility, index) => {
                const Icon = facility.icon;

                return (
                  <motion.div
                    key={facility.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.08 }}
                    className="group flex gap-5 border border-[#EAE6DC] bg-white p-7 transition hover:border-[#B58A45] hover:shadow-lg"
                  >
                    <div className="flex h-14 w-14 shrink-0 items-center justify-center bg-[#F2F0E8] text-[#294735] transition group-hover:bg-[#294735] group-hover:text-[#D4B77F]">
                      <Icon size={25} strokeWidth={1.5} />
                    </div>

                    <div>
                      <h3 className="font-serif text-xl text-[#294735]">
                        {facility.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-gray-500">
                        {facility.description}
                      </p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </section>

        {/* LOCATION */}
        <section className="bg-[#F0EEE5] px-5 py-20 md:py-24">
          <div className="mx-auto grid max-w-[1300px] items-center gap-12 lg:grid-cols-2">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[3px] text-[#A98149]">
                Our Location
              </p>

              <h2 className="mt-5 font-serif text-4xl leading-tight text-[#294735] md:text-5xl">
                Discover the Beauty
                <br />
                of <span className="italic text-[#B58A45]">Khajuraho.</span>
              </h2>

              <p className="mt-6 text-sm leading-8 text-gray-600">
                Located in Bamitha, our homestay provides
                a welcoming base for guests visiting
                Khajuraho and exploring its famous temples,
                heritage and local attractions.
              </p>

              <div className="mt-7 flex items-center gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#294735] text-[#D4B77F]">
                  <MapPin size={22} />
                </div>

                <div>
                  <h3 className="font-semibold text-[#294735]">
                    Shree Hari Har Kripa Home Stay
                  </h3>

                  <p className="mt-1 text-sm text-gray-500">
                    Bamitha, Madhya Pradesh, India
                  </p>
                </div>
              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Bamitha+Khajuraho+Madhya+Pradesh"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-3 bg-[#294735] px-7 py-4 text-sm font-semibold text-white transition hover:bg-[#1D3527]"
              >
                Explore Location
                <ArrowRight size={18} />
              </a>
            </div>

            <div className="relative overflow-hidden">
              <img
                src={staircase}
                alt="Homestay interior"
                loading="lazy"
                decoding="async"
                className="h-[350px] w-full object-cover md:h-[450px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#20392B]/40 to-transparent" />
            </div>
          </div>
        </section>

        {/* BOOKING CTA */}
        <section className="bg-[#294735] px-5 py-20 text-center md:py-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            variants={fadeUp}
          >
            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#D4B77F]">
              Your Stay Awaits
            </p>

            <h2 className="mx-auto mt-5 max-w-3xl font-serif text-4xl leading-tight text-white md:text-6xl">
              Make Your Khajuraho Visit
              <span className="italic text-[#D4B77F]">
                {" "}Memorable.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-sm leading-8 text-white/70">
              We look forward to welcoming you.
              Get in touch with us to plan your stay.
            </p>

            <Link
              to="/booking"
              className="mt-9 inline-flex items-center gap-3 bg-[#D4B77F] px-9 py-4 text-sm font-semibold text-[#20392B] transition hover:bg-white"
            >
              Book Your Stay
              <ArrowRight size={18} />
            </Link>
          </motion.div>
        </section>

      </main>

      <Footer />
    </>
  );
}
