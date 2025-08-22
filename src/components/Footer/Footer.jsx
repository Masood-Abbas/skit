"use client";

import { FaLinkedinIn, FaFacebookF, FaInstagram } from "react-icons/fa";
import { MdEmail, MdLocationOn } from "react-icons/md";
import fadein from "../Varient";
import { motion } from "framer-motion";
import Link from "next/link";
import ExploreAndArrowbtn from "../buttons/ExploreAndArrowbtn";

const Footer = ({bgColor,textColor,bgbtn,btntxt,}) => {
  return (
    <footer className={`${bgColor??"bg-white"}  py-12 ${textColor??"text-black"} pt-20`}>
      <motion.div
        variants={fadein("down", 0.2)}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.1 }}
        className={`w-[95%] mx-auto 2xl:max-w-[1500px]`}
      >
        <div className={`w-[95%] mx-auto grid grid-cols-1 md:grid-cols-4 gap-10 `}>
          <div className="space-y-4 col-span-1">
            <h2 className="text-2xl font-semibold leading-snug">
              Do you like
              <br />
              what you see?
            </h2>
            <ExploreAndArrowbtn
              val={1}
              bg="bg-blue-400"
              hoverbg="bg-blue-400"
              textcolor="text-white"
              hovertxtcolor="text-white"
            />
            <div className="pt-4 flex item-center gap-2">
              <p className="text-sm mb-2">Follow us:</p>
              <div className="flex gap-2">
                <Link
                  href="#"
                  className="p-2 bg-blue-500 text-white rounded-full hover:scale-110 transition"
                >
                  <FaLinkedinIn />
                </Link>
                <Link
                  href="#"
                  className="p-2 bg-blue-500 text-white rounded-full hover:scale-110 transition"
                >
                  <FaFacebookF />
                </Link>
                <Link
                  href="#"
                  className="p-2 bg-blue-500 text-white rounded-full hover:scale-110 transition"
                >
                  <FaInstagram />
                </Link>
              </div>
            </div>
          </div>

          {/* Learn */}
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-gray-500">Learn</h4>
            <ul className="space-y-1">
              <li>
                <Link href="#">Why us</Link>
              </li>
              <li>
                <Link href="/testimonials">Testimonials</Link>
              </li>
              <li>
                <Link href="/faqs">FAQs</Link>
              </li>
              <li>
                <Link href="#">Blogs</Link>
              </li>
            </ul>
          </div>

          {/* Explore */}
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-gray-500">Explore</h4>
            <ul className="space-y-1">
              <li>
                <Link href="#" className="text-blue-500">
                  Home
                </Link>
              </li>
              <li>
                <Link href="#">Work</Link>
              </li>
              <li>
                <Link href="#">Services</Link>
              </li>
              <li>
                <Link href="#">Careers</Link>
              </li>
              <li>
                <Link href="#">Contact</Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-2 text-sm">
            <h4 className="font-semibold text-gray-500">
              Get in touch on Whatsapp
            </h4>

            <div className="flex items-center gap-2">
              <img
                src="https://flagcdn.com/us.svg"
                alt="US Flag"
                className="w-5 h-3.5 object-cover"
              />
              <span>+1 (571) 394-1786</span>
            </div>

            <div className="flex items-center gap-2">
              <img
                src="https://flagcdn.com/pk.svg"
                alt="Pakistan Flag"
                className="w-5 h-3.5 object-cover"
              />
              <span>+92 304 4849 697</span>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <MdEmail className="text-lg" />
              <span>info@skyitservices.com</span>
            </div>

            <div className="flex items-start gap-2 pt-1">
              <MdLocationOn className="text-lg mt-1" />
              <span>
                <strong>USA</strong>
                <br />
                16597 Badger Ct,
                <br />
                Dumfries, VA, 22026, USA
              </span>
            </div>

            <div className="flex items-start gap-2 pt-1">
              <MdLocationOn className="text-lg mt-1" />
              <span>
                <strong>Pakistan</strong>
                <br />
                1110 Al-Hafeez Heights,
                <br />
                Gulberg III, Lahore.
              </span>
            </div>
          </div>
        </div>

        {/* Middle Text */}
        <h2 className={`text-[40px] md:text-[100px] 2xl:text-[150px] ${textColor??"text-black"} font-bold text-center mt-16`}>
          Crafting since 2021
        </h2>

        {/* Footer Bottom */}
        <div className={`mt-10 pt-6 border-t border-gray-200 flex flex-col md:flex-row justify-between items-center text-sm ${textColor??"text-gray-600"}`}>
          <div className="flex items-center gap-2">
            <span className={`text-blue-600 font-bold`}>SKY IT</span>
            <span>© Sky IT Services Ltd 2024</span>
          </div>
          <div className="flex flex-col md:flex-row items-center gap-4 mt-2 md:mt-0">
            <span className="text-center">All Rights Reserved</span>
            <Link href="#" className="hover:underline text-center">
              Privacy & Policy (you really care?)
            </Link>
          </div>
        </div>
      </motion.div>
    </footer>
  );
};
export default Footer;
