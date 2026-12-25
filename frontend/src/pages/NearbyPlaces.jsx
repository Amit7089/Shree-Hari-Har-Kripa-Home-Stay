
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Search,
  MapPin,
  Navigation,
  ArrowUpRight,
  Trees,
  Landmark,
  Waves,
  Camera,
  Compass,
  Phone,
  Sparkles,
  X,
} from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const places = [
  {
    id: 1,
    name: "खजुराहो मंदिर समूह",
    subtitle: "UNESCO World Heritage Site",
    category: "ऐतिहासिक स्थल",
    distance: "लगभग 8–10 KM",
    description:
      "विश्व प्रसिद्ध मंदिरों की अद्भुत वास्तुकला, सुंदर नक्काशी और ऐतिहासिक धरोहर का अनुभव करें।",
    image:
      "https://untiempofueradecasa.com/galerias/images/india/khajuraho/khajuraho10.webp",
    map: "Khajuraho Group of Monuments",
    icon: Landmark,
    tag: "Must Visit",
  },
  {
    id: 2,
    name: "बेनीसागर डैम",
    subtitle: "Beni Sagar Dam",
    category: "प्राकृतिक स्थल",
    distance: "लगभग 5–8 KM",
    description:
      "शांत वातावरण, पानी और प्राकृतिक सुंदरता के बीच समय बिताने के लिए एक अच्छा स्थान।",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/43/Beni_Sagar_Dam_Khajuraho_Madhya_Pradesh.jpg",
    map: "Benisagar Dam Madhya Pradesh",
    icon: Waves,
    tag: "Nature",
  },
  {
    id: 3,
    name: "रनेह जलप्रपात",
    subtitle: "Raneh Falls",
    category: "प्राकृतिक स्थल",
    distance: "लगभग 28–31 KM",
    description:
      "केन नदी के किनारे रंग-बिरंगी चट्टानों से बना खूबसूरत प्राकृतिक कैन्यन और जलप्रपात।",
    image:
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D375%2Cheight%3D375%2Cdpr%3D2/tour_img/d8e55d1b00a99026d976ad42cac279f413a0910c49d73623431b4165caced768.jpeg",
    map: "Raneh Falls Madhya Pradesh",
    icon: Waves,
    tag: "Popular",
  },
  {
    id: 4,
    name: "पांडव जलप्रपात",
    subtitle: "Pandav Falls & Caves",
    category: "प्राकृतिक स्थल",
    distance: "लगभग 42–45 KM",
    description:
      "घने जंगल, सुंदर झरना और प्राचीन गुफाओं के लिए प्रसिद्ध प्राकृतिक पर्यटन स्थल।",
    image:
      "https://upload.wikimedia.org/wikipedia/commons/4/43/Pandav_falls.jpg",
    map: "Pandav Falls and Caves Panna",
    icon: Trees,
    tag: "Nature",
  },
  {
    id: 5,
    name: "पन्ना टाइगर रिजर्व",
    subtitle: "Panna Tiger Reserve – Madla Gate",
    category: "वन्यजीव स्थल",
    distance: "लगभग 33–38 KM",
    description:
      "जंगल सफारी, वन्यजीव और प्रकृति को करीब से देखने का शानदार अवसर।",
    image:
      "https://assets.cntraveller.in/photos/60ba22501fa22668f025a4e4/16%3A9/w_2560%2Cc_limit/Panna-tiger-reserve-madhya-pradesh-unesco-1366x768.jpg",
    map: "Panna Tiger Reserve Madla Gate",
    icon: Trees,
    tag: "Wildlife",
  },
  {
    id: 6,
    name: "आदिवर्त संग्रहालय",
    subtitle: "Aadivart Tribal Museum",
    category: "सांस्कृतिक स्थल",
    distance: "लगभग 8–11 KM",
    description:
      "मध्य प्रदेश की जनजातीय संस्कृति, पारंपरिक घरों, कला और लोकजीवन को जानने का अवसर।",
    image:
      "https://media.assettype.com/outlooktraveller/2024-03/8a688db8-388b-475b-bdd1-36f8554852b3/IMG_20240220_123638.jpeg",
    map: "Aadivart Tribal Museum Khajuraho",
    icon: Landmark,
    tag: "Culture",
  },
  {
    id: 7,
    name: "पूर्वी मंदिर समूह",
    subtitle: "Eastern Group of Temples",
    category: "ऐतिहासिक स्थल",
    distance: "लगभग 9–12 KM",
    description:
      "जैन और हिंदू मंदिरों की ऐतिहासिक विरासत तथा सुंदर पत्थर की नक्काशी देखें।",
    image:
      "https://untiempofueradecasa.com/galerias/images/india/khajuraho/khajuraho10.webp",
    map: "Eastern Group of Temples Khajuraho",
    icon: Landmark,
    tag: "Heritage",
  },
  {
    id: 8,
    name: "दक्षिणी मंदिर समूह",
    subtitle: "Southern Group of Temples",
    category: "ऐतिहासिक स्थल",
    distance: "लगभग 12–15 KM",
    description:
      "धुलादेव और चतुर्भुज मंदिर जैसे ऐतिहासिक मंदिरों की शांत और सुंदर वास्तुकला देखें।",
    image:
      "https://untiempofueradecasa.com/galerias/images/india/khajuraho/khajuraho10.webp",
    map: "Southern Group of Temples Khajuraho",
    icon: Landmark,
    tag: "Heritage",
  },
  {
    id: 9,
    name: "अजयगढ़ किला",
    subtitle: "Ajaygarh Fort",
    category: "ऐतिहासिक स्थल",
    distance: "लगभग 65–80 KM",
    description:
      "चंदेलकालीन इतिहास, पहाड़ी किले और आसपास के सुंदर प्राकृतिक दृश्यों का अनुभव करें।",
    image:
      "https://www.kanha-national-park.com/images/ajaigarh-fort-01.webp",
    map: "Ajaygarh Fort Madhya Pradesh",
    icon: Landmark,
    tag: "History",
  },
  {
    id: 10,
    name: "केन नदी और घड़ियाल अभयारण्य",
    subtitle: "Ken Gharial Sanctuary",
    category: "वन्यजीव स्थल",
    distance: "लगभग 28–35 KM",
    description:
      "केन नदी का प्राकृतिक वातावरण और घड़ियाल संरक्षण क्षेत्र देखने का अवसर।",
    image:
      "https://cdn.getyourguide.com/image/format%3Dauto%2Cfit%3Dcrop%2Cgravity%3Dauto%2Cquality%3D60%2Cwidth%3D375%2Cheight%3D375%2Cdpr%3D2/tour_img/d8e55d1b00a99026d976ad42cac279f413a0910c49d73623431b4165caced768.jpeg",
    map: "Ken Gharial Sanctuary Khajuraho",
    icon: Trees,
    tag: "Wildlife",
  },
  {
    id: 11,
    name: "धुबेला संग्रहालय",
    subtitle: "Dhubela Museum",
    category: "सांस्कृतिक स्थल",
    distance: "लगभग 65–70 KM",
    description:
      "महाराजा छत्रसाल के इतिहास, बुंदेलखंड की विरासत और ऐतिहासिक वस्तुओं को जानें।",
    image:
      "https://images.unsplash.com/photo-1566127992631-137a642a90f4?w=1000&q=85",
    map: "Dhubela Museum Chhatarpur",
    icon: Landmark,
    tag: "Culture",
  },
  {
    id: 12,
    name: "पन्ना शहर",
    subtitle: "Panna City",
    category: "सांस्कृतिक स्थल",
    distance: "लगभग 40–50 KM",
    description:
      "मंदिरों, स्थानीय बाजारों और बुंदेलखंड की सांस्कृतिक पहचान के लिए प्रसिद्ध शहर।",
    image:
      "https://images.unsplash.com/photo-1518005020951-eccb494ad742?w=1000&q=85",
    map: "Panna Madhya Pradesh",
    icon: Compass,
    tag: "Explore",
  },
];

