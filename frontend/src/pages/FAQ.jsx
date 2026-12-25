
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
  Wifi,
  Car,
  Clock,
} from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

const faqData = [
  {
    category: "Booking",
    icon: CalendarCheck,
    questionHi: "हम अपने कमरे की बुकिंग कैसे कर सकते हैं?",
    questionEn: "How can I book a room at the home stay?",
    answerHi:
      "आप हमारे Rooms पेज पर जाकर अपनी पसंद का कमरा चुन सकते हैं और Booking Enquiry भेज सकते हैं। आप फोन या WhatsApp के माध्यम से भी सीधे संपर्क कर सकते हैं।",
    answerEn:
      "Visit our Rooms page, select your preferred room and submit a booking enquiry. You can also contact us directly by phone or WhatsApp.",
  },
  {
    category: "Booking",
    icon: CalendarCheck,
    questionHi: "बुकिंग कन्फर्म कैसे होगी?",
    questionEn: "How will I know if my booking is confirmed?",
    answerHi:
      "Website पर enquiry भेजने के बाद हमारी टीम आपसे संपर्क करेगी। केवल enquiry भेजने से booking confirm नहीं होती। कृपया कमरे की उपलब्धता और booking confirmation सीधे property से प्राप्त करें।",
    answerEn:
      "After submitting an enquiry, our team will contact you. An enquiry alone does not confirm a reservation. Please confirm room availability and booking status directly with the property.",
  },
  {
    category: "Booking",
    icon: CalendarCheck,
    questionHi: "क्या आने से पहले कमरे की उपलब्धता पूछ सकते हैं?",
    questionEn: "Can I check room availability before visiting?",
    answerHi:
      "जी हाँ! आप अपनी Check-in और Check-out तारीख बताकर फोन या WhatsApp पर कमरे की उपलब्धता पूछ सकते हैं।",
    answerEn:
      "Yes! Contact us by phone or WhatsApp with your planned check-in and check-out dates to enquire about room availability.",
  },
  {
    category: "Booking",
    icon: Clock,
    questionHi: "क्या एक दिन या उससे अधिक समय के लिए कमरा बुक कर सकते हैं?",
    questionEn: "Can I book a room for one or more nights?",
    answerHi:
      "जी हाँ, आप अपनी यात्रा की अवधि के अनुसार booking enquiry भेज सकते हैं। अंतिम उपलब्धता और किराये की पुष्टि property से कर लें।",
    answerEn:
      "Yes, you can send a booking enquiry according to your travel duration. Please confirm availability and the final rate with the property.",
  },
  {
    category: "Rooms",
    icon: BedDouble,
    questionHi: "Home Stay में कितने कमरे उपलब्ध हैं?",
    questionEn: "How many rooms are available?",
    answerHi:
      "हमारे Home Stay में कुल 9 कमरे हैं, जिन्हें तीन categories में रखा गया है: Aangan (Balcony Deluxe), Vaibhav (AC Deluxe) और Sadbhav (Standard Non-AC)।",
    answerEn:
      "Our home stay has 9 rooms across three categories: Aangan (Balcony Deluxe), Vaibhav (AC Deluxe) and Sadbhav (Standard Non-AC).",
  },
  {
    category: "Rooms",
    icon: BedDouble,
    questionHi: "Aangan, Vaibhav और Sadbhav कमरे में क्या अंतर है?",
    questionEn: "What is the difference between Aangan, Vaibhav and Sadbhav rooms?",
    answerHi:
      "Aangan Balcony Deluxe category है, Vaibhav AC Deluxe category है और Sadbhav Standard Non-AC category है। आप Rooms पेज पर इनकी जानकारी देख सकते हैं।",
    answerEn:
      "Aangan is our Balcony Deluxe category, Vaibhav is our AC Deluxe category, and Sadbhav is our Standard Non-AC category. Visit the Rooms page for more details.",
  },
  {
    category: "Rooms",
    icon: BedDouble,
    questionHi: "क्या सभी कमरों में Attached Bathroom है?",
    questionEn: "Do the rooms have attached bathrooms?",
    answerHi:
      "जी हाँ, हमारे कमरों में बड़े Attached Bathrooms उपलब्ध हैं, जिनका आकार लगभग 4 × 7 फीट है।",
    answerEn:
      "Yes, our rooms feature spacious attached bathrooms measuring approximately 4 × 7 feet.",
  },
  {
    category: "Rooms",
    icon: Wifi,
    questionHi: "क्या Home Stay में Free Wi-Fi उपलब्ध है?",
    questionEn: "Is free Wi-Fi available at the home stay?",
    answerHi:
      "जी हाँ, मेहमानों के लिए Free Wi-Fi की सुविधा उपलब्ध है।",
    answerEn:
      "Yes, free Wi-Fi is available for our guests.",
  },
  {
    category: "Rooms",
    icon: Car,
    questionHi: "क्या गाड़ी पार्क करने की सुविधा है?",
    questionEn: "Is private parking available?",
    answerHi:
      "जी हाँ, मेहमानों के वाहनों के लिए सुरक्षित Private Parking की सुविधा उपलब्ध है।",
    answerEn:
      "Yes, secure private parking is available for guests.",
  },
  {
    category: "Location",
    icon: MapPin,
    questionHi: "Shree Hari Har Kripa Home Stay कहाँ स्थित है?",
    questionEn: "Where is Shree Hari Har Kripa Home Stay located?",
    answerHi:
      "हमारा Home Stay Bamitha, Madhya Pradesh में NH-339B पर स्थित है, जो Khajuraho के पास है।",
    answerEn:
      "Shree Hari Har Kripa Home Stay is located on NH-339B in Bamitha, Madhya Pradesh, near Khajuraho.",
  },
  {
    category: "Location",
    icon: MapPin,
    questionHi: "Khajuraho Railway Station कितनी दूर है?",
    questionEn: "How far is Khajuraho Railway Station?",
    answerHi:
      "Khajuraho Railway Station हमारे Home Stay से लगभग 3–4 मिनट की दूरी पर है।",
    answerEn:
      "Khajuraho Railway Station is approximately 3–4 minutes away from our home stay.",
  },
  {
    category: "Location",
    icon: MapPin,
    questionHi: "Khajuraho Temples कितनी दूर हैं?",
    questionEn: "How far are the Khajuraho Temples?",
    answerHi:
      "प्रसिद्ध Khajuraho Temples हमारे Home Stay से लगभग 10 मिनट की दूरी पर हैं।",
    answerEn:
      "The famous Khajuraho Temples are approximately 10 minutes away from our home stay.",
  },
  {
    category: "Location",
    icon: MapPin,
    questionHi: "Panna National Park कितनी दूर है?",
    questionEn: "How far is Panna National Park?",
    answerHi:
      "Panna National Park हमारे Home Stay से लगभग 35 मिनट की दूरी पर है।",
    answerEn:
      "Panna National Park is approximately 35 minutes away from our home stay.",
  },
  {
    category: "Policies",
    icon: Clock,
    questionHi: "Check-in और Check-out का समय क्या है?",
    questionEn: "What are the check-in and check-out timings?",
    answerHi:
      "Check-in और Check-out के सही समय की जानकारी के लिए कृपया booking से पहले property से संपर्क करें।",
    answerEn:
      "Please contact the property directly to confirm check-in and check-out timings before your arrival.",
  },
  {
    category: "Policies",
    icon: CreditCard,
    questionHi: "कौन-कौन से Payment Methods स्वीकार किए जाते हैं?",
    questionEn: "What payment methods are accepted?",
    answerHi:
      "उपलब्ध Payment Methods और Advance Payment की जानकारी के लिए कृपया सीधे Home Stay से संपर्क करें।",
    answerEn:
      "Please contact the property directly to confirm accepted payment methods and any advance payment requirements.",
  },
  {
    category: "Policies",
    icon: ShieldCheck,
    questionHi: "क्या Booking Cancel करने पर Refund मिलेगा?",
    questionEn: "Can I get a refund if I cancel my booking?",
    answerHi:
      "Cancellation और Refund Policy की जानकारी booking करने से पहले property से जरूर प्राप्त करें।",
    answerEn:
      "Please confirm the cancellation and refund policy directly with the property before making a reservation.",
  },
];

