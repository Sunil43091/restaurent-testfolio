"use client";

import { Coffee, Bean, User } from "lucide-react";
import WorkingHours from "./WorkingHours";

export default function WhyChooseUs() {
  const features = [
    {
      icon: <Coffee size={40} />,
      title: "MENU FOR EVERY TASTE",
      desc: "Lorem ipsum dolor sit amet consectetur. Felis eget sit scelerisque vestibulum. Urna faucibus amet massa lacus lorem.",
    },
    {
      icon: <Bean size={40} />,
      title: "ALWAYS QUALITY BEANS",
      desc: "Lorem ipsum dolor sit amet consectetur. Felis eget sit scelerisque vestibulum. Urna faucibus amet massa lacus lorem.",
    },
    {
      icon: <User size={40} />,
      title: "EXPERIENCED BARISTA",
      desc: "Lorem ipsum dolor sit amet consectetur. Felis eget sit scelerisque vestibulum. Urna faucibus amet massa lacus lorem.",
    },
  ];

  return (
   <>
    <section className="bg-[#07161a] text-white py-20 px-4">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Top Label */}
        <p className="text-xs tracking-widest text-orange-400 mb-3">
          FEATURES
        </p>

        {/* Heading */}
        <h2 className="text-3xl md:text-4xl font-semibold mb-4">
          Why people choose us?
        </h2>

        {/* Description */}
        <p className="text-gray-400 max-w-2xl mx-auto text-sm mb-14">
          Lorem ipsum dolor sit amet consectetur. Dolor elit vitae nunc varius.
          Facilisis eget cras sit semper sit enim. Turpis aliquet at ac eu donec
          at. Sagittis vestibulum at quis non massa netus.
        </p>

        {/* Features Grid */}
        <div className="grid md:grid-cols-3 gap-10">
          {features.map((item, i) => (
            <div key={i} className="flex flex-col items-center text-center">
              
              {/* Icon */}
              <div className="mb-6 text-white">{item.icon}</div>

              {/* Title */}
              <h3 className="text-lg font-semibold mb-3">
                {item.title}
              </h3>

              {/* Description */}
              <p className="text-gray-400 text-sm max-w-xs">
                {item.desc}
              </p>
            </div>
          ))}
        </div>

      </div>
    </section>
    <WorkingHours/>

   </>
  );
}