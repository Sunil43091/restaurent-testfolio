"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import Image from "next/image";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

const data = [
  {
    title: "Fresh coffee steams on Chocolate flavor",
    img: "/image1.png",
  },
  {
    title: "Fresh beans top view cup Coffee",
    img: "/image2.png",
  },
  {
    title: "Vertical of hot coffee with waffles",
    img: "/image3.png",
  },
  {
    title: "Fresh Brewed White Coffee",
    img: "/image1.png",
  },
   {
    title: "Fresh coffee steams on Chocolate flavor",
    img: "/image1.png",
  },
  {
    title: "Fresh beans top view cup Coffee",
    img: "/image2.png",
  },
  {
    title: "Vertical of hot coffee with waffles",
    img: "/image3.png",
  },
  {
    title: "Fresh Brewed White Coffee",
    img: "/image1.png",
  },
];

export default function CoffeeSlider() {
  return (
    <div className="bg-[#0f0f0f] text-white py-16 px-4" >
      {/* Heading */}
      <div className="text-center mb-12">
        <h2 className="text-2xl md:text-4xl font-semibold leading-snug">
          Coffee So Very Good Even your alarm <br />
          Clock will Smile. View Services
        </h2>
      </div>

      {/* Slider */}
      <Swiper id="coffee-slider"
        modules={[Navigation, Pagination]}
        navigation
        pagination={{ clickable: true }}
        spaceBetween={20}
        loop={true}
        breakpoints={{
          320: { slidesPerView: 1 },
          640: { slidesPerView: 2 },
          1024: { slidesPerView: 4 },
        }}
        className="pb-12 max-w-7xl mx-auto"
      >
        {data.map((item, index) => (
          <SwiperSlide key={index}>
            <div className="bg-[#151515] border border-gray-700 rounded-xl p-4 h-full flex flex-col justify-between hover:border-orange-400 transition">
              
              {/* Title */}
              <h3 className="text-sm mb-4 leading-relaxed">
                {item.title}
              </h3>

              {/* Image */}
              <div className="rounded-lg overflow-hidden mb-4">
               <Image
                  src={item.img}
                  alt="coffee"
                  width={120}
                  height={120}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Footer */}
              <div className="flex items-center justify-between text-xs text-gray-400">
                <span className="cursor-pointer hover:text-orange-400">
                  Read More +
                </span>
                <span className="text-orange-400 text-lg">☕</span>
              </div>
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* Custom Styling */}
      <style jsx global>{`
        .swiper-button-next,
        .swiper-button-prev {
          color: #f97316;
        }

        .swiper-pagination-bullet {
          background: #666;
          opacity: 1;
        }

        .swiper-pagination-bullet-active {
          background: #f97316;
        }
      `}</style>
    </div>
  );
}