const categories = [
  { value: "All Questions", hi: "सभी सवाल", en: "All Questions" },
  { value: "Booking", hi: "बुकिंग", en: "Booking" },
  { value: "Rooms", hi: "कमरे", en: "Rooms" },
  { value: "Location", hi: "लोकेशन", en: "Location" },
  { value: "Policies", hi: "नियम एवं सुविधाएँ", en: "Policies" },
];

export default function FAQ() {
  const [activeCategory, setActiveCategory] = useState("All Questions");
  const [search, setSearch] = useState("");
  const [openIndex, setOpenIndex] = useState(0);

  const filteredFAQs = useMemo(() => {
    const searchText = search.trim().toLowerCase();

    return faqData.filter((item) => {
      const matchesCategory =
        activeCategory === "All Questions" ||
        item.category === activeCategory;

      const searchableContent = [
        item.questionHi,
        item.questionEn,
        item.answerHi,
        item.answerEn,
        item.category,
      ]
        .join(" ")
        .toLowerCase();

      return (
        matchesCategory &&
        (!searchText || searchableContent.includes(searchText))
      );
    });
  }, [activeCategory, search]);

  const handleCategory = (category) => {
    setActiveCategory(category);
    setOpenIndex(0);
  };

  const clearFilters = () => {
    setSearch("");
    setActiveCategory("All Questions");
    setOpenIndex(0);
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#F8F7F2] text-[#294735]">
        {/* HERO */}
        <section className="relative overflow-hidden bg-[#263F30]">
          <div className="absolute -right-24 -top-32 h-80 w-80 rounded-full border border-white/10 sm:h-96 sm:w-96" />
          <div className="absolute -left-20 -bottom-40 h-72 w-72 rounded-full border border-white/10 sm:h-80 sm:w-80" />

          <div className="relative mx-auto max-w-[1250px] px-5 py-16 sm:px-8 sm:py-24">
            <motion.div
              initial={{ opacity: 0, y: 25 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mx-auto max-w-3xl text-center"
            >
              <div className="mb-5 flex items-center justify-center gap-3">
                <span className="h-px w-8 bg-[#D7B77C]" />
                <span className="text-[10px] font-semibold uppercase tracking-[0.25em] text-[#D7B77C] sm:text-xs">
                  Help & Information · सहायता एवं जानकारी
                </span>
                <span className="h-px w-8 bg-[#D7B77C]" />
              </div>

              <h1 className="font-serif text-4xl leading-tight text-white sm:text-6xl lg:text-7xl">
                Frequently Asked
                <span className="block italic text-[#D7B77C]">
                  Questions
                </span>
              </h1>

              <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-white/75 sm:text-base">
                आपके मन में हमारे Home Stay से जुड़े जो भी सवाल हैं,
                उनके जवाब यहाँ प्राप्त करें।
                <span className="mt-2 block text-white/60">
                  Find answers to common questions about bookings,
                  rooms, facilities and your stay with us.
                </span>
              </p>
            </motion.div>
          </div>
        </section>

        {/* FAQ CONTENT */}
        <section className="mx-auto max-w-[1100px] px-4 py-12 sm:px-8 sm:py-20">
          {/* INTRO */}
          <div className="mb-9 text-center">
            <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[#A17B43]">
              We Are Here To Help
            </span>

            <h2 className="mt-3 font-serif text-2xl text-[#294735] sm:text-3xl">
              आपके सवाल, हमारे जवाब
            </h2>

            <p className="mt-2 text-sm text-gray-500">
              Your questions, answered with care.
            </p>
          </div>

          {/* SEARCH */}
          <div className="relative mx-auto mb-8 max-w-2xl">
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
              placeholder="अपना सवाल खोजें / Search your question..."
              className="w-full rounded-full border border-[#E8E5DA] bg-white py-4 pl-14 pr-5 text-sm text-[#294735] outline-none transition placeholder:text-gray-400 focus:border-[#A17B43] focus:ring-2 focus:ring-[#A17B43]/10"
            />
          </div>

          {/* CATEGORY FILTERS */}
          <div className="mb-10 flex gap-2 overflow-x-auto pb-3 sm:justify-center">
            {categories.map((category) => (
              <button
                key={category.value}
                onClick={() => handleCategory(category.value)}
                className={`shrink-0 rounded-full px-5 py-3 text-xs font-semibold transition ${
                  activeCategory === category.value
                    ? "bg-[#294735] text-white shadow-md"
                    : "border border-[#E8E5DA] bg-white text-gray-500 hover:border-[#294735] hover:text-[#294735]"
                }`}
              >
                {category.hi}
                <span className="ml-1 opacity-75">({category.en})</span>
              </button>
            ))}
          </div>

          {/* FAQ LIST */}
          <div className="mx-auto max-w-3xl space-y-3">
            {filteredFAQs.length > 0 ? (
              filteredFAQs.map((item, index) => {
                const Icon = item.icon;
                const isOpen = openIndex === index;

                return (
                  <motion.div
                    layout
                    key={`${item.category}-${item.questionEn}`}
                    className={`overflow-hidden rounded-2xl border bg-white transition ${
                      isOpen
                        ? "border-[#B58A45]/50 shadow-md"
                        : "border-[#EAE7DE]"
                    }`}
                  >
                    <button
                      onClick={() =>
                        setOpenIndex(isOpen ? null : index)
                      }
                      aria-expanded={isOpen}
                      className="flex w-full items-center gap-3 px-4 py-5 text-left sm:gap-5 sm:px-6"
                    >
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#294735]/10 text-[#294735] sm:h-11 sm:w-11">
                        <Icon size={19} />
                      </div>

                      <div className="min-w-0 flex-1">
                        <span className="mb-1 block text-[9px] font-semibold uppercase tracking-[0.18em] text-[#A17B43]">
                          {item.category}
                        </span>

                        <h3 className="text-sm font-semibold leading-6 text-[#294735] sm:text-base">
                          {item.questionHi}
                        </h3>

                        <p className="mt-1 text-xs leading-5 text-gray-400 sm:text-sm">
                          {item.questionEn}
                        </p>
                      </div>

                      <div
                        className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full transition ${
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
                          <div className="pb-6 pl-[68px] pr-5 sm:pl-[88px] sm:pr-8">
                            <div className="mb-4 h-px bg-[#EEECE5]" />

                            <p className="text-sm leading-7 text-[#526258]">
                              {item.answerHi}
                            </p>

                            <p className="mt-3 border-l-2 border-[#D7B77C] pl-3 text-xs leading-6 text-gray-400 sm:text-sm">
                              {item.answerEn}
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </motion.div>
                );
              })
            ) : (
              <div className="rounded-2xl border border-[#EAE7DE] bg-white px-5 py-16 text-center">
                <HelpCircle
                  size={38}
                  className="mx-auto text-[#A17B43]"
                />

                <h3 className="mt-4 font-serif text-2xl">
                  कोई सवाल नहीं मिला
                </h3>

                <p className="mt-2 text-sm text-gray-500">
                  No questions found. Try another keyword or category.
                </p>

                <button
                  onClick={clearFilters}
                  className="mt-5 text-sm font-semibold text-[#294735] underline underline-offset-4"
                >
                  Filters हटाएँ / Clear Filters
                </button>
              </div>
            )}
          </div>
        </section>

        {/* STILL HAVE QUESTIONS */}
        <section className="mx-auto max-w-[1100px] px-4 pb-16 sm:px-8 sm:pb-24">
          <div className="relative overflow-hidden rounded-2xl bg-[#EAE8DF] p-7 text-center sm:rounded-[28px] sm:p-12">
            <div className="absolute -right-20 -top-24 h-64 w-64 rounded-full border border-[#294735]/10" />

            <div className="relative mx-auto max-w-xl">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#294735] text-[#D7B77C]">
                <MessageCircle size={22} />
              </div>

              <span className="mt-5 block text-[10px] font-semibold uppercase tracking-[0.25em] text-[#A17B43]">
                Need More Help?
              </span>

              <h2 className="mt-3 font-serif text-3xl text-[#294735] sm:text-4xl">
                क्या आपका कोई और सवाल है?
              </h2>

              <p className="mt-3 text-sm leading-7 text-gray-500">
                हम आपकी सहायता करने के लिए हमेशा तैयार हैं।
                <span className="mt-1 block">
                  Our team will be happy to assist you with your
                  booking enquiry and other information.
                </span>
              </p>

              <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#294735] px-7 py-3.5 text-xs font-semibold text-white transition hover:bg-[#1F3426]"
                >
                  संपर्क करें / Contact Us
                  <ArrowRight size={16} />
                </Link>

                <Link
                  to="/booking"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-[#D7B77C] px-7 py-3.5 text-xs font-semibold text-[#263F30] transition hover:bg-white"
                >
                  Book Your Stay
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