const categories = [
  "सभी जगहें",
  "ऐतिहासिक स्थल",
  "प्राकृतिक स्थल",
  "वन्यजीव स्थल",
  "सांस्कृतिक स्थल",
];

const getDirections = (destination) => {
  const origin = encodeURIComponent(
    "Shree Hari Har Kripa Home Stay, Bamitha, Madhya Pradesh"
  );
  const destinationText = encodeURIComponent(destination);

  return `https://www.google.com/maps/dir/?api=1&origin=${origin}&destination=${destinationText}&travelmode=driving`;
};

function PlaceCard({ place, index }) {
  const [imageError, setImageError] = useState(false);
  const Icon = place.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 35 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.08 }}
      className="group overflow-hidden rounded-[26px] border border-[#e9e5dc] bg-white shadow-[0_12px_40px_rgba(30,50,35,0.06)] transition-all duration-500 hover:-translate-y-2 hover:shadow-[0_20px_50px_rgba(30,50,35,0.13)]"
    >
      <div className="relative h-[245px] overflow-hidden bg-[#e8e9df]">
        <img
          src={
            imageError
              ? "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=1000&q=85"
              : place.image
          }
          alt={place.name}
          loading="lazy"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/5 to-black/10" />

        <span className="absolute left-4 top-4 rounded-full border border-white/30 bg-white/90 px-4 py-1.5 text-xs font-semibold text-[#244a35] backdrop-blur-md">
          {place.tag}
        </span>

        <div className="absolute bottom-4 left-4 flex items-center gap-2 text-white">
          <span className="rounded-full bg-white/20 p-2 backdrop-blur-md">
            <Icon size={17} />
          </span>
          <span className="text-sm font-medium">{place.category}</span>
        </div>

        <span className="absolute bottom-4 right-4 rounded-full bg-[#d6b779] px-3 py-1.5 text-xs font-bold text-[#233b2d]">
          {place.distance}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#a17e42]">
          {place.subtitle}
        </p>

        <h3 className="mb-3 text-xl font-bold text-[#243d2d]">
          {place.name}
        </h3>

        <p className="min-h-[72px] text-sm leading-7 text-[#777970]">
          {place.description}
        </p>

        <div className="my-5 h-px bg-[#eeeae2]" />

        <a
          href={getDirections(place.map)}
          target="_blank"
          rel="noreferrer"
          className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#254632] px-4 py-3 text-sm font-semibold text-white transition-all duration-300 hover:bg-[#a78349]"
        >
          <Navigation size={16} />
          Get Directions
          <ArrowUpRight size={16} />
        </a>
      </div>
    </motion.article>
  );
}

