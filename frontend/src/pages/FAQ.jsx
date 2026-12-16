
import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  Search,
  Plus,
  Minus,
  MessageCircle,
  ArrowRight,
  HelpCircle,
  CalendarCheck,
  BedDouble,
  MapPin,
  CreditCard,
  ShieldCheck,
  ChevronRight,
} from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const faqData = [
  {
    category: "Booking",
    icon: CalendarCheck,
    question: "How can I book a room at the home stay?",
    answer:
      "You can visit our Rooms page, select your preferred room and submit a booking enquiry. You can also contact us directly by phone or WhatsApp.",
  },
  {
    category: "Booking",
    icon: CalendarCheck,
    question: "How will I know if my booking is confirmed?",
    answer:
      "Submitting an enquiry does not automatically confirm a reservation. Please contact the property directly to confirm room availability and booking status.",
  },
  {
    category: "Booking",
    icon: CalendarCheck,
    question: "Can I enquire about room availability before visiting?",
    answer:
      "Yes. Contact us by phone or WhatsApp with your planned check-in and check-out dates to enquire about availability.",
  },
  {
    category: "Rooms",
    icon: BedDouble,
    question: "What types of rooms are available?",
    answer:
      "Our website currently displays Standard Room, Deluxe Room and Family Room options. Please contact the property to verify the actual room types and availability.",
  },
  {
    category: "Rooms",
    icon: BedDouble,
    question: "How can I know the room facilities and prices?",
    answer:
      "Visit our Rooms page to explore the room information and displayed prices. Please confirm the final rate and facilities directly with the property before booking.",
  },
  {
    category: "Rooms",
    icon: BedDouble,
    question: "Can I book a room for my family?",
    answer:
      "You can enquire about the Family Room through our booking page. Please confirm its capacity and availability with the property.",
  },
  {
    category: "Location",
    icon: MapPin,
    question: "Where is Shree Hari Har Kripa Home Stay located?",
    answer:
      "Shree Hari Har Kripa Home Stay is located in Bamitha, Madhya Pradesh, near Khajuraho.",
  },
  {
    category: "Location",
    icon: MapPin,
    question: "How can I find directions to the property?",
    answer:
      "Open the Contact page and use the Get Directions link to view the location on Google Maps. Please verify the exact destination before starting your journey.",
  },
  {
    category: "Policies",
    icon: ShieldCheck,
    question: "What are the check-in and check-out timings?",
    answer:
      "Please contact the property directly to confirm check-in and check-out timings before your arrival.",
  },
  {
    category: "Policies",
    icon: CreditCard,
    question: "What payment methods are accepted?",
    answer:
      "Please contact the property directly to confirm the available payment methods and any advance payment requirements.",
  },
  {
    category: "Policies",
    icon: ShieldCheck,
    question: "What is the cancellation policy?",
    answer:
      "Cancellation and refund conditions should be confirmed directly with the property before making a reservation.",
  },
];

