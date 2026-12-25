import { motion } from "framer-motion";
import {
  ArrowRight,
  MapPin,
  Heart,
  BedDouble,
  Wifi,
  Bath,
  CarFront,
  Users,
  ShieldCheck,
  Leaf,
  Landmark,
  Sparkles,
  CheckCircle2,
  Building2,
  Home,
  Clock3,
} from "lucide-react";

import { Link } from "react-router-dom";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import receptionLobby from "../assets/images/premium-reception-lobby-01.png";
import bedroom1 from "../assets/images/deluxe-bedroom-orange-01-optimized.webp";
import bedroom2 from "../assets/images/deluxe-bedroom-orange-02.png";
import staircase from "../assets/images/staircase.webp";
import spiritualPortrait from "../assets/images/spiritual-inspiration.webp";

/* ================= ANIMATIONS ================= */

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.7 },
  },
};

/* ================= ROOM CATEGORIES ================= */

const roomTypes = [
  {
    name: "आँगन कक्ष",
    english: "Aangan Room",
    category: "Balcony Deluxe",
    description:
      "बालकनी के साथ खुला और आरामदायक वातावरण, जहाँ आप सुकून के खूबसूरत पल बिता सकते हैं।",
    image: bedroom1,
    number: "01",
    feature: "Private Balcony",
  },
  {
    name: "वैभव कक्ष",
    english: "Vaibhav Room",
    category: "AC Deluxe",
    description:
      "एयर कंडीशनिंग की सुविधा के साथ आरामदायक और सुसज्जित कमरे।",
    image: bedroom2,
    number: "02",
    feature: "Air Conditioned",
  },
  {
    name: "सद्भाव कक्ष",
    english: "Sadbhav Room",
    category: "Standard Non-AC",
    description:
      "सादगी, स्वच्छता और आराम के साथ शांतिपूर्ण एवं बजट-अनुकूल ठहराव।",
    image: staircase,
    number: "03",
    feature: "Comfortable Stay",
  },
];

/* ================= FACILITIES ================= */

const facilities = [
  {
    icon: Bath,
    title: "Attached Bathroom",
    hindi: "हर कमरे के साथ बड़ा 4×7 फीट का अटैच बाथरूम।",
  },
  {
    icon: Wifi,
    title: "Free Wi-Fi",
    hindi: "मेहमानों के लिए मुफ्त वाई-फाई सुविधा।",
  },
  {
    icon: Users,
    title: "Satsang Kaksha",
    hindi: "साझा लिविंग एरिया एवं सत्संग कक्ष।",
  },
  {
    icon: CarFront,
    title: "Private Parking",
    hindi: "वाहनों के लिए सुरक्षित निजी पार्किंग।",
  },
];

/* ================= NEARBY PLACES ================= */

const nearbyPlaces = [
  {
    name: "Khajuraho Railway Station",
    hindi: "खजुराहो रेलवे स्टेशन",
    time: "3–4 Minutes",
  },
  {
    name: "Khajuraho Temples",
    hindi: "खजुराहो के विश्व प्रसिद्ध मंदिर",
    time: "10 Minutes",
  },
  {
    name: "Panna National Park",
    hindi: "पन्ना राष्ट्रीय उद्यान",
    time: "35 Minutes",
  },
];

/* ================= HIGHLIGHTS ================= */

const highlights = [
  {
    icon: BedDouble,
    value: "09",
    label: "Spacious Rooms",
  },
  {
    icon: Building2,
    value: "03",
    label: "Room Categories",
  },
  {
    icon: ShieldCheck,
    value: "MP Tourism",
    label: "Registered Homestay",
  },
  {
    icon: Heart,
    value: "Family",
    label: "Friendly Stay",
  },
];

