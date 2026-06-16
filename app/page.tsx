"use client";
import HeroSlider from "./components/HeroSlider";
import Header from "./components/Header";
import CoffeeSlider from "./components/CoffeeSlider";
import CafeHistory from "./components/CafeHistory";
import WhyChooseUs from "./components/WhyChooseUs";
import Footer from "./components/Footer";

export default function Home() {
  return (
   <>
   <Header/>
   <HeroSlider/>
   <CoffeeSlider/>
   <CafeHistory/>
   <WhyChooseUs/>
   <Footer/>
   </>
  );
}
