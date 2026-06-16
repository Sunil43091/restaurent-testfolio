"use client";

export default function WorkingHours() {
  return (
    <section
      className="relative bg-cover bg-center h-[400px] md:h-[500px] flex items-center"
      style={{ backgroundImage: "url('/chef.png')" }}
    >
      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-black/60"></div>

      <div className="relative z-10 max-w-7xl mx-auto w-full px-6 md:px-10 flex flex-col md:flex-row items-center justify-between">
        
        {/* LEFT CONTENT */}
        <div className="text-white max-w-lg">
          
          {/* Small Label */}
          <p className="text-xs tracking-widest text-orange-400 mb-3">
            RESERVATION
          </p>

          {/* Heading */}
          <h2 className="text-3xl md:text-5xl font-semibold mb-6">
            Working Hours
          </h2>

          {/* Buttons */}
          <div className="flex gap-4">
            <button className="bg-orange-400 text-black px-5 py-2 text-sm font-medium rounded hover:bg-orange-500 transition">
              BOOK A TABLE
            </button>
            <button className="border border-white px-5 py-2 text-sm rounded hover:bg-white hover:text-black transition">
              CONTACT US
            </button>
          </div>
        </div>

        {/* RIGHT CARD */}
        <div className="mt-10 md:mt-0 bg-[#121A1D] text-white rounded-xl p-8 w-[280px] md:w-[320px] shadow-xl">
          
          <div className="mb-6 text-center">
            <h3 className="text-sm font-semibold mb-2">
              Sunday to Tuesday
            </h3>
            <p className="text-xs text-gray-300">
              09:00 AM - 10:00 PM
            </p>
          </div>

          <div className="text-center">
            <h3 className="text-sm font-semibold mb-2">
              Friday to Saturday
            </h3>
            <p className="text-xs text-gray-300">
              09:00 AM - 10:00 PM
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}