const categories = [
  "All Questions",
  "Booking",
  "Rooms",
  "Location",
  "Policies",
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFAQs = useMemo(() => {
    return faqData.filter((item) => {
      const matchesCategory =
        activeCategory === "All Questions" ||
        item.category === activeCategory;

      const searchText =
        `${item.question} ${item.answer} ${item.category}`.toLowerCase();

      return matchesCategory && searchText.includes(search.toLowerCase());
    });
  }, [activeCategory, search]);

  const handleCategory = (category) => {
    setActiveCategory(category);
    setOpenIndex(0);
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F7F2] text-[#294735]">

        {/* HERO */}
        <section className="relative overflow-hidden bg-[#263F30]">
          <div className="absolute -right-24 -top-32 w-96 h-96 rounded-full border border-white/10" />
          <div className="absolute -left-20 -bottom-40 w-80 h-80 rounded-full border border-white/10" />

          <div className="relative max-w-[1250px] mx-auto px-5 sm:px-8 py-20 sm:py-28">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="max-w-3xl mx-auto text-center"
            >
              <div className="flex items-center justify-center gap-3 mb-5">
                <span className="w-8 h-px bg-[#D7B77C]" />
                <span className="text-[#D7B77C] text-[10px] sm:text-xs uppercase tracking-[0.3em]">
                  Help & Information
                </span>
                <span className="w-8 h-px bg-[#D7B77C]" />
              </div>

              <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl text-white leading-tight">
                Frequently Asked
                <span className="block italic text-[#D7B77C]">
                  Questions.
                </span>
              </h1>

              <p className="text-white/65 text-sm sm:text-base leading-7 mt-6 max-w-xl mx-auto">
                Find helpful information about room bookings,
                accommodation, location and your stay with us.
              </p>
            </motion.div>
          </div>
        </section>

        {/* FAQ CONTENT */}
        <section className="max-w-[1100px] mx-auto px-4 sm:px-8 py-14 sm:py-20">

          {/* SEARCH */}
          <div className="max-w-2xl mx-auto relative mb-10">
            <Search
              size={19}
              className="absolute left-5 top-1/2 -translate-y-1/2 text-[#A17B43]"
            />

            <input
              type="search"
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setOpenIndex(0);
              }}
              placeholder="Search your question..."
              className="w-full bg-white border border-[#E8E5DA] rounded-full py-4 pl-14 pr-5 text-sm outline-none focus:border-[#A17B43] focus:ring-2 focus:ring-[#A17B43]/10 transition"
            />
          </div>

          {/* CATEGORY FILTERS */}
          <div className="flex justify-start sm:justify-center gap-2 overflow-x-auto pb-3 mb-10">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => handleCategory(category)}
                className={`shrink-0 px-5 py-3 rounded-full text-xs font-semibold transition ${
                  activeCategory === category
                    ? "bg-[#294735] text-white shadow-md"
                    : "bg-white border border-[#E8E5DA] text-gray-500 hover:border-[#294735] hover:text-[#294735]"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* FAQ LIST */}
          <div className="max-w-3xl mx-auto space-y-3">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((item, index) => {
                const Icon = item.icon;
                const isOpen = openIndex === index;

                return (
                  <motion.div
                    layout
                    key={`${item.category}-${item.question}`}
                    className={`bg-white border rounded-2xl overflow-hidden transition ${
                      isOpen
                        ? "border-[#B58A45]/50 shadow-sm"
                        : "border-[#EAE7DE]"
                    }`}
                  >
                    <button
                      onClick={() =>
                        setOpenIndex(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                      className="w-full flex items-center gap-3 sm:gap-5 text-left px-4 sm:px-6 py-5"
                    >
                      <div className="w-10 h-10 shrink-0 rounded-xl bg-[#294735]/10 flex items-center justify-center text-[#294735]">
                        <Icon size={19} />
                      </div>

                      <div className="flex-1 min-w-0">
                        <span className="block text-[9px] uppercase tracking-[0.18em] text-[#A17B43] font-semibold mb-1">
                          {item.category}
                        </span>

                        <h3 className="text-sm sm:text-base font-semibold text-[#294735] leading-6">
                          {item.question}
                        </h3>
                      </div>

                      <div
                        className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center transition ${
                          isOpen
                            ? "bg-[#294735] text-white"
                            : "bg-[#F3F1E9] text-[#294735]"
                        }`}
                      >
                        {isOpen ? (
                          <Minus size={16} />
                        ) : (
                          <Plus size={16} />
                        )}
                      </div>
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.25 }}
                          className="overflow-hidden"
                        >
                          <div className="pl-[68px] sm:pl-[88px] pr-5 sm:pr-8 pb-6">
                            <div className="h-px bg-[#EEECE5] mb-4" />

                            <p className="text-gray-500 text-sm leading-7">
                              {item.answer}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <div className="bg-white border border-[#EAE7DE] rounded-2xl py-16 px-5 text-center">
                <HelpCircle
                  size={36}
                  className="mx-auto text-[#A17B43]"
                />

                <h3 className="font-serif text-2xl mt-4">
                  No questions found
                </h3>

                <p className="text-gray-500 text-sm mt-2">
                  Try another keyword or category.
                </p>

                <button
                  onClick={() => {
                    setSearch("");
                    setActiveCategory("All Questions");
                    setOpenIndex(0);
                  }}
                  className="mt-5 text-sm font-semibold underline"
                >
                  Clear filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* STILL HAVE QUESTIONS */}
        <section className="max-w-[1100px] mx-auto px-4 sm:px-8 pb-16 sm:pb-24">
          <div className="relative overflow-hidden bg-[#EAE8DF] rounded-2xl sm:rounded-[28px] p-7 sm:p-12 text-center">
            <div className="absolute -right-20 -top-24 w-64 h-64 rounded-full border border-[#294735]/10" />

            <div className="relative max-w-xl mx-auto">
              <div className="w-12 h-12 rounded-full bg-[#294735] text-[#D7B77C] flex items-center justify-center mx-auto">
                <MessageCircle size={22} />
              </div>

              <span className="block text-[#A17B43] text-[10px] uppercase tracking-[0.25em] font-semibold mt-5">
                Need More Help?
              </span>

              <h2 className="font-serif text-3xl sm:text-4xl mt-3">
                Still have questions?
              </h2>

              <p className="text-gray-500 text-sm leading-7 mt-4">
                Our team will be happy to assist you with
                your booking enquiry and other information.
              </p>

              <div className="flex flex-col sm:flex-row justify-center gap-3 mt-7">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 bg-[#294735] text-white px-7 py-3.5 rounded-full text-xs font-semibold hover:bg-[#1F3426] transition"
                >
                  Contact Us
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 bg-[#D7B77C] text-[#263F30] px-7 py-3.5 rounded-full text-xs font-semibold hover:bg-white transition"
                >
                  Make An Enquiry
                  <ChevronRight size={16} />
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}
