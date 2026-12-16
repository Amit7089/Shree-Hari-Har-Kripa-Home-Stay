
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import Hero from "../components/home/Hero";
import AboutSection from "../components/home/AboutSection";

import { motion } from "framer-motion";
import {
  ArrowRight,
  Sparkles,
  Heart,
  MoveUpRight,
  MapPin,
} from "lucide-react";

import { Link } from "react-router-dom";

// Optimized Images
import bedroom from "../assets/images/room-bedroom-optimized.webp";
import corridor from "../assets/images/corridor-optimized.webp";
import staircase from "../assets/images/staircase.webp";

// Other Gallery Images
import deluxeBedroom1 from "../assets/images/deluxe-bedroom-orange-01-optimized.webp";
import deluxeBedroom2 from "../assets/images/deluxe-bedroom-orange-02.png";
import receptionLobby from "../assets/images/premium-reception-lobby-01.png";

// Accommodation Data
const accommodation = [
  {
    id: 1,
    title: "Deluxe Room",
    subtitle: "Premium Comfort",
    description:
      "Experience a relaxing stay in our beautifully designed deluxe rooms, featuring elegant interiors and thoughtful details for a memorable visit.",
    image: deluxeBedroom1,
    icon: Sparkles,
    type: "Deluxe Stay",
  },
  {
    id: 2,
    title: "Comfort Room",
    subtitle: "Relax & Unwind",
    description:
      "Enjoy a peaceful and welcoming atmosphere with comfortable spaces designed to make your stay pleasant and memorable.",
    image: bedroom,
    icon: Heart,
    type: "Comfort Stay",
  },
];

