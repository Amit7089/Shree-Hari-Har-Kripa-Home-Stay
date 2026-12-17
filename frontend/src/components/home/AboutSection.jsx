
import { motion } from "framer-motion";
import { ArrowUpRight, MapPin, CheckCircle2 } from "lucide-react";
import { Link } from "react-router-dom";

// Correct Image Imports
import exterior from "../../assets/images/homestay-exterior-optimized.webp";
import bedroom from "../../assets/images/room-bedroom-optimized.webp";
import corridor from "../../assets/images/corridor-optimized.webp";

export default function AboutSection() {
  return (
    <section className="bg-[#FAF9F6] py-20 md:py-28 overflow-hidden">
      <div className="max-w-[1440px] mx-auto px-5 md:px-10 lg:px-16">
        <div className="grid lg:grid-cols-2 gap-14 lg:gap-20 items-center">

          {/* LEFT IMAGE COMPOSITION */}
          <motion.div
            initial={{ opacity: 0, x: -35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="grid grid-cols-[1.15fr_0.85fr] gap-4 items-end">

              {/* Main Image */}
              <div className="relative">
                <img
                  src={exterior}
                  alt="Shree Hari Har Kripa Home Stay exterior"
                  className="w-full h-[390px] md:h-[510px] object-cover rounded-t-[150px] rounded-b-lg"
                />

                <div className="absolute bottom-5 left-5 bg-white px-4 py-3 shadow-lg">
                  <p className="text-[10px] uppercase tracking-[2px] text-[#A98149]">
                    Our Property
                  </p>
                  <p className="font-serif text-lg text-[#294735] mt-1">
                    Bamitha, India
                  </p>
                </div>
              </div>

              {/* Secondary Images */}
              <div className="flex flex-col gap-4 pb-5">
                <img
                  src={bedroom}
                  alt="Home stay bedroom"
                  className="w-full h-[175px] md:h-[235px] object-cover rounded-lg"
                />

                <img
                  src={corridor}
                  alt="Home stay interior corridor"
                  className="w-full h-[175px] md:h-[235px] object-cover rounded-lg"
                />
              </div>
            </div>

            {/* Decorative Element */}
            <div className="absolute -top-5 -left-5 w-24 h-24 border-l border-t border-[#B58A45]/60 -z-0" />
          </motion.div>

          {/* RIGHT CONTENT */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="flex items-center gap-3 mb-7">
              <span className="w-10 h-[1px] bg-[#B58A45]" />
              <span className="text-xs uppercase tracking-[3px] font-semibold text-[#A98149]">
                About Our Home Stay
              </span>
            </div>

            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[58px] leading-[1.15] text-[#294735]">
              More Than Just
              <br />
              <span className="italic text-[#B58A45]">
                A Place to Stay.
              </span>
            </h2>

            <p className="mt-7 text-gray-600 text-base leading-8">
              Welcome to Shree Hari Har Kripa Home Stay,
              located in Bamitha, Madhya Pradesh.
              We welcome guests looking for a comfortable
              place to stay.
            </p>

            <p className="mt-4 text-gray-600 text-base leading-8">
              Our property offers AC and Non-AC room
              options, allowing guests to choose
              accommodation according to their needs.
            </p>

            {/* FEATURES */}
            <div className="mt-9 space-y-5">
              <div className="flex items-center gap-4">
                <CheckCircle2
                  size={21}
                  className="text-[#B58A45] shrink-0"
                />
                <span className="text-[#35483A] text-sm font-medium">
                  AC and Non-AC Accommodation
                </span>
              </div>

              <div className="flex items-center gap-4">
                <CheckCircle2
                  size={21}
                  className="text-[#B58A45] shrink-0"
                />
                <span className="text-[#35483A] text-sm font-medium">
                  Located in Bamitha, Madhya Pradesh
                </span>
              </div>

              <div className="flex items-center gap-4">
                <CheckCircle2
                  size={21}
                  className="text-[#B58A45] shrink-0"
                />
                <span className="text-[#35483A] text-sm font-medium">
                  Direct Booking Enquiry
                </span>
              </div>
            </div>

            {/* CTA */}
            <div className="mt-11 flex flex-wrap items-center gap-7">
              <Link
                to="/about"
                className="group flex items-center gap-4 bg-[#294735] text-white px-7 py-4 hover:bg-[#1D3527] transition duration-300"
              >
                Discover More
                <ArrowUpRight
                  size={18}
                  className="group-hover:translate-x-1 group-hover:-translate-y-1 transition"
                />
              </Link>

              <div className="flex items-center gap-2 text-sm text-gray-500">
                <MapPin size={17} className="text-[#B58A45]" />
                Bamitha, India
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
