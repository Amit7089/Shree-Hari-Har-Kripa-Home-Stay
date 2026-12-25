
import { useState } from "react";
import { Link } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

import {
  ArrowRight,
  ChevronDown,
  MapPin,
  Phone,
  Wifi,
  Droplets,
  Bath,
  CarFront,
  BedDouble,
  Utensils,
  Coffee,
  Leaf,
  Sparkles,
  ShieldCheck,
  HeartHandshake,
  WashingMachine,
  Bus,
  Ticket,
  Flower2,
  Sun,
  Check,
  CookingPot,
  Cake,
  Wheat,
  Star,
  Clock,
} from "lucide-react";

/* ---------------- IMAGE COMPONENT ---------------- */

function Photo({ src, fallback, alt, className = "" }) {
  const [image, setImage] = useState(src);

  return (
    <img
      src={image}
      alt={alt}
      loading="lazy"
      onError={() => {
        if (image !== fallback) setImage(fallback);
      }}
      className={className}
    />
  );
}

const fallbackPhoto =
  "https://images.unsplash.com/photo-1510798831971-661eb04b3739?w=1200&q=80";

/* ---------------- ANIMATION ---------------- */

const fadeUp = {
  hidden: { opacity: 0, y: 25 },
  visible: { opacity: 1, y: 0 },
};

const reveal = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.09 },
  },
};

/* ---------------- FACILITIES ---------------- */

const facilities = [
  {
    icon: Flower2,
    title: "सत्संग मिलन कक्ष",
    subtitle: "Satsang & Gathering Hall",
    description:
      "सत्संग, भजन-कीर्तन, आध्यात्मिक चर्चा और परिवार के साथ बैठने के लिए शांत एवं साधारण बैठक व्यवस्था।",
  },
  {
    icon: CarFront,
    title: "वाहन विश्राम एवं पार्किंग",
    subtitle: "Vehicle Parking",
    description:
      "यात्रियों के वाहनों के लिए सुविधाजनक पार्किंग की व्यवस्था।",
  },
  {
    icon: Bath,
    title: "स्वच्छ स्नानागार",
    subtitle: "Clean Bathroom",
    description:
      "अतिथियों के लिए साफ-सुथरे स्नानागार की सुविधा।",
  },
  {
    icon: Wifi,
    title: "निःशुल्क Wi-Fi",
    subtitle: "Free Wi-Fi",
    description:
      "अपने परिवार और दोस्तों से जुड़े रहने के लिए इंटरनेट सुविधा।",
  },
  {
    icon: Droplets,
    title: "स्वच्छ पेयजल",
    subtitle: "Drinking Water",
    description:
      "अतिथियों के लिए स्वच्छ पीने के पानी की सुविधा।",
  },
  {
    icon: BedDouble,
    title: "आरामदायक कमरे",
    subtitle: "Comfortable Rooms",
    description:
      "साफ-सुथरे और आरामदायक कमरों में सुकून भरा ठहराव।",
  },
  {
    icon: Utensils,
    title: "घर जैसा भोजन",
    subtitle: "Homemade Food",
    description:
      "नाश्ता, दोपहर का भोजन और रात्रि भोजन के लिए स्वादिष्ट विकल्प।",
  },
  {
    icon: HeartHandshake,
    title: "आत्मीय अतिथि सत्कार",
    subtitle: "Warm Hospitality",
    description:
      "हर अतिथि का स्वागत सम्मान और अपनेपन के साथ।",
  },
  {
    icon: Bus,
    title: "यात्रा सहायता",
    subtitle: "Travel Assistance",
    description:
      "खजुराहो और आसपास के दर्शनीय स्थलों की यात्रा के लिए मार्गदर्शन।",
  },
  {
    icon: WashingMachine,
    title: "लॉन्ड्री सहायता",
    subtitle: "Laundry Assistance",
    description:
      "लंबी यात्रा करने वाले अतिथियों के लिए कपड़ों की धुलाई संबंधी सहायता।",
  },
  {
    icon: Ticket,
    title: "टिकट सहायता",
    subtitle: "Ticket Assistance",
    description:
      "आवश्यकतानुसार ट्रेन और फ्लाइट टिकट संबंधी जानकारी एवं सहायता।",
  },
  {
    icon: ShieldCheck,
    title: "शांत एवं स्वच्छ वातावरण",
    subtitle: "Peaceful Environment",
    description:
      "आपके आराम के लिए शांत और स्वच्छ वातावरण।",
  },
];

