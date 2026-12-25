
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Phone,
  ChevronRight,
  MapPinned,
} from "lucide-react";

import logo from "../../assets/images/shree-harihar-logo.png";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "हमारे बारे में", path: "/about" },
  { name: "Rooms", path: "/rooms" },
  { name: "सुविधाएँ", path: "/services" },
  { name: "दर्शनीय स्थल", path: "/nearby-places" },
  { name: "Gallery", path: "/gallery" },
  { name: "Guest Reviews", path: "/reviews" },
  { name: "FAQ", path: "/faq" },
  { name: "संपर्क करें", path: "/contact" },
];

const phoneNumber = "9893520532";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => setMenuOpen(false);

  const linkClass = ({ isActive }) =>
    `relative whitespace-nowrap text-[12px] xl:text-[13px] font-medium tracking-wide transition-colors duration-300 ${
      isActive
        ? "text-[#A17B43]"
        : "text-[#526052] hover:text-[#A17B43]"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-[#EAE5D9] bg-[#FFFDF8]/95 shadow-[0_3px_15px_rgba(35,55,40,0.04)] backdrop-blur-xl">
      <div className="mx-auto max-w-[1400px] px-3 sm:px-6 lg:px-8">

        {/* MAIN NAVBAR */}
        <div className="flex h-[88px] items-center justify-between gap-3 lg:h-[104px]">

          {/* BRAND LOGO */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex shrink-0 items-center"
            aria-label="Shree Harihar Kripa Home Stay - Home"
          >
            <img
              src={logo}
              alt="Shree Harihar Kripa Home Stay"
              className="h-[100px] w-[185px] rounded-full object-contain transition-transform duration-300 hover:scale-105 sm:h-[84px] sm:w-[84px] lg:h-[96px] lg:w-[96px]"
            />
          </Link>

          {/* DESKTOP NAVIGATION */}
          <nav className="hidden items-center gap-4 lg:flex xl:gap-5">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                className={linkClass}
              >
                {({ isActive }) => (
                  <span className="relative py-2">
                    {link.name}

                    <span
                      className={`absolute -bottom-1 left-0 h-[2px] rounded-full bg-[#B58A45] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden shrink-0 items-center gap-4 xl:gap-5 lg:flex">
            <a
              href={`tel:+91${phoneNumber}`}
              className="flex items-center gap-2 text-[#294D36] transition hover:text-[#A17B43]"
            >
              <Phone size={16} />
              <span className="text-xs font-semibold">
                Call Us
              </span>
            </a>

            <Link
              to="/booking"
              className="group flex items-center gap-2 rounded-full bg-[#294D36] px-4 py-3 text-xs font-semibold text-white shadow-sm transition-all duration-300 hover:bg-[#1D3927] xl:px-5"
            >
              Book Now

              <ChevronRight
                size={15}
                className="transition-transform group-hover:translate-x-1"
              />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#294D36]/5 text-[#294D36] transition hover:bg-[#294D36]/10 lg:hidden"
            aria-label={menuOpen ? "मेन्यू बंद करें" : "मेन्यू खोलें"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <div
          className={`overflow-hidden transition-all duration-300 ease-in-out lg:hidden ${
            menuOpen
              ? "max-h-[750px] border-t border-[#EAE5D9] pb-5 opacity-100"
              : "max-h-0 border-transparent pb-0 opacity-0"
          }`}
        >
          <nav className="flex flex-col pt-3">
            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-between rounded-lg px-3 py-3 text-sm font-medium transition ${
                    isActive
                      ? "bg-[#294D36]/10 text-[#294D36]"
                      : "text-[#526052] hover:bg-[#294D36]/5"
                  }`
                }
              >
                <span className="flex items-center gap-2">
                  {link.path === "/nearby-places" && (
                    <MapPinned size={16} />
                  )}

                  {link.name}
                </span>

                <ChevronRight size={16} />
              </NavLink>
            ))}

            {/* MOBILE ACTIONS */}
            <div className="mt-4 grid grid-cols-2 gap-3">
              <a
                href={`tel:+91${phoneNumber}`}
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-full border border-[#294D36] py-3 text-xs font-semibold text-[#294D36] transition hover:bg-[#294D36]/5"
              >
                <Phone size={15} />
                Call Us
              </a>

              <Link
                to="/booking"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 rounded-full bg-[#294D36] py-3 text-xs font-semibold text-white transition hover:bg-[#1D3927]"
              >
                Book Now
                <ChevronRight size={15} />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}