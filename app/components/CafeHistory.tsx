"use client";
import Image from "next/image";
import { useState } from "react";

export default function CafeHistory() {
      const [open, setOpen] = useState(false);

  return (
    <section className="bg-[#0f0f0f] text-white md:py-20 py-0 pb-10 px-4 md:px-10 relative overflow-hidden">
      
      {/* Top Right Lines */}
      <div className="absolute top-6 right-6 hidden md:block">
        <div className="">
            <Image src="/Group_lines.svg" alt="line" width={80} height={80} className="w-full h-full object-contain"/>
        </div>
      </div>

      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-10 items-center">
        
        {/* LEFT SIDE */}
        <div className="relative">
          
          {/* Main Image */}
            <Image
            src="/ab1.jpg.png"
            className="w-full md:w-[80%] rounded-lg"
            alt="barista"
               width={600}
              height={400}
          />

          {/* Small Image */}
            <Image
            src="/ab2.jpg.png"
            className="md:absolute bottom-[-40px] left-[40%] w-32 md:mt-0 mt-10 rounded-lg border-4 border-[#0f0f0f]"
            alt="barista"
               width={600}
              height={400}
          />

          {/* Visitors */}
          <h2 className="md:absolute bottom-[-90px] left-0 text-5xl font-bold text-gray-700 md:mt-0 mt-10">
            Visitors <span className="text-[#BD9675]">95k</span>
          </h2>
        </div>

        {/* RIGHT SIDE */}
        <div>
          <h2 className="text-3xl md:text-5xl font-semibold mb-6 leading-tight">
            Explore The History <br /> Of the Cafe
          </h2>

          <p className="text-gray-400 mb-6 text-sm leading-relaxed max-w-md">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Nullam mi
            sem, tristique vel blandit sed, varius id tellus. Pellentesque
            pretium bibendum velit, at interdum libero cursus sit amet.
          </p>

          {/* Features */}
          <ul className="space-y-3 text-sm text-gray-300 md:mb-10 mb-20">
            <li className="flex items-center gap-3">
              <Image
                src="/icon.png"
                alt="Beverage"
                width={30}
                height={30}
              />
              <span>Beverage Varieties</span>
            </li>
            <li className="flex items-center gap-3">
              <Image
                src="/icon2.png"
                alt="Coffee"
                width={30}
                height={30}
              />
              <span>Coffee Types</span>
            </li>
            <li className="flex items-center gap-3">
              <Image
                src="/icon3.png"
                alt="Bakery"
                width={30}
                height={30}
              />
              <span>French Bakery</span>
            </li>
          </ul>

          {/* Video Section */}
          <div className="relative">
              <Image
              src="/ab3.jpg.png"
              className="rounded-lg w-full"
              alt="coffee"
              width={600}
              height={400}
            />

            {/* Play Button */}
            <button className="absolute md:-left-10 md:top-50 -top-10 flex items-center justify-center"  onClick={() => setOpen(true)}
 >
              <div className="cursor-pointer ">
              <Image 
                src="/link.png"
                alt="play"
                width={80}
                height={80}
              />
              </div>
            </button>
          </div>
        </div>
      </div>

       <button className=" bg-[#c8a97e] px-6 py-2 rounded-full text-sm text-center block mx-auto mt-20 z-50">
        Read More →
      </button>

        {open && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          
          {/* Close Button */}
          <button
            onClick={() => setOpen(false)}
            className="absolute top-6 right-6 text-white text-2xl"
          >
            ✕
          </button>

          {/* VIDEO */}
          <div className="w-[90%] md:w-[800px] aspect-video">
            <iframe
              className="w-full h-full rounded-lg"
              src="https://www.youtube.com/embed/6oTurM7gESE?autoplay=1"
              title="Hotel Video"
              allow="autoplay; encrypted-media"
              allowFullScreen
            ></iframe>
          </div>
        </div>
      )}
    </section>
  );
}