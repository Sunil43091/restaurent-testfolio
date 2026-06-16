"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Autoplay } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";

import Image from "next/image";

const slides = [
  {
    img: "/header_banner.png",
  },
    {
    img: "/header_banner.png",
  },
    {
    img: "/header_banner.png",
  },
    {
    img: "/header_banner.png",
  },
    {
    img: "/header_banner.png",
  },
    {
    img: "/header_banner.png",
  },
];

export default function HeroSlider() {
  return (
    <div className="relative w-full md:h-[100vh] h-[70vh]"  id="hero-slider">
      <Swiper
        modules={[Navigation, Autoplay]}
        navigation
        autoplay={{ delay: 4000 }}
        loop={true}
        className="h-full"
        
      >
        {slides.map((slide, i) => (
          <SwiperSlide key={i}>
            
            {/* Background Image */}
            <div className="relative w-full md:h-[100vh] h-[70vh]">
              <Image
                src={slide.img}
                alt="slide"
                fill
                className="object-cover"
                priority
              />

              {/* Dark Overlay */}
              <div className="absolute inset-0 w-full bg-black/50">
              <Image src="/image_banner.png" alt="shape" fill className="object-contain opacity-20"/>
              </div>

              {/* Content */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-center text-white px-4">
                <div className="">
                <Image src="/hero_logo.svg" alt="shape" width={600} height={50} className="object-contain mb-4 mx-auto"/>
                </div>
                <p className="mt-4 max-w-xl text-sm md:text-base text-gray-200">
                  Praesent erat orci consequat eu pellentesque at dignissim sed justo.
                </p>

                <div className="flex gap-4 mt-6">
                  <button className="bg-[#c8a97e] px-6 py-2 rounded-full text-sm">
                    Discover More
                  </button>

                  <button className="border border-white px-6 py-2 rounded-full text-sm">
                    Food Menu
                  </button>
                </div>

              </div>
            </div>

          </SwiperSlide>
        ))}
      </Swiper>

    </div>
  );
}