/* ---------------- FOOD DATA ---------------- */

const breakfast = [
  { name: "पोहा", detail: "गरमागरम और हल्का नाश्ता", icon: "🍲" },
  { name: "आलू पराठा", detail: "दही और अचार के साथ", icon: "🫓" },
  { name: "सादा पराठा", detail: "मक्खन या दही के साथ", icon: "🥙" },
  { name: "समोसा", detail: "कुरकुरा और स्वादिष्ट", icon: "🥟" },
  { name: "जलेबी", detail: "ताजी और मीठी", icon: "🍯" },
  { name: "चाय", detail: "गरमागरम दूध वाली चाय", icon: "☕" },
  { name: "ब्रेड-बटर", detail: "हल्का नाश्ता", icon: "🍞" },
  { name: "मौसमी फल", detail: "मौसम के अनुसार", icon: "🍎" },
];

const satvikThali = [
  "मूंग दाल तड़का",
  "अरहर दाल",
  "उड़द दाल (उपलब्धता के अनुसार)",
  "मौसमी हरी सब्जी",
  "आलू-गोभी / मिक्स वेज",
  "ताजा गेहूँ की रोटी",
  "गरमागरम चावल",
  "देसी घी",
  "सादा दही और सलाद",
  "घर का बना अचार",
];

const bundelkhandiThali = [
  "बुंदेलखंडी कढ़ी-पकोड़ा",
  "देसी घी की बाटी",
  "मौसमी देशी सब्जी",
  "बेसन की सब्जी",
  "मिक्स दाल",
  "बाजरा / गेहूँ की रोटी",
  "जीरा राइस",
  "देसी घी",
  "सादा दही और सलाद",
  "घर का बना अचार",
];

const fastingItems = [
  "साबूदाना खिचड़ी",
  "कुट्टू / सिंघाड़े की पूरी",
  "व्रत वाले जीरा आलू",
  "मीठा दही",
  "मौसमी फल",
];

const extras = [
  { name: "अतिरिक्त रोटी / बाजरा रोटी", price: "₹15" },
  { name: "अतिरिक्त देसी घी बाटी", price: "₹35" },
  { name: "सादा दही (1 कटोरी)", price: "₹30" },
];

const desserts = [
  { name: "सूजी / आटा हलवा", price: "₹70" },
  { name: "चावल की खीर", price: "₹80" },
];

/* ---------------- SECTION TITLE ---------------- */

function SectionTitle({ label, title, highlight, description }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <div className="mb-4 inline-flex items-center gap-3 text-[10px] font-bold uppercase tracking-[0.22em] text-[#A9824B] sm:text-xs">
        <span className="h-px w-8 bg-[#A9824B]" />
        {label}
        <span className="h-px w-8 bg-[#A9824B]" />
      </div>

      <h2 className="text-3xl font-semibold leading-tight text-[#263E2E] sm:text-4xl lg:text-5xl">
        {title}
        <span className="mt-2 block font-serif italic text-[#A9824B]">
          {highlight}
        </span>
      </h2>

      {description && (
        <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-gray-600 sm:text-base">
          {description}
        </p>
      )}
    </div>
  );
}

/* ---------------- FOOD LIST ---------------- */