export default function About() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#FAF9F5] text-[#263B2D]">

        {/* =================================================
            INTRODUCTION - FIRST SECTION
        ================================================= */}

        <section className="relative overflow-hidden bg-[#F2EFE6]">

          {/* Decorative Background */}
          <div className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full border border-[#D8C9A9]/40" />

          <div className="relative mx-auto max-w-[1350px] px-4 py-10 sm:px-7 sm:py-14 lg:px-12 lg:py-20">

            {/* Section Heading */}
            <div className="mb-8 text-center lg:mb-12">
              <div className="mb-4 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-[#B58A45]" />

                <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#A98149] sm:text-xs">
                  About Our Homestay
                </p>

                <span className="h-px w-8 bg-[#B58A45]" />
              </div>

              <h1 className="font-serif text-3xl font-semibold leading-tight text-[#294735] sm:text-4xl md:text-5xl">
                श्री हरिहर कृपा होमस्टे
              </h1>

              <p className="mt-3 text-xs tracking-wide text-[#A98149] sm:text-sm">
                Shree Hari Har Kripa Home Stay
              </p>
            </div>

            {/* Main Introduction Card */}
            <div className="grid overflow-hidden rounded-[24px] border border-[#E8E0D1] bg-white shadow-[0_20px_70px_rgba(39,58,43,0.09)] lg:grid-cols-[0.88fr_1.12fr] lg:rounded-[32px]">

              {/* PHOTO - FIRST ON MOBILE */}
              <motion.div
                initial={{ opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.8 }}
                className="relative min-h-[350px] overflow-hidden sm:min-h-[480px] lg:min-h-[690px]"
              >
                <img
                  src={spiritualPortrait}
                  alt="Spiritual and cultural inspiration at Shree Hari Har Kripa Home Stay"
                  fetchPriority="high"
                  loading="eager"
                  decoding="async"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#17281D]/75 via-transparent to-[#17281D]/5" />

                {/* Photo Caption */}
                <div className="absolute bottom-6 left-5 right-5 sm:bottom-9 sm:left-8">

                  <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-black/20 px-4 py-2.5 backdrop-blur-md">
                    <Sparkles size={14} className="text-[#E6C68A]" />

                    <span className="text-[9px] font-semibold tracking-[2px] text-white sm:text-xs">
                      ATITHI DEVO BHAVA
                    </span>
                  </div>

                  <h2 className="mt-4 font-serif text-2xl text-white sm:text-3xl">
                    हमारी संस्कृति,
                    <br />
                    हमारा सम्मान।
                  </h2>
                </div>
              </motion.div>

              {/* INTRODUCTION CONTENT */}
              <motion.div
                initial={{ opacity: 0, y: 25 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: 0.15 }}
                className="flex flex-col justify-center p-5 sm:p-8 md:p-10 lg:p-12 xl:p-14"
              >

                {/* Hindi Introduction */}
                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#B58A45]" />

                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#A98149] sm:text-xs">
                    हमारा परिचय
                  </p>
                </div>

                <h2 className="mt-5 font-serif text-2xl font-semibold leading-snug text-[#294735] sm:text-3xl md:text-4xl">
                  अतिथि देवो भव
                  <br />

                  <span className="text-[#B58A45]">
                    यही हमारी पहचान और परंपरा है।
                  </span>
                </h2>

                <div className="mt-6 space-y-4 text-[13px] leading-8 text-gray-600 sm:text-sm md:text-[15px]">

                  <p>
                    मध्य प्रदेश पर्यटन बोर्ड द्वारा पंजीकृत
                    <strong className="text-[#294735]">
                      {" "}श्री हरिहर कृपा होमस्टे
                    </strong>
                    में आपका हार्दिक स्वागत है। NH-339B,
                    बमीठा, खजुराहो में स्थित हमारा पारिवारिक
                    होमस्टे सनातन संस्कृति और भारतीय अतिथि
                    सत्कार की परंपरा से प्रेरित है।
                  </p>

                  <p>
                    हमारे यहाँ कुल
                    <strong className="text-[#294735]">
                      {" "}9 विशाल एवं सुसज्जित कमरे
                    </strong>
                    उपलब्ध हैं, जिन्हें तीन श्रेणियों में
                    व्यवस्थित किया गया है — आँगन कक्ष
                    (Balcony Deluxe), वैभव कक्ष (AC Deluxe)
                    और सद्भाव कक्ष (Standard Non-AC)।
                  </p>

                  <p>
                    सभी कमरों में बड़े 4×7 फीट के अटैच
                    बाथरूम की सुविधा है। इसके साथ ही
                    मेहमानों के लिए मुफ्त Wi-Fi, साझा
                    लिविंग एरिया (सत्संग कक्ष) और सुरक्षित
                    निजी पार्किंग उपलब्ध है।
                  </p>

                  <p>
                    हमारा उद्देश्य केवल एक कमरा उपलब्ध
                    कराना नहीं, बल्कि ऐसा शांत और पारिवारिक
                    वातावरण देना है जहाँ आप अपने परिवार के
                    साथ आराम से समय बिता सकें और खजुराहो
                    की यात्रा की खूबसूरत यादें लेकर लौटें।
                  </p>

                </div>

                {/* English Introduction */}
                <div className="my-7 h-px bg-[#EAE4D8]" />

                <div className="flex items-center gap-3">
                  <span className="h-px w-8 bg-[#B58A45]" />

                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#A98149] sm:text-xs">
                    English Introduction
                  </p>
                </div>

                <h3 className="mt-4 font-serif text-xl font-semibold leading-snug text-[#294735] sm:text-2xl md:text-3xl">
                  A Peaceful Stay,
                  <br />
                  A Warm Welcome.
                </h3>

                <div className="mt-4 space-y-3 text-[13px] leading-7 text-gray-600 sm:text-sm">

                  <p>
                    Welcome to Shree Hari Har Kripa Home Stay,
                    an MP Tourism Board registered family
                    homestay located on NH-339B in Bamitha,
                    near Khajuraho, Madhya Pradesh.
                  </p>

                  <p>
                    Inspired by Sanatan culture and the Indian
                    tradition of "Atithi Devo Bhava", we offer
                    9 spacious and peaceful rooms across three
                    categories: Aangan (Balcony Deluxe),
                    Vaibhav (AC Deluxe), and Sadbhav
                    (Standard Non-AC).
                  </p>

                  <p>
                    Every room features a spacious 4×7 ft
                    attached bathroom. Guests can enjoy free
                    Wi-Fi, a common living area known as
                    Satsang Kaksha, and secure private parking.
                  </p>

                  <p>
                    Located approximately 3–4 minutes from
                    Khajuraho Railway Station, 10 minutes from
                    Khajuraho Temples, and 35 minutes from
                    Panna National Park, our homestay offers
                    a clean, comfortable and welcoming
                    environment for families and travellers.
                  </p>

                </div>

                {/* Welcome Message */}
                <div className="mt-7 flex items-start gap-3 rounded-xl bg-[#F5F2E9] p-4 sm:p-5">

                  <Heart
                    size={21}
                    className="mt-1 shrink-0 text-[#B58A45]"
                  />

                  <p className="text-xs font-medium leading-7 text-[#294735] sm:text-sm">
                    आपका स्वागत केवल एक अतिथि की तरह नहीं,
                    बल्कि परिवार के सदस्य की तरह है।
                  </p>

                </div>

              </motion.div>
            </div>
          </div>
        </section>

        {/* =================================================
            HIGHLIGHTS
        ================================================= */}

        <section className="border-y border-[#EAE5DA] bg-white px-4 py-10 sm:px-6 md:py-14">

          <div className="mx-auto grid max-w-[1150px] grid-cols-2 gap-x-4 gap-y-9 md:grid-cols-4">

            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <motion.div
                  key={item.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="text-center"
                >
                  <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#F4F0E7] text-[#A98149] sm:h-14 sm:w-14">
                    <Icon size={24} strokeWidth={1.5} />
                  </div>

                  <h3 className="mt-3 font-serif text-lg font-semibold text-[#294735] sm:text-2xl">
                    {item.value}
                  </h3>

                  <p className="mt-1 text-[10px] text-gray-500 sm:text-xs">
                    {item.label}
                  </p>
                </motion.div>
              );
            })}

          </div>
        </section>

        {/* =================================================
            ROOM CATEGORIES
        ================================================= */}

        <section className="px-4 py-16 sm:px-7 sm:py-20 md:py-24">

          <div className="mx-auto max-w-[1250px]">

            <div className="mx-auto max-w-2xl text-center">

              <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#A98149] sm:text-xs">
                Our Accommodation
              </p>

              <h2 className="mt-4 font-serif text-3xl text-[#294735] sm:text-4xl md:text-5xl">
                Choose Your
                <br />

                <span className="italic text-[#B58A45]">
                  Perfect Room.
                </span>
              </h2>

              <p className="mt-5 text-xs leading-7 text-gray-500 sm:text-sm sm:leading-8">
                आपके आराम और सुविधा को ध्यान में रखते हुए
                हमारे यहाँ तीन प्रकार के कमरे उपलब्ध हैं।
                अपनी पसंद के अनुसार कमरा चुनें।
              </p>

            </div>

            <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:mt-14 lg:grid-cols-3">

              {roomTypes.map((room, index) => (
                <motion.div
                  key={room.name}
                  initial={{ opacity: 0, y: 25 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.12 }}
                  className="group overflow-hidden rounded-2xl border border-[#E9E4D9] bg-white transition duration-500 hover:-translate-y-1 hover:shadow-xl"
                >

                  <div className="relative h-[215px] overflow-hidden sm:h-[245px]">

                    <img
                      src={room.image}
                      alt={room.english}
                      loading="lazy"
                      className="h-full w-full object-cover transition duration-700 group-hover:scale-110"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent" />

                    <div className="absolute left-4 top-4 rounded-full bg-[#20392B] px-4 py-2 text-[9px] font-semibold uppercase tracking-wider text-white sm:text-[10px]">
                      {room.category}
                    </div>

                    <div className="absolute bottom-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-[#D4B77F] font-serif text-[#20392B]">
                      {room.number}
                    </div>

                  </div>

                  <div className="p-5 sm:p-6">

                    <p className="text-[10px] font-semibold uppercase tracking-[2px] text-[#B58A45]">
                      {room.english}
                    </p>

                    <h3 className="mt-2 font-serif text-2xl text-[#294735]">
                      {room.name}
                    </h3>

                    <p className="mt-3 min-h-[70px] text-xs leading-7 text-gray-500 sm:text-sm">
                      {room.description}
                    </p>

                    <div className="mt-4 flex items-center gap-2 text-xs font-medium text-[#71816F]">
                      <CheckCircle2
                        size={15}
                        className="text-[#B58A45]"
                      />

                      {room.feature}
                    </div>

                    <Link
                      to="/rooms"
                      className="mt-5 inline-flex w-full items-center justify-between border-t border-[#EAE5DA] pt-5 text-sm font-semibold text-[#294735] transition hover:text-[#B58A45]"
                    >
                      Explore Rooms

                      <ArrowRight size={17} />
                    </Link>

                  </div>

                </motion.div>
              ))}

            </div>

            <div className="mt-9 text-center">

              <Link
                to="/rooms"
                className="inline-flex items-center gap-3 rounded-full bg-[#294735] px-7 py-4 text-xs font-semibold text-white transition hover:bg-[#B58A45] sm:text-sm"
              >
                View All 9 Rooms

                <ArrowRight size={17} />
              </Link>

            </div>

          </div>
        </section>

        {/* =================================================
            FACILITIES
        ================================================= */}

        <section className="relative overflow-hidden bg-[#20392B] px-4 py-16 sm:px-7 md:py-24">

          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -bottom-24 -left-20 h-72 w-72 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-[1150px]">

            <div className="mx-auto max-w-2xl text-center">

              <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#D4B77F] sm:text-xs">
                Room Facilities
              </p>

              <h2 className="mt-4 font-serif text-3xl text-white sm:text-4xl md:text-5xl">
                Comfort In
                <br />

                <span className="italic text-[#D4B77F]">
                  Every Detail.
                </span>
              </h2>

              <p className="mt-5 text-xs leading-7 text-white/65 sm:text-sm sm:leading-8">
                आपके आरामदायक ठहराव के लिए आवश्यक
                सुविधाएँ और एक शांत पारिवारिक वातावरण।
              </p>

            </div>

            <div className="mt-10 grid grid-cols-2 gap-3 sm:gap-5 lg:grid-cols-4">

              {facilities.map((item, index) => {
                const Icon = item.icon;

                return (
                  <motion.div
                    key={item.title}
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className="rounded-2xl border border-white/10 bg-white/[0.05] p-4 text-center transition duration-300 hover:bg-white/[0.1] sm:p-6"
                  >

                    <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#D4B77F]/10 text-[#D4B77F] sm:h-14 sm:w-14">
                      <Icon size={24} strokeWidth={1.5} />
                    </div>

                    <h3 className="mt-4 font-serif text-base text-white sm:text-xl">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-[10px] leading-6 text-white/60 sm:text-xs sm:leading-7">
                      {item.hindi}
                    </p>

                  </motion.div>
                );
              })}

            </div>

          </div>
        </section>

        {/* =================================================
            LOCATION
        ================================================= */}

        <section className="px-4 py-16 sm:px-7 md:py-24">

          <div className="mx-auto grid max-w-[1150px] items-center gap-10 lg:grid-cols-2 lg:gap-16">

            <motion.div
              initial={{ opacity: 0, x: -25 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
            >

              <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#A98149] sm:text-xs">
                Convenient Location
              </p>

              <h2 className="mt-4 font-serif text-3xl leading-tight text-[#294735] sm:text-4xl md:text-5xl">
                Stay Close To

                <br />

                <span className="italic text-[#B58A45]">
                  Khajuraho's Heritage.
                </span>
              </h2>

              <p className="mt-6 text-xs leading-8 text-gray-500 sm:text-sm">
                NH-339B, बमीठा में स्थित हमारा होमस्टे
                खजुराहो की यात्रा करने वाले परिवारों और
                पर्यटकों के लिए सुविधाजनक स्थान पर है।
                खजुराहो रेलवे स्टेशन लगभग 3–4 मिनट और
                विश्व प्रसिद्ध खजुराहो मंदिर लगभग
                10 मिनट की दूरी पर हैं।
              </p>

              <div className="mt-8 space-y-4">

                {nearbyPlaces.map((place) => (
                  <div
                    key={place.name}
                    className="flex items-center justify-between gap-3 border-b border-[#EAE5DA] pb-4"
                  >

                    <div className="flex min-w-0 items-center gap-3">

                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#F0EEE5] text-[#A98149]">
                        <Landmark size={18} />
                      </div>

                      <div className="min-w-0">

                        <p className="text-xs font-semibold text-[#294735] sm:text-sm">
                          {place.name}
                        </p>

                        <p className="mt-1 text-[10px] text-gray-400">
                          {place.hindi}
                        </p>

                      </div>
                    </div>

                    <span className="shrink-0 rounded-full bg-[#F0EEE5] px-3 py-2 text-[9px] font-bold text-[#A98149] sm:text-xs">
                      {place.time}
                    </span>

                  </div>
                ))}

              </div>

              <a
                href="https://www.google.com/maps/search/?api=1&query=Shree+Hari+Har+Kripa+Home+Stay+Bamitha+Khajuraho"
                target="_blank"
                rel="noreferrer"
                className="mt-8 inline-flex items-center gap-3 rounded-full bg-[#294735] px-7 py-4 text-xs font-semibold text-white transition hover:bg-[#B58A45] sm:text-sm"
              >
                Get Directions

                <ArrowRight size={17} />
              </a>

            </motion.div>

            {/* LOCATION IMAGE */}

            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative overflow-hidden rounded-[24px] sm:rounded-[30px]"
            >

              <img
                src={receptionLobby}
                alt="Shree Hari Har Kripa Home Stay interior"
                loading="lazy"
                className="h-[300px] w-full object-cover sm:h-[400px] md:h-[470px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#20392B]/80 via-transparent to-transparent" />

              <div className="absolute bottom-6 left-5 right-5 text-white sm:bottom-9 sm:left-8">

                <p className="text-[10px] font-semibold uppercase tracking-[3px] text-[#D4B77F]">
                  Our Location
                </p>

                <h3 className="mt-2 font-serif text-2xl sm:text-3xl">
                  Bamitha, Khajuraho
                </h3>

                <p className="mt-2 flex items-center gap-2 text-xs text-white/80 sm:text-sm">
                  <MapPin size={16} />

                  Madhya Pradesh, India
                </p>

              </div>

            </motion.div>

          </div>
        </section>

        {/* =================================================
            CULTURE SECTION
        ================================================= */}

        <section className="bg-[#F0EEE5] px-4 py-16 sm:px-7 md:py-24">

          <div className="mx-auto max-w-[1150px]">

            <div className="mx-auto max-w-2xl text-center">

              <p className="text-[10px] font-bold uppercase tracking-[3px] text-[#A98149] sm:text-xs">
                Our Values
              </p>

              <h2 className="mt-4 font-serif text-3xl text-[#294735] sm:text-4xl md:text-5xl">
                Rooted in Tradition,

                <br />

                <span className="italic text-[#B58A45]">
                  Welcoming Every Guest.
                </span>
              </h2>

              <p className="mt-5 text-xs leading-7 text-gray-500 sm:text-sm sm:leading-8">
                भारतीय संस्कृति, सनातन परंपरा और अतिथि
                सत्कार की भावना हमारी पहचान है।
              </p>

            </div>

            <div className="mt-10 grid overflow-hidden rounded-[24px] bg-white shadow-[0_15px_50px_rgba(40,55,35,0.07)] lg:grid-cols-2 lg:rounded-[30px]">

              <div className="relative min-h-[350px] overflow-hidden sm:min-h-[470px]">

                <img
                  src={spiritualPortrait}
                  alt="Cultural inspiration"
                  loading="lazy"
                  className="absolute inset-0 h-full w-full object-cover object-center"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#18291E]/65 via-transparent to-transparent" />

                <div className="absolute bottom-6 left-6">
                  <span className="rounded-full border border-white/40 bg-black/20 px-4 py-3 text-[10px] font-semibold tracking-[2px] text-white backdrop-blur-md">
                    ATITHI DEVO BHAVA
                  </span>
                </div>

              </div>

              <div className="flex flex-col justify-center p-6 sm:p-9 md:p-12">

                <div className="flex items-center gap-3">

                  <span className="h-px w-8 bg-[#B58A45]" />

                  <p className="text-[10px] font-bold uppercase tracking-[2px] text-[#A98149]">
                    हमारी संस्कृति
                  </p>

                </div>

                <h3 className="mt-5 font-serif text-3xl leading-snug text-[#294735] sm:text-4xl">
                  परंपरा में विश्वास,
                  <br />
                  अतिथि में भगवान।
                </h3>

                <div className="mt-6 space-y-4 text-xs leading-8 text-gray-600 sm:text-sm">

                  <p>
                    भारतीय संस्कृति में अतिथि को भगवान
                    का स्वरूप माना गया है। इसी भावना और
                    सनातन परंपराओं से प्रेरित होकर श्री
                    हरिहर कृपा होमस्टे अपने प्रत्येक
                    अतिथि का स्वागत सम्मान, स्नेह और
                    अपनेपन के साथ करता है।
                  </p>

                  <p>
                    हमारा विश्वास है कि एक अच्छा ठहराव
                    केवल आरामदायक कमरे तक सीमित नहीं
                    होता, बल्कि उसमें शांति, स्वच्छता,
                    पारिवारिक वातावरण और यादगार अनुभव
                    भी शामिल होते हैं।
                  </p>

                  <p>
                    हम चाहते हैं कि यहाँ आने वाला प्रत्येक
                    परिवार अपने घर जैसा अपनापन महसूस करे
                    और खजुराहो की यात्रा से खूबसूरत यादें
                    लेकर लौटे।
                  </p>

                </div>

                <div className="mt-7 flex items-start gap-3 rounded-xl bg-[#F5F2E9] p-4">

                  <Heart
                    size={21}
                    className="mt-1 shrink-0 text-[#B58A45]"
                  />

                  <p className="text-xs font-medium leading-7 text-[#294735]">
                    आपका स्वागत केवल एक अतिथि की तरह नहीं,
                    बल्कि परिवार के सदस्य की तरह है।
                  </p>

                </div>

              </div>

            </div>

          </div>
        </section>

        {/* =================================================
            FINAL CTA
        ================================================= */}

        <section className="relative overflow-hidden bg-[#20392B] px-4 py-16 sm:px-7 md:py-24">

          <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -bottom-24 -right-20 h-72 w-72 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-4xl text-center">

            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/10 text-[#D4B77F] sm:h-16 sm:w-16">
              <Heart size={27} />
            </div>

            <p className="mt-6 text-[10px] font-bold uppercase tracking-[3px] text-[#D4B77F] sm:text-xs">
              Atithi Devo Bhava
            </p>

            <h2 className="mt-4 font-serif text-3xl leading-tight text-white sm:text-4xl md:text-6xl">
              Come As A Guest,

              <br />

              <span className="italic text-[#D4B77F]">
                Leave As Family.
              </span>
            </h2>

            <p className="mx-auto mt-6 max-w-xl text-xs leading-8 text-white/65 sm:text-sm">
              खजुराहो की यात्रा को यादगार बनाने के लिए
              श्री हरिहर कृपा होमस्टे में आपका स्वागत है।
              आइए, हमारे साथ आराम और अपनेपन के कुछ
              खूबसूरत पल बिताइए।
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">

              <Link
                to="/rooms"
                className="inline-flex items-center justify-center gap-3 rounded-full bg-[#D4B77F] px-8 py-4 text-sm font-semibold text-[#20392B] transition hover:bg-white"
              >
                Explore Rooms

                <ArrowRight size={17} />
              </Link>

              <Link
                to="/booking"
                className="inline-flex items-center justify-center gap-3 rounded-full border border-white/50 px-8 py-4 text-sm font-semibold text-white transition hover:bg-white hover:text-[#20392B]"
              >
                Book Your Stay
              </Link>

            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  );
}