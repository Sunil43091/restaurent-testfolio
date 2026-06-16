"use client";

import { useState } from "react";
import { Menu } from "lucide-react";
import Image from "next/image";
export default function Header() {
  const [open, setOpen] = useState(false);

  return (
    <header className="absolute top-0 left-0 w-full z-50 text-white">
      {/* TOP BAR */}
      <div className="flex justify-between items-center md:px-20 px-3 py-2 text-xs border-b border-white/10 bg-black/40 backdrop-blur-md md:flex hidden">
        <p className="opacity-80">Welcome to our restfolio restaurant</p>
        <div className="flex items-center gap-4">
          <span className="opacity-70 cursor-pointer">Fb</span>
          <span className="opacity-70 cursor-pointer">Ig</span>
          <span className="opacity-70 cursor-pointer">Be</span>

          <button className="ml-4 bg-white text-black px-4 py-1 rounded-full text-xs font-medium">
            Book A Table →
          </button>
        </div>
      </div>

      {/* NAVBAR */}
      <div className="flex justify-between items-center md:px-20 px-3 py-4 bg-black/40 backdrop-blur-md">
        {/* LEFT MENU */}
        <nav className="hidden md:flex gap-6 text-sm">
          <a href="#" className="hover:text-[#c8a97e]">
            Homes
          </a>
          <a href="#" className="hover:text-[#c8a97e]">
            Pages
          </a>
          <a href="#" className="hover:text-[#c8a97e]">
            Documentation
          </a>
        </nav>

        {/* LOGO */}
        <div className="text-center font-bold text-lg tracking-widest w-48">
          <Image
            src="/logo.svg"
            alt="logo"
            width={120}
            height={50}
            className="object-contain "
          />
        </div>

        {/* RIGHT MENU */}
        <div className="mg:w-40 text-right">
          <span className="hidden md:block text-sm cursor-pointer">Menu</span>

          {/* MOBILE MENU ICON */}
          <Menu
            className="md:hidden cursor-pointer"
            onClick={() => setOpen(!open)}
          />
        </div>
      </div>

      {/* MOBILE DROPDOWN */}
      {open && (
        <div className="md:hidden bg-black/90 backdrop-blur-md px-6 py-4 space-y-4 h-[90vh]">
          <ul>
            <li className="flex items-center gap-3 border-b border-white/20 pb-5 pt-5">
              <a href="#" className="d-block">Homes</a>
            </li>
            <li className="flex items-center gap-3 border-b border-white/20 pb-5 pt-5"> 
              <a href="#"  className="d-block">Pages</a>
            </li>
             <li className="flex items-center gap-3 border-b border-white/20 pb-5 pt-5">
              <a href="#" className="d-block">Homes</a>
            </li>
            <li className="flex items-center gap-3 border-b border-white/20 pb-5 pt-5"> 
              <a href="#"  className="d-block">Pages</a>
            </li>
             <li className="flex items-center gap-3 border-b border-white/20 pb-5 pt-5">
              <a href="#" className="d-block">Homes</a>
            </li>
            <li className="flex items-center gap-3 border-b border-white/20 pb-5 pt-5"> 
              <a href="#"  className="d-block">Pages</a>
            </li>
            <li className="flex items-center gap-3 pb-5 pt-5">
              <a href="#" className="d-block">Documentation</a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
