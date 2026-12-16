
import { Link } from "react-router-dom";
import {
  MapPin,
  Phone,
  ArrowRight,
  MessageCircle,
  ChevronRight,
} from "lucide-react";

const phoneNumber = "9893520532";

const quickLinks = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about" },
  { name: "Rooms", path: "/rooms" },
  { name: "Services", path: "/services" },
  { name: "Gallery", path: "/gallery" },
  { name: "Reviews", path: "/reviews" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact Us", path: "/contact" },
];

const legalLinks = [
  { name: "Privacy Policy", path: "/privacy-policy" },
  { name: "Terms & Conditions", path: "/terms-conditions" },
];

export default function Footer() {
  return (
    <footer className="bg-[#20392B] text-white">

      {/* MAIN FOOTER */}
      <div className="max-w-[1400px] mx-auto px-5 sm:px-8 pt-14 sm:pt-20 pb-12">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.4fr_0.8fr_0.8fr_1fr] gap-10 lg:gap-12">

          {/* BRAND */}
          <div>
            <Link to="/" className="inline-flex flex-col">
              <span className="font-serif text-2xl sm:text-3xl font-bold text-white">
                Shree Hari Har Kripa
              </span>

              <span className="text-[10px] tracking-[4px] text-[#D7B77C] mt-2">
                HOME STAY · BAMITHA
              </span>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-white/60">
              A welcoming place to stay in Bamitha, Madhya Pradesh,
              near the beautiful Khajuraho area. We look forward
              to welcoming you.
            </p>

            {/* WHATSAPP */}
            <div className="flex items-center gap-3 mt-7">
              <a
                href={`https://wa.me/91${phoneNumber}`}
                target="_blank"
                rel="noreferrer"
                aria-label="Contact us on WhatsApp"
                className="w-10 h-10 rounded-full border border-white/15 flex items-center justify-center text-[#D7B77C] hover:bg-[#D7B77C] hover:text-[#20392B] transition"
              >
                <MessageCircle size={18} />
              </a>

              <span className="text-xs text-white/50">
                Connect with us on WhatsApp
              </span>
            </div>
          </div>

          {/* QUICK LINKS */}
          <div>
            <h3 className="font-serif text-xl text-white mb-6">
              Explore
            </h3>

            <div className="flex flex-col gap-3.5">
              {quickLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group flex items-center gap-2 text-sm text-white/60 hover:text-[#D7B77C] transition"
                >
                  <ChevronRight
                    size={14}
                    className="text-[#D7B77C] group-hover:translate-x-1 transition-transform"
                  />
                  {link.name}
                </Link>
              ))}
            </div>
          </div>

          {/* INFORMATION */}
          <div>
            <h3 className="font-serif text-xl text-white mb-6">
              Information
            </h3>

            <div className="flex flex-col gap-3.5">
              {legalLinks.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className="group flex items-center gap-2 text-sm text-white/60 hover:text-[#D7B77C] transition"
                >
                  <ChevronRight
                    size={14}
                    className="text-[#D7B77C] group-hover:translate-x-1 transition-transform"
                  />
                  {link.name}
                </Link>
              ))}
            </div>

            <p className="text-white/40 text-xs leading-6 mt-6">
              Please review our policies before submitting
              a booking enquiry.
            </p>
          </div>

          {/* CONTACT */}
          <div>
            <h3 className="font-serif text-xl text-white mb-6">
              Get In Touch
            </h3>

            <div className="space-y-5">

              <div className="flex items-start gap-3">
                <MapPin
                  size={19}
                  className="shrink-0 text-[#D7B77C] mt-1"
                />

                <p className="text-sm text-white/60 leading-6">
                  Shree Hari Har Kripa Home Stay,
                  <br />
                  Bamitha, Madhya Pradesh,
                  <br />
                  India.
                </p>
              </div>

              <a
                href={`tel:+91${phoneNumber}`}
                className="flex items-center gap-3 text-sm text-white/60 hover:text-white transition"
              >
                <Phone size={18} className="text-[#D7B77C]" />
                +91 {phoneNumber}
              </a>

            </div>

            <Link
              to="/booking"
              className="mt-7 inline-flex items-center justify-center gap-3 rounded-full bg-[#D7B77C] px-6 py-3.5 text-xs font-bold text-[#20392B] hover:bg-white transition group"
            >
              Book Your Stay

              <ArrowRight
                size={16}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>
        </div>
      </div>

      {/* FOOTER BOTTOM */}
      <div className="border-t border-white/10">
        <div className="max-w-[1400px] mx-auto px-5 sm:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-3">

          <p className="text-center sm:text-left text-[11px] sm:text-xs text-white/45">
            © {new Date().getFullYear()} Shree Hari Har Kripa Home Stay.
            All rights reserved.
          </p>

          <p className="text-[11px] text-white/45">
            Made with care for your comfortable stay.
          </p>
        </div>
      </div>
    </footer>
  );
}