function FoodList({ items }) {
  return (
    <ul className="mt-5 grid gap-3 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="flex items-start gap-2 text-sm text-gray-700">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#EAF0E8] text-[#294735]">
            <Check size={12} />
          </span>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Price({ children }) {
  return (
    <span className="shrink-0 rounded-lg bg-[#294735] px-3 py-2 text-xs font-bold text-white">
      {children}
    </span>
  );
}

/* ---------------- FACILITY ACCORDION ---------------- */

function FacilityAccordion() {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="space-y-3">
      {facilities.map((item, index) => {
        const Icon = item.icon;
        const open = openIndex === index;

        return (
          <div
            key={item.title}
            className={`overflow-hidden rounded-2xl border bg-white transition ${
              open
                ? "border-[#B18B52] shadow-md"
                : "border-[#E9E5DC]"
            }`}
          >
            <button
              type="button"
              onClick={() => setOpenIndex(open ? -1 : index)}
              className="flex w-full items-center gap-4 p-4 text-left sm:p-5"
              aria-expanded={open}
            >
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#EAF0E8] text-[#294735]">
                <Icon size={21} />
              </span>

              <span className="min-w-0 flex-1">
                <span className="block text-sm font-bold text-[#294735] sm:text-base">
                  {item.title}
                </span>
                <span className="mt-1 block text-[10px] uppercase tracking-wider text-[#A9824B]">
                  {item.subtitle}
                </span>
              </span>

              <ChevronDown
                size={19}
                className={`shrink-0 text-[#A9824B] transition ${
                  open ? "rotate-180" : ""
                }`}
              />
            </button>

            <AnimatePresence initial={false}>
              {open && (
                <motion.div
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  className="overflow-hidden"
                >
                  <p className="border-t border-[#EEEAE1] px-5 py-4 pl-[72px] text-sm leading-7 text-gray-600">
                    {item.description}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        );
      })}
    </div>
  );
}

/* ---------------- MAIN PAGE ---------------- */

export default function Services() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#FAF9F5] text-[#294735]">

        {/* HERO */}

        <section className="relative flex min-h-[570px] items-center bg-[#20392B] sm:min-h-[650px]">
          <Photo
            src="https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=2000&q=85"
            fallback={fallbackPhoto}
            alt="Peaceful nature home stay"
            className="absolute inset-0 h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#172D21]/90 via-[#172D21]/65 to-[#172D21]/20" />

          <div className="relative mx-auto w-full max-w-7xl px-5 py-24 sm:px-8">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={reveal}
              className="max-w-3xl"
            >
              <motion.div
                variants={fadeUp}
                className="mb-7 inline-flex items-center gap-2 rounded-full border border-white/30 bg-white/10 px-4 py-2 text-xs text-white backdrop-blur"
              >
                <Sparkles size={15} className="text-[#D7B77C]" />
                SHREE HARI HAR KRIPA HOME STAY
              </motion.div>

              <motion.h1
                variants={fadeUp}
                className="text-4xl font-semibold leading-tight text-white sm:text-5xl md:text-6xl"
              >
                सुविधाएँ भी,
                <span className="mt-2 block font-serif italic text-[#D7B77C]">
                  स्वाद भी, सुकून भी।
                </span>
              </motion.h1>

              <motion.p
                variants={fadeUp}
                className="mt-6 max-w-xl text-sm leading-8 text-white/80 sm:text-base"
              >
                बमीठा में आपका स्वागत है। आरामदायक ठहराव,
                सात्विक भोजन और बुंदेलखंडी मेहमाननवाजी के साथ
                अपने प्रवास को यादगार बनाइए।
              </motion.p>

              <motion.div variants={fadeUp} className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/booking"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#D7B77C] px-7 py-4 text-sm font-bold text-[#20392B] transition hover:bg-white"
                >
                  Book Your Stay <ArrowRight size={17} />
                </Link>

                <Link
                  to="/contact"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/50 px-7 py-4 text-sm font-bold text-white transition hover:bg-white hover:text-[#20392B]"
                >
                  संपर्क करें
                </Link>
              </motion.div>

              <motion.div variants={fadeUp} className="mt-9 flex flex-wrap gap-5 text-xs text-white/80">
                <span className="flex items-center gap-2">
                  <MapPin size={15} className="text-[#D7B77C]" />
                  बमीठा, मध्य प्रदेश
                </span>
                <span className="flex items-center gap-2">
                  <Leaf size={15} className="text-[#D7B77C]" />
                  सात्विक भोजन
                </span>
                <span className="flex items-center gap-2">
                  <HeartHandshake size={15} className="text-[#D7B77C]" />
                  आत्मीय सत्कार
                </span>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* INTRO */}

        <section className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
            >
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#A9824B]">
                WELCOME TO OUR HOME STAY
              </p>

              <h2 className="mt-4 text-3xl font-semibold leading-tight sm:text-4xl">
                यहाँ ठहरना ही नहीं,
                <span className="mt-2 block font-serif italic text-[#A9824B]">
                  अपनापन महसूस करना है।
                </span>
              </h2>

              <p className="mt-6 text-sm leading-8 text-gray-600 sm:text-base">
                Shree Hari Har Kripa Home Stay में हमारा प्रयास है
                कि हर अतिथि को आराम, स्वच्छता और अपनेपन का अनुभव मिले।
                यहाँ आपको घर जैसा भोजन, शांत वातावरण और आवश्यक सुविधाएँ मिलेंगी।
              </p>

              <div className="mt-7 grid grid-cols-2 gap-3">
                {[
                  "शांत वातावरण",
                  "घर जैसा भोजन",
                  "स्वच्छ सुविधाएँ",
                  "आत्मीय सत्कार",
                ].map((item) => (
                  <div key={item} className="flex items-center gap-2 rounded-xl bg-[#F0EFE8] p-3 text-xs font-semibold sm:text-sm">
                    <Check size={15} className="text-[#A9824B]" />
                    {item}
                  </div>
                ))}
              </div>

              <Link
                to="/about"
                className="mt-8 inline-flex items-center gap-2 text-sm font-bold hover:text-[#A9824B]"
              >
                हमारे बारे में जानें <ArrowRight size={17} />
              </Link>
            </motion.div>

            <div className="relative">
              <Photo
                src="https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=1200&q=85"
                fallback={fallbackPhoto}
                alt="Comfortable home stay interior"
                className="h-[330px] w-full rounded-[25px] object-cover shadow-lg sm:h-[450px]"
              />

              <div className="absolute -bottom-5 left-4 rounded-xl bg-white p-5 shadow-lg sm:left-8">
                <p className="text-[10px] font-bold uppercase tracking-wider text-[#A9824B]">
                  YOUR HOME AWAY FROM HOME
                </p>
                <h3 className="mt-1 font-bold">सादगी, सेवा और सुकून</h3>
              </div>
            </div>
          </div>
        </section>

        {/* FACILITIES */}

        <section className="bg-[#F0EFE8] px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              label="OUR FACILITIES"
              title="आपकी सुविधा,"
              highlight="हमारी प्राथमिकता।"
              description="आपके ठहरने को आरामदायक और यादगार बनाने के लिए उपलब्ध सुविधाओं को जानें।"
            />

            <div className="grid items-start gap-10 lg:grid-cols-2">
              <div className="relative">
                <Photo
                  src="https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=1200&q=85"
                  fallback={fallbackPhoto}
                  alt="Comfortable living space"
                  className="h-[340px] w-full rounded-[25px] object-cover sm:h-[520px]"
                />

                <div className="absolute inset-x-0 bottom-0 rounded-b-[25px] bg-gradient-to-t from-black/75 to-transparent p-7 pt-20 text-white">
                  <p className="text-xs font-bold tracking-widest text-[#D7B77C]">
                    COMFORT & CARE
                  </p>
                  <h3 className="mt-2 text-2xl font-bold">
                    हर छोटी सुविधा का ध्यान
                  </h3>
                </div>
              </div>

              <div>
                <p className="mb-2 text-xs font-bold uppercase tracking-widest text-[#A9824B]">
                  EXPLORE OUR SERVICES
                </p>
                <h3 className="mb-6 text-2xl font-bold">
                  हमारी सुविधाएँ
                </h3>
                <FacilityAccordion />
              </div>
            </div>
          </div>
        </section>

        {/* SATSANG ROOM - SIMPLE & NORMAL */}

        <section className="px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-8 overflow-hidden rounded-[25px] border border-[#E8E3D9] bg-white lg:grid-cols-2">
            <Photo
              src="https://images.unsplash.com/photo-1511632765486-a01980e01f18?w=1200&q=85"
              fallback="https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=1200&q=80"
              alt="Simple community gathering space"
              className="h-[280px] w-full object-cover sm:h-[360px]"
            />

            <div className="p-7 sm:p-10">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#F0EFE8] text-[#294735]">
                <Flower2 size={25} />
              </div>

              <p className="text-xs font-bold uppercase tracking-widest text-[#A9824B]">
                PEACE & TOGETHERNESS
              </p>

              <h2 className="mt-3 text-2xl font-bold sm:text-3xl">
                सत्संग मिलन कक्ष
              </h2>

              <p className="mt-1 font-serif italic text-[#A9824B]">
                Satsang & Gathering Hall
              </p>

              <p className="mt-5 text-sm leading-8 text-gray-600">
                सत्संग, भजन-कीर्तन, आध्यात्मिक चर्चा और परिवार के
                साथ बैठने के लिए एक साधारण एवं शांत बैठक स्थान।
                यहाँ सभी मिलकर कुछ अच्छे पल बिता सकते हैं।
              </p>

              <Link
                to="/contact"
                className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#294735] hover:text-[#A9824B]"
              >
                अधिक जानकारी लें <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* PARKING - NEW REALISTIC PHOTO */}

        <section className="bg-[#F0EFE8] px-5 py-16 sm:px-8 sm:py-20">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-[#A9824B]">
                TRAVEL COMFORT
              </p>

              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                यात्रियों के लिए
                <span className="mt-2 block font-serif italic text-[#A9824B]">
                  वाहन विश्राम एवं पार्किंग।
                </span>
              </h2>

              <p className="mt-5 text-sm leading-8 text-gray-600">
                यात्रा के दौरान अपने वाहन को सुविधाजनक स्थान पर
                रखने के लिए पार्किंग की व्यवस्था के बारे में
                हमसे जानकारी प्राप्त करें।
              </p>

              <Link
                to="/contact"
                className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#294735] px-6 py-4 text-sm font-bold text-white transition hover:bg-[#A9824B]"
              >
                जानकारी प्राप्त करें <ArrowRight size={17} />
              </Link>
            </div>

            <div className="relative">
              <Photo
                src="https://images.unsplash.com/photo-1590674899484-d5640e854abe?w=1200&q=85"
                fallback="https://images.unsplash.com/photo-1506523097468-6e4b9b8f6a4c?w=1200&q=80"
                alt="Vehicle parking area"
                className="h-[300px] w-full rounded-[25px] object-cover shadow-lg sm:h-[390px]"
              />

              <div className="absolute bottom-4 left-4 flex items-center gap-3 rounded-xl bg-white p-4 shadow-lg">
                <CarFront size={28} className="text-[#A9824B]" />
                <div>
                  <p className="text-sm font-bold">वाहन पार्किंग</p>
                  <p className="text-xs text-gray-500">Vehicle Parking</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FOOD SECTION */}

        <section className="px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto max-w-7xl">
            <SectionTitle
              label="HOMEMADE FOOD"
              title="भोजन में स्वाद,"
              highlight="हर निवाले में अपनापन।"
              description="सुबह के नाश्ते से लेकर दोपहर और रात्रि के भोजन तक घर की रसोई के स्वाद का आनंद लें।"
            />

            {/* BREAKFAST */}

            <div className="grid gap-6 lg:grid-cols-[0.75fr_1.25fr]">
              <div className="rounded-[25px] bg-[#294735] p-7 text-white sm:p-9">
                <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-xl bg-[#D7B77C] text-[#294735]">
                  <Coffee size={27} />
                </div>

                <p className="text-xs font-bold tracking-widest text-[#D7B77C]">
                  GOOD MORNING
                </p>

                <h3 className="mt-3 text-3xl font-bold">
                  सुबह का नाश्ता
                </h3>

                <p className="mt-1 font-serif italic text-xl text-[#D7B77C]">
                  Breakfast
                </p>

                <p className="mt-5 text-sm leading-8 text-white/75">
                  सुबह की शुरुआत गरमागरम चाय, पोहा, पराठा और
                  स्वादिष्ट नाश्ते के साथ।
                </p>

                <div className="mt-7 flex items-center gap-2 text-xs text-white/70">
                  <Sun size={16} className="text-[#D7B77C]" />
                  स्वादिष्ट सुबह की शुरुआत
                </div>
              </div>

              <div className="rounded-[25px] border border-[#E8E3D9] bg-white p-6 sm:p-8">
                <div className="flex items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-bold tracking-widest text-[#A9824B]">
                      BREAKFAST MENU
                    </p>
                    <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                      नाश्ते में उपलब्ध विकल्प
                    </h3>
                  </div>
                  <Coffee size={26} className="text-[#A9824B]" />
                </div>

                <div className="mt-6 grid gap-3 sm:grid-cols-2">
                  {breakfast.map((item) => (
                    <div
                      key={item.name}
                      className="flex items-center gap-3 rounded-xl bg-[#F8F7F2] p-3.5 transition hover:bg-[#F0EFE8]"
                    >
                      <span className="text-2xl">{item.icon}</span>
                      <div>
                        <h4 className="text-sm font-bold">{item.name}</h4>
                        <p className="mt-1 text-xs text-gray-500">
                          {item.detail}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-xs leading-6 text-gray-500">
                  नाश्ते के व्यंजन उपलब्धता और पूर्व अनुरोध के अनुसार दिए जाएँगे।
                </p>
              </div>
            </div>

            {/* SATVIK FOOD */}

            <div className="mt-8 grid overflow-hidden rounded-[25px] border border-[#E8E3D9] bg-white lg:grid-cols-2">
              <div className="p-7 sm:p-10">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF0E8] text-[#294735]">
                  <Leaf size={26} />
                </div>

                <p className="text-xs font-bold tracking-widest text-[#A9824B]">
                  PURE & SATVIK
                </p>

                <h3 className="mt-3 text-2xl font-bold sm:text-3xl">
                  सात्विक घर का भोजन
                </h3>

                <p className="mt-4 text-sm leading-8 text-gray-600">
                  सादगी और शुद्धता के साथ तैयार घर जैसा भोजन।
                  अनुरोध पर बिना लहसुन-प्याज का सात्विक भोजन भी
                  बनाया जा सकता है।
                </p>

                <div className="mt-6 space-y-3">
                  {[
                    "ताजा घर का बना भोजन",
                    "बिना लहसुन-प्याज का विकल्प",
                    "मौसमी हरी सब्जियाँ",
                    "देसी घी और घर की दाल",
                  ].map((item) => (
                    <div key={item} className="flex items-center gap-3 text-sm">
                      <Check size={16} className="text-[#A9824B]" />
                      {item}
                    </div>
                  ))}
                </div>
              </div>

              <Photo
                src="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=85"
                fallback="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1200&q=80"
                alt="Indian vegetarian homemade food"
                className="h-[300px] w-full object-cover lg:h-full"
              />
            </div>

            {/* SPECIAL THALI HEADING */}

            <div className="mb-9 mt-20 text-center">
              <p className="text-xs font-bold tracking-widest text-[#A9824B]">
                LUNCH & DINNER
              </p>

              <h3 className="mt-3 text-2xl font-bold sm:text-4xl">
                दोपहर एवं रात्रि की विशेष थालियाँ
              </h3>

              <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-gray-600">
                पारंपरिक भारतीय और बुंदेलखंडी स्वाद से सजी विशेष थालियाँ।
              </p>
            </div>

            <div className="grid gap-7 lg:grid-cols-2">

              {/* SATVIK THALI */}

              <div className="overflow-hidden rounded-[25px] border border-[#E8E3D9] bg-white shadow-sm">
                <div className="relative h-60">
                  <Photo
                    src="https://images.unsplash.com/photo-1565557623262-b51c2513a641?w=1200&q=85"
                    fallback="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=80"
                    alt="Indian vegetarian thali"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                  <div className="absolute bottom-5 left-6 text-white">
                    <p className="text-xs font-bold tracking-widest text-[#D7B77C]">
                      HOMEMADE MEAL
                    </p>
                    <h3 className="mt-2 text-2xl font-bold">
                      सात्विक घर की थाली
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-semibold">शुद्ध सात्विक भोजन</p>
                    <Price>कीमत के लिए संपर्क करें</Price>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    दाल, मौसमी सब्जियों, रोटी, चावल और देसी घी के साथ
                    घर की पारंपरिक थाली।
                  </p>

                  <FoodList items={satvikThali} />
                </div>
              </div>

              {/* BUNDELKHANDI THALI */}

              <div className="overflow-hidden rounded-[25px] border border-[#E8E3D9] bg-white shadow-sm">
                <div className="relative h-60">
                  <Photo
                    src="https://images.unsplash.com/photo-1547592180-85f173990554?w=1200&q=85"
                    fallback="https://images.unsplash.com/photo-1546833999-b9f581a1996d?w=1200&q=80"
                    alt="Traditional Indian meal"
                    className="h-full w-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 to-transparent" />
                  <div className="absolute bottom-5 left-6 text-white">
                    <p className="text-xs font-bold tracking-widest text-[#D7B77C]">
                      BUNDELKHAND SPECIAL
                    </p>
                    <h3 className="mt-2 text-2xl font-bold">
                      शाही बुंदेलखंडी थाली
                    </h3>
                  </div>
                </div>

                <div className="p-6 sm:p-8">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <p className="text-sm font-semibold">बुंदेलखंडी पारंपरिक स्वाद</p>
                    <Price>कीमत के लिए संपर्क करें</Price>
                  </div>

                  <p className="mt-4 text-sm leading-7 text-gray-600">
                    कढ़ी-पकोड़ा, देसी घी की बाटी और पारंपरिक देशी
                    व्यंजनों के स्वाद से भरपूर थाली।
                  </p>

                  <FoodList items={bundelkhandiThali} />
                </div>
              </div>
            </div>

            {/* FASTING THALI */}

            <div className="mt-8 grid overflow-hidden rounded-[25px] bg-[#294735] text-white lg:grid-cols-[0.8fr_1.2fr]">
              <div className="p-7 sm:p-9">
                <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-[#D7B77C] text-[#294735]">
                  <Wheat size={25} />
                </div>

                <p className="text-xs font-bold tracking-widest text-[#D7B77C]">
                  FASTING SPECIAL
                </p>

                <h3 className="mt-3 text-2xl font-bold">
                  व्रत / फलाहारी थाली
                </h3>

                <p className="mt-2 text-sm text-white/70">
                  अनुरोध पर उपलब्ध
                </p>

                <div className="mt-6 inline-flex rounded-xl bg-[#D7B77C] px-5 py-3 text-lg font-bold text-[#20392B]">
                  ₹200 / थाली
                </div>
              </div>

              <div className="bg-white p-7 text-[#294735] sm:p-9">
                <p className="text-sm font-bold">थाली में शामिल</p>
                <FoodList items={fastingItems} />
              </div>
            </div>

            {/* ADD ONS */}

            <div className="mt-8 grid gap-6 lg:grid-cols-2">
              <div className="rounded-[25px] border border-[#E8E3D9] bg-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <CookingPot size={25} className="text-[#A9824B]" />
                  <h3 className="text-xl font-bold">अतिरिक्त व्यंजन</h3>
                </div>

                <div className="mt-7 space-y-5">
                  {extras.map((item) => (
                    <div key={item.name} className="flex items-center justify-between gap-4 border-b border-dashed border-[#E5E1D7] pb-4 last:border-0">
                      <p className="text-sm text-gray-700">{item.name}</p>
                      <Price>{item.price}</Price>
                    </div>
                  ))}
                </div>
              </div>

              <div className="rounded-[25px] border border-[#E8E3D9] bg-white p-6 sm:p-8">
                <div className="flex items-center gap-3">
                  <Cake size={25} className="text-[#A9824B]" />
                  <h3 className="text-xl font-bold">घर की मिठाई</h3>
                </div>

                <div className="mt-7 space-y-5">
                  {desserts.map((item) => (
                    <div key={item.name} className="flex items-center justify-between gap-4 border-b border-dashed border-[#E5E1D7] pb-4 last:border-0">
                      <p className="text-sm text-gray-700">{item.name}</p>
                      <Price>{item.price}</Price>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* FOOD NOTE */}

            <div className="mt-8 rounded-2xl border border-[#E8E3D9] bg-white p-5 sm:p-7">
              <div className="flex items-start gap-3">
                <Leaf size={22} className="mt-1 shrink-0 text-[#A9824B]" />
                <div>
                  <h4 className="font-bold">भोजन संबंधी विशेष सूचना</h4>
                  <p className="mt-2 text-sm leading-7 text-gray-600">
                    भोजन बिना लहसुन-प्याज के सात्विक पद्धति से भी
                    बनाया जा सकता है। कृपया विशेष भोजन और फलाहारी
                    थाली के लिए पहले से अनुरोध करें। व्यंजन मौसम और
                    उपलब्धता के अनुसार बदल सकते हैं।
                  </p>
                </div>
              </div>
            </div>

            {/* FOOD CTA */}

            <div className="mt-8 flex flex-col items-center justify-between gap-5 rounded-[25px] bg-[#20392B] p-7 text-center text-white md:flex-row md:text-left">
              <div>
                <p className="text-xs font-bold tracking-widest text-[#D7B77C]">
                  FOOD ENQUIRY
                </p>
                <h3 className="mt-2 text-xl font-bold sm:text-2xl">
                  अपनी पसंद के भोजन के लिए पूछताछ करें
                </h3>
                <p className="mt-2 text-sm text-white/70">
                  भोजन की उपलब्धता और कीमत जानने के लिए संपर्क करें।
                </p>
              </div>

              <Link
                to="/contact"
                className="inline-flex shrink-0 items-center gap-2 rounded-xl bg-[#D7B77C] px-6 py-4 text-sm font-bold text-[#20392B] hover:bg-white"
              >
                भोजन की पूछताछ करें <ArrowRight size={17} />
              </Link>
            </div>
          </div>
        </section>

        {/* ROOMS & NEARBY */}

        <section className="bg-[#F0EFE8] px-5 py-16 sm:px-8 sm:py-24">
          <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-2">
            <Photo
              src="https://images.unsplash.com/photo-1611892440504-42a792e24d32?w=1200&q=85"
              fallback={fallbackPhoto}
              alt="Comfortable guest room"
              className="h-[310px] w-full rounded-[25px] object-cover shadow-lg sm:h-[420px]"
            />

            <div>
              <p className="text-xs font-bold tracking-widest text-[#A9824B]">
                EXPLORE KHAJURAHO
              </p>

              <h2 className="mt-3 text-3xl font-semibold sm:text-4xl">
                आराम से ठहरें,
                <span className="mt-2 block font-serif italic text-[#A9824B]">
                  खजुराहो को करीब से जानें।
                </span>
              </h2>

              <p className="mt-5 text-sm leading-8 text-gray-600">
                अपने ठहरने के लिए उपलब्ध कमरों को देखें और खजुराहो
                तथा आसपास के दर्शनीय स्थलों की यात्रा की योजना बनाएँ।
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <Link
                  to="/rooms"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#294735] px-6 py-4 text-sm font-bold text-white hover:bg-[#20392B]"
                >
                  कमरे देखें <ArrowRight size={17} />
                </Link>

                <Link
                  to="/nearby-places"
                  className="inline-flex items-center gap-2 rounded-xl border border-[#294735]/30 px-6 py-4 text-sm font-bold text-[#294735] hover:bg-white"
                >
                  आसपास के स्थल <MapPin size={17} />
                </Link>
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}

        <section className="bg-[#20392B] px-5 py-20 text-center text-white sm:px-8 sm:py-24">
          <div className="mx-auto max-w-4xl">
            <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#D7B77C] text-[#20392B]">
              <HeartHandshake size={27} />
            </div>

            <p className="text-xs font-bold tracking-[0.2em] text-[#D7B77C]">
              WE LOOK FORWARD TO WELCOMING YOU
            </p>

            <h2 className="mt-4 text-3xl font-semibold sm:text-4xl lg:text-5xl">
              आपका स्वागत है,
              <span className="mt-2 block font-serif italic text-[#D7B77C]">
                अपने घर जैसे ठिकाने पर।
              </span>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-sm leading-8 text-white/70">
              अपने ठहरने की तारीख, कमरे और भोजन की जानकारी के लिए
              हमसे संपर्क करें।
            </p>

            <div className="mt-8 flex flex-wrap justify-center gap-3">
              <Link
                to="/booking"
                className="inline-flex items-center gap-2 rounded-xl bg-[#D7B77C] px-7 py-4 text-sm font-bold text-[#20392B] hover:bg-white"
              >
                Book Your Stay <ArrowRight size={17} />
              </Link>

              <a
                href="tel:9893520532"
                className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-7 py-4 text-sm font-bold text-white hover:bg-white hover:text-[#20392B]"
              >
                <Phone size={17} /> Call Us
              </a>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
