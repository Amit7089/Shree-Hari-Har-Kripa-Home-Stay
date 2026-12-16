
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  Home,
  ArrowLeft,
  Search,
  Compass,
} from "lucide-react";

import Navbar from "../components/common/Navbar";
import Footer from "../components/common/Footer";

export default function NotFound() {
  return (
    <>
      <Navbar />

      <main className="min-h-[75vh] bg-[#F8F7F2] flex items-center justify-center px-5 py-16">
        <motion.div
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-2xl w-full text-center"
        >
          <div className="relative inline-flex items-center justify-center">
            <div className="w-44 h-44 sm:w-60 sm:h-60 rounded-full border border-[#D7B77C]/50 flex items-center justify-center">
              <div className="w-36 h-36 sm:w-48 sm:h-48 rounded-full bg-[#294735] flex items-center justify-center">
                <span className="font-serif text-6xl sm:text-8xl text-[#D7B77C]">
                  404
                </span>
              </div>
            </div>

            <div className="absolute -right-2 top-5 bg-[#D7B77C] text-[#294735] w-11 h-11 rounded-full flex items-center justify-center">
              <Compass size={22} />
            </div>
          </div>

          <span className="block mt-9 text-[#A17B43] text-xs uppercase tracking-[0.3em] font-semibold">
            Page Not Found
          </span>

          <h1 className="font-serif text-3xl sm:text-5xl text-[#294735] mt-4">
            Looks like you've
            <span className="block italic text-[#A17B43]">
              lost your way.
            </span>
          </h1>

          <p className="text-gray-500 text-sm sm:text-base leading-7 mt-5 max-w-md mx-auto">
            The page you are looking for may have been moved,
            removed or is temporarily unavailable.
          </p>

          <div className="flex flex-col sm:flex-row justify-center gap-3 mt-9">
            <Link
              to="/"
              className="inline-flex items-center justify-center gap-2 bg-[#294735] text-white px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-[#1D3927] transition"
            >
              <Home size={17} />
              Back to Home
            </Link>

            <button
              onClick={() => window.history.back()}
              className="inline-flex items-center justify-center gap-2 border border-[#294735]/20 text-[#294735] px-7 py-3.5 rounded-full text-sm font-semibold hover:bg-[#294735]/5 transition"
            >
              <ArrowLeft size={17} />
              Go Back
            </button>
          </div>

          <div className="mt-10 pt-7 border-t border-[#E6E2D8]">
            <p className="text-gray-400 text-xs mb-4">
              Or explore our website
            </p>

            <div className="flex flex-wrap justify-center gap-x-6 gap-y-3">
              <Link to="/rooms" className="text-xs font-medium text-[#A17B43] hover:text-[#294735]">
                Our Rooms
              </Link>

              <Link to="/gallery" className="text-xs font-medium text-[#A17B43] hover:text-[#294735]">
                Gallery
              </Link>

              <Link to="/contact" className="text-xs font-medium text-[#A17B43] hover:text-[#294735]">
                Contact Us
              </Link>
            </div>
          </div>
        </motion.div>
      </main>

      <Footer />
    </>
  );
}