export default function NearbyPlaces() {
  const [selectedCategory, setSelectedCategory] = useState("सभी जगहें");
  const [searchText, setSearchText] = useState("");

  const filteredPlaces = useMemo(() => {
    return places.filter((place) => {
      const matchesCategory =
        selectedCategory === "सभी जगहें" ||
        place.category === selectedCategory;

      const search = searchText.trim().toLowerCase();

      const matchesSearch =
        !search ||
        place.name.toLowerCase().includes(search) ||
        place.subtitle.toLowerCase().includes(search) ||
        place.category.toLowerCase().includes(search);

      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchText]);

  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#faf9f5]">
        {/* Hero Section */}
        <section className="relative flex min-h-[420px] items-center overflow-hidden bg-[#183728] py-24 sm:min-h-[490px]">
          <img
            src="https://untiempofueradecasa.com/galerias/images/india/khajuraho/khajuraho10.webp"
            alt="Khajuraho temples"
            className="absolute inset-0 h-full w-full object-cover opacity-30"
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#102b1d]/95 via-[#173b29]/80 to-[#173b29]/30" />

          <div className="relative mx-auto w-full max-w-7xl px-5 sm:px-8">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
              className="max-w-3xl"
            >
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-[#d6b779]/50 bg-white/10 px-4 py-2 text-sm text-[#e6cc98] backdrop-blur-md">
                <Sparkles size={15} />
                Explore Around Khajuraho
              </div>

              <p className="mb-4 text-xs font-bold uppercase tracking-[4px] text-[#d6b779]">
                Discover • Explore • Experience
              </p>

              <h1 className="text-4xl font-bold leading-tight text-white sm:text-5xl md:text-6xl">
                आस-पास के
                <span className="block text-[#dfc28b]">
                  प्रमुख स्थल
                </span>
              </h1>

              <p className="mt-6 max-w-2xl text-base leading-8 text-white/80 sm:text-lg">
                Shree Hari Har Kripa Home Stay, Bamitha में ठहरें और
                खजुराहो तथा आसपास के खूबसूरत पर्यटन स्थलों को करीब से
                जानें।
              </p>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href="#places"
                  className="inline-flex items-center gap-2 rounded-xl bg-[#d6b779] px-6 py-3.5 text-sm font-bold text-[#203b2b] transition hover:bg-white"
                >
                  Explore Places
                  <ArrowUpRight size={17} />
                </a>

                <a
                  href="tel:+919893520532"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/40 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#203b2b]"
                >
                  <Phone size={17} />
                  Call Us
                </a>
              </div>
            </motion.div>
          </div>
        </section>

        {/* Intro */}
        <section className="mx-auto max-w-7xl px-5 pb-8 pt-16 sm:px-8 sm:pt-20">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[3px] text-[#a78349]">
              Explore Nearby Attractions
            </span>

            <h2 className="mt-4 text-3xl font-bold text-[#243d2d] sm:text-4xl">
              आपके सफर को बनाएँ यादगार
            </h2>

            <p className="mt-5 text-sm leading-8 text-[#777970] sm:text-base">
              हमारे होम स्टे से आसपास के ऐतिहासिक मंदिर, प्राकृतिक
              जलप्रपात, जंगल और सांस्कृतिक स्थल घूमने का आनंद लें।
              अपनी पसंद की जगह चुनें और रास्ता जानने के लिए Get
              Directions पर क्लिक करें।
            </p>
          </div>
        </section>

        {/* Search and Filters */}
        <section
          id="places"
          className="mx-auto max-w-7xl scroll-mt-24 px-5 py-10 sm:px-8"
        >
          <div className="mb-8 flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[2px] text-[#a78349]">
                Explore Destinations
              </p>
              <h2 className="mt-2 text-2xl font-bold text-[#243d2d] sm:text-3xl">
                घूमने की खूबसूरत जगहें
              </h2>
            </div>

            <div className="relative w-full lg:max-w-sm">
              <Search
                size={19}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-[#8b9185]"
              />
              <input
                type="text"
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="जगह का नाम खोजें..."
                className="w-full rounded-xl border border-[#e5e1d8] bg-white py-3.5 pl-12 pr-11 text-sm text-[#243d2d] outline-none transition focus:border-[#a78349] focus:ring-2 focus:ring-[#a78349]/10"
              />

              {searchText && (
                <button
                  onClick={() => setSearchText("")}
                  aria-label="Clear search"
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#777970] hover:text-[#243d2d]"
                >
                  <X size={17} />
                </button>
              )}
            </div>
          </div>

          <div className="mb-9 flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`shrink-0 rounded-full px-5 py-2.5 text-sm font-semibold transition-all ${
                  selectedCategory === category
                    ? "bg-[#254632] text-white shadow-md"
                    : "border border-[#e5e1d8] bg-white text-[#657064] hover:border-[#a78349] hover:text-[#254632]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-[#777970]">
              कुल{" "}
              <span className="font-bold text-[#254632]">
                {filteredPlaces.length}
              </span>{" "}
              स्थान मिले
            </p>
            <span className="hidden text-xs text-[#92958b] sm:block">
              Explore the beauty of Bundelkhand
            </span>
          </div>

          {filteredPlaces.length > 0 ? (
            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredPlaces.map((place, index) => (
                <PlaceCard
                  key={place.id}
                  place={place}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[#d9d5ca] bg-white px-5 py-16 text-center">
              <Search className="mx-auto mb-4 text-[#a78349]" size={35} />
              <h3 className="text-xl font-bold text-[#243d2d]">
                कोई जगह नहीं मिली
              </h3>
              <p className="mt-2 text-sm text-[#777970]">
                कृपया किसी दूसरे नाम से खोजें।
              </p>
              <button
                onClick={() => {
                  setSearchText("");
                  setSelectedCategory("सभी जगहें");
                }}
                className="mt-5 rounded-lg bg-[#254632] px-5 py-2.5 text-sm font-semibold text-white"
              >
                सभी जगहें देखें
              </button>
            </div>
          )}
        </section>

        {/* Travel Assistance */}
        <section className="mx-auto max-w-7xl px-5 pb-20 pt-10 sm:px-8">
          <div className="relative overflow-hidden rounded-[30px] bg-[#1d3c2a] px-6 py-12 sm:px-12 sm:py-14">
            <div className="absolute -right-16 -top-20 h-64 w-64 rounded-full border border-white/10" />
            <div className="absolute -right-5 -top-10 h-44 w-44 rounded-full border border-white/10" />

            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <div className="mb-4 flex items-center gap-2 text-sm font-semibold text-[#d6b779]">
                  <Compass size={18} />
                  Travel Assistance
                </div>

                <h2 className="text-2xl font-bold leading-snug text-white sm:text-3xl">
                  घूमने की योजना बनाइए,
                  <span className="block text-[#dfc28b]">
                    बाकी मदद हम करेंगे।
                  </span>
                </h2>

                <p className="mt-4 text-sm leading-7 text-white/70">
                  आसपास के पर्यटन स्थलों की जानकारी, स्थानीय यात्रा
                  और वाहन सुविधा के लिए हमसे संपर्क करें।
                </p>
              </div>

              <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
                <a
                  href="tel:+919893520532"
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#d6b779] px-6 py-3.5 text-sm font-bold text-[#203b2b] transition hover:bg-white"
                >
                  <Phone size={17} />
                  Call Now
                </a>

                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/30 px-6 py-3.5 text-sm font-semibold text-white transition hover:bg-white hover:text-[#203b2b]"
                >
                  Contact Us
                  <ArrowUpRight size={17} />
                </Link>
              </div>
            </div>
          </div>

          <p className="mt-5 text-center text-xs leading-6 text-[#8b8d83]">
            * सभी दूरियाँ Bamitha से अनुमानित सड़क दूरी हैं। रास्ते और
            चुने गए मार्ग के अनुसार दूरी बदल सकती है। यात्रा से पहले
            Google Maps पर मार्ग जाँच लें। कुछ स्थानों पर प्रवेश और
            सफारी के नियम अलग हो सकते हैं।
          </p>
        </section>
      </main>

      <Footer />
    </>
  );
}
