
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  Menu,
  X,
  Phone,
  ChevronRight,
} from "lucide-react";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Rooms", path: "/rooms" },
  { name: "Reviews", path: "/reviews" },
  { name: "Services", path: "/services" },
  { name: "Gallery", path: "/gallery" },
  { name: "FAQ", path: "/faq" },
  { name: "Contact", path: "/contact" },
];

const phoneNumber = "9893520532";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  const linkClass = ({ isActive }) =>
    `relative text-[13px] font-medium tracking-wide transition-colors duration-300 ${
      isActive
        ? "text-[#A17B43]"
        : "text-[#526052] hover:text-[#A17B43]"
    }`;

  const closeMenu = () => setMenuOpen(false);

  return (
    <header className="sticky top-0 z-50 bg-[#FFFDF8]/95 backdrop-blur-xl border-b border-[#EAE5D9] shadow-[0_3px_15px_rgba(35,55,40,0.04)]">
      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8">

        {/* MAIN NAVBAR */}
        <div className="h-[72px] lg:h-[84px] flex items-center justify-between">

          {/* BRAND */}
          <Link
            to="/"
            onClick={closeMenu}
            className="flex flex-col shrink-0"
          >
            <span className="text-[17px] sm:text-xl lg:text-2xl font-serif font-bold text-[#294D36] leading-tight">
              Shree Hari Har Kripa
            </span>

            <span className="text-[9px] sm:text-[10px] tracking-[3px] text-[#9A927F] mt-1">
              HOME STAY · BAMITHA
            </span>
          </Link>

          {/* DESKTOP LINKS */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-7">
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
                      className={`absolute left-0 -bottom-1 h-[2px] bg-[#B58A45] transition-all duration-300 ${
                        isActive ? "w-full" : "w-0"
                      }`}
                    />
                  </span>
                )}
              </NavLink>
            ))}
          </nav>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center gap-5">

            <a
              href={`tel:+91${phoneNumber}`}
              className="flex items-center gap-2 text-[#294D36] hover:text-[#A17B43] transition"
            >
              <Phone size={16} />

              <span className="text-xs font-semibold">
                Call Us
              </span>
            </a>

            <Link
              to="/booking"
              className="group flex items-center gap-2 bg-[#294D36] text-white px-5 xl:px-6 py-3 rounded-full text-xs font-semibold hover:bg-[#1D3927] transition-all duration-300 shadow-sm"
            >
              Book Your Stay

              <ChevronRight
                size={15}
                className="group-hover:translate-x-1 transition-transform"
              />
            </Link>
          </div>

          {/* MOBILE MENU BUTTON */}
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden w-10 h-10 flex items-center justify-center rounded-full bg-[#294D36]/5 text-[#294D36] hover:bg-[#294D36]/10 transition"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
          >
            {menuOpen ? <X size={23} /> : <Menu size={23} />}
          </button>
        </div>

        {/* MOBILE NAVIGATION */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ease-in-out ${
            menuOpen
              ? "max-h-[600px] opacity-100 pb-5"
              : "max-h-0 opacity-0 pb-0"
          }`}
        >
          <nav className="border-t border-[#EAE5D9] pt-4 flex flex-col">

            {navLinks.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === "/"}
                onClick={closeMenu}
                className={({ isActive }) =>
                  `flex items-center justify-between px-3 py-3 rounded-lg text-sm font-medium transition ${
                    isActive
                      ? "bg-[#294D36]/10 text-[#294D36]"
                      : "text-[#526052] hover:bg-[#294D36]/5"
                  }`
                }
              >
                {link.name}

                <ChevronRight size={16} />
              </NavLink>
            ))}

            {/* MOBILE ACTIONS */}
            <div className="grid grid-cols-2 gap-3 mt-4">

              <a
                href={`tel:+91${phoneNumber}`}
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 border border-[#294D36] text-[#294D36] py-3 rounded-full text-xs font-semibold"
              >
                <Phone size={15} />
                Call Us
              </a>

              <Link
                to="/booking"
                onClick={closeMenu}
                className="flex items-center justify-center gap-2 bg-[#294D36] text-white py-3 rounded-full text-xs font-semibold"
              >
                Book Your Stay
                <ChevronRight size={15} />
              </Link>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