// ACCOMMODATION SECTION
function AccommodationSection() {
  return (
    <section className="bg-white py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">

        {/* SECTION HEADER */}
        <div className="mb-12 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div>
            <div className="mb-5 flex items-center gap-3">
              <span className="h-px w-9 bg-[#B58A45]" />

              <p className="text-xs font-semibold uppercase tracking-[3px] text-[#A98149]">
                Our Accommodation
              </p>
            </div>

            <h2 className="font-serif text-4xl leading-tight text-[#294735] md:text-5xl lg:text-6xl">
              Find Your Perfect
              <br />
              <span className="italic text-[#B58A45]">
                Place to Stay.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-sm leading-7 text-gray-500 md:text-base">
            Discover our thoughtfully designed rooms and
            choose a comfortable space for your stay.
          </p>
        </div>

        {/* ROOM CARDS */}
        <div className="grid gap-7 md:grid-cols-2 lg:gap-10">
          {accommodation.map((room, index) => {
            const Icon = room.icon;

            return (
              <motion.div
                key={room.id}
                initial={{ opacity: 0, y: 35 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.7, delay: index * 0.15 }}
                className="group overflow-hidden bg-[#F8F7F2]"
              >
                {/* IMAGE */}
                <div className="relative h-[300px] overflow-hidden md:h-[390px]">
                  <img
                    src={room.image}
                    alt={room.title}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  <div className="absolute left-5 top-5 flex items-center gap-2 bg-white px-4 py-3 shadow-sm">
                    <Icon size={17} className="text-[#A98149]" />

                    <span className="text-xs font-semibold text-[#294735]">
                      {room.type}
                    </span>
                  </div>

                  <Link
                    to="/booking"
                    className="absolute bottom-5 right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#294735] transition hover:bg-[#294735] hover:text-white"
                    aria-label={`Enquire about ${room.title}`}
                  >
                    <MoveUpRight size={21} />
                  </Link>
                </div>

                {/* CONTENT */}
                <div className="p-7 md:p-9">
                  <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#A98149]">
                    {room.subtitle}
                  </p>

                  <h3 className="mt-3 font-serif text-2xl text-[#294735] md:text-3xl">
                    {room.title}
                  </h3>

                  <p className="mt-4 text-sm leading-7 text-gray-500">
                    {room.description}
                  </p>

                  <Link
                    to="/booking"
                    className="mt-7 inline-flex items-center gap-3 border-b border-[#B58A45] pb-2 text-sm font-semibold text-[#294735] transition hover:text-[#A98149]"
                  >
                    Enquire Now
                    <ArrowRight size={17} />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

// PROPERTY GALLERY
function PropertyGallery() {
  const images = [
    {
      src: receptionLobby,
      title: "Premium Reception & Waiting Area",
      category: "Reception",
      size: "large",
    },
    {
      src: deluxeBedroom1,
      title: "Deluxe Bedroom",
      category: "Guest Rooms",
    },
    {
      src: deluxeBedroom2,
      title: "Elegant Deluxe Bedroom",
      category: "Guest Rooms",
    },
    {
      src: bedroom,
      title: "Comfortable Guest Room",
      category: "Guest Rooms",
    },
    {
      src: staircase,
      title: "Property Interior",
      category: "Interior",
    },
    {
      src: corridor,
      title: "Interior Spaces",
      category: "Interior",
    },
  ];

  return (
    <section className="bg-[#F7F5EF] py-20 md:py-28">
      <div className="mx-auto max-w-[1440px] px-5 md:px-10 lg:px-16">

        {/* HEADER */}
        <div className="mb-12 text-center">
          <div className="mb-5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#B58A45]" />

            <p className="text-xs font-semibold uppercase tracking-[3px] text-[#A98149]">
              Property Gallery
            </p>

            <span className="h-px w-8 bg-[#B58A45]" />
          </div>

          <h2 className="font-serif text-4xl text-[#294735] md:text-5xl">
            A Glimpse of Our Home
          </h2>

          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-gray-500">
            Explore the beautiful rooms, reception and
            thoughtfully designed spaces of Shree Hari Har Kripa Home Stay.
          </p>
        </div>

        {/* IMAGE GRID */}
        <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5">
          {images.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.08 }}
              className={`group relative overflow-hidden rounded-xl bg-[#EAE8DF] sm:rounded-2xl ${
                item.size === "large"
                  ? "col-span-2 aspect-[16/9] md:col-span-2 md:aspect-[1.55/1]"
                  : "aspect-[4/3]"
              }`}
            >
              <img
                src={item.src}
                alt={item.title}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/5 to-transparent opacity-80 transition group-hover:opacity-100" />

              <div className="absolute bottom-4 left-4 sm:bottom-6 sm:left-6">
                <p className="text-[9px] font-semibold uppercase tracking-[2px] text-[#E5C58C] sm:text-[10px]">
                  {item.category}
                </p>

                <h3 className="mt-1 font-serif text-base text-white sm:text-xl md:text-2xl">
                  {item.title}
                </h3>
              </div>

              <div className="absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full bg-white/20 text-white opacity-0 backdrop-blur-md transition group-hover:opacity-100">
                <MoveUpRight size={17} />
              </div>
            </motion.div>
          ))}
        </div>

        {/* EXPLORE BUTTON */}
        <div className="mt-10 text-center">
          <Link
            to="/gallery"
            className="inline-flex items-center gap-3 bg-[#294735] px-8 py-4 text-sm font-semibold text-white transition hover:bg-[#1D3527]"
          >
            Explore Full Gallery
            <ArrowRight size={18} />
          </Link>
        </div>
      </div>
    </section>
  );
}

// LOCATION CTA
function LocationCTA() {
  return (
    <section className="bg-[#294735] px-5 py-16">
      <div className="mx-auto flex max-w-[1200px] flex-col items-center justify-between gap-7 md:flex-row">
        <div className="text-center md:text-left">
          <p className="flex items-center justify-center gap-2 text-xs uppercase tracking-[3px] text-[#D4B77F] md:justify-start">
            <MapPin size={15} />
            Plan Your Visit
          </p>

          <h2 className="mt-3 font-serif text-3xl text-white md:text-4xl">
            We Look Forward to Welcoming You.
          </h2>

          <p className="mt-3 text-sm text-white/70">
            Shree Hari Har Kripa Home Stay, Bamitha
          </p>
        </div>

        <Link
          to="/booking"
          className="flex shrink-0 items-center gap-3 bg-[#D4B77F] px-8 py-4 text-sm font-semibold text-[#294735] transition hover:bg-white"
        >
          Send Booking Enquiry
          <ArrowRight size={18} />
        </Link>
      </div>
    </section>
  );
}

// HOME PAGE
export default function Home() {
  return (
    <>
      <Navbar />

      <main>
        <Hero />

        <AboutSection />

        <AccommodationSection />

        <PropertyGallery />

        <LocationCTA />
      </main>

      <Footer />
    </>
  );
}
