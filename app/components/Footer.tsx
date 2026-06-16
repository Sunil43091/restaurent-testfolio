"use client";
import Image from "next/image";
import { FaFacebookF } from "react-icons/fa";
import { FaLinkedin } from "react-icons/fa";
import { FaInstagram } from "react-icons/fa";
import { FaGithub } from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#07161a] text-gray-300 py-16 px-6 md:px-10">
      <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-10">

        {/* LOGO + TEXT */}
        <div>
          <Image
            src="/logo.svg"
            alt="logo"
            width={140}
            height={40}
            className="mb-4"
          />

          <p className="text-sm text-gray-400 leading-relaxed mb-6">
            Lorem ipsum dolor sit amet consectetur. Tristique cursus morbi nibh
            nec et vulputate. Turpis tortor nisi imperdiet quis accumsan.
          </p>

          {/* SOCIAL ICONS */}
          <div className="flex gap-3">
            <div className="bg-white text-black p-2 rounded-full cursor-pointer hover:bg-orange-400">
              <FaFacebookF />
            </div>
            <div className="bg-white text-black p-2 rounded-full cursor-pointer hover:bg-orange-400">
             <FaLinkedin />
            </div>
            <div className="bg-white text-black p-2 rounded-full cursor-pointer hover:bg-orange-400">
              <FaInstagram />
            </div>
            <div className="bg-white text-black p-2 rounded-full cursor-pointer hover:bg-orange-400"> 
              <FaGithub />
            </div>
          </div>
        </div>

        {/* OPENING HOURS */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Opening Restaurant
          </h3>

          <p className="text-sm mb-2">
            Sat - Wed: 09:00am - 10:00pm
          </p>
          <p className="text-sm mb-2">
            Thu - Fri: 09:00am - 10:00pm
          </p>
          <p className="text-sm text-gray-500">
            Friday Closed
          </p>
        </div>

        {/* USER LINKS */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            User Link
          </h3>

          <ul className="space-y-2 text-sm">
            <li className="hover:text-orange-400 cursor-pointer">About Us</li>
            <li className="hover:text-orange-400 cursor-pointer">Contact Us</li>
            <li className="hover:text-orange-400 cursor-pointer">Order Delivery</li>
            <li className="hover:text-orange-400 cursor-pointer">Payment & Tax</li>
            <li className="hover:text-orange-400 cursor-pointer">Terms of Services</li>
          </ul>
        </div>

        {/* CONTACT + SUBSCRIBE */}
        <div>
          <h3 className="text-white font-semibold mb-4">
            Contact Us
          </h3>

          <p className="text-sm text-gray-400 mb-6">
            543 Country Club Ave, <br />
            NC 27587, London, UK <br />
            +1 123 456 7890
          </p>

          {/* SUBSCRIBE */}
          <div className="flex bg-white rounded overflow-hidden">
            <input
              type="email"
              placeholder="Email"
              className="flex-1 px-3 py-2 text-black outline-none text-sm"
            />
            <button className="bg-orange-400 text-black px-4 text-sm font-medium hover:bg-orange-500">
              Subscribe
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
}