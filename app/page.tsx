import Image from "next/image";
import Link from "next/link";
import Nav from "./Components/Navigation/Nav";
import HeroSection from "./Components/HeroSection/HeroSection";
import Features from "./Components/Features/Features";
import Footer from "./Components/Footer/Footer";




export default function Home() {

  

  return (
    <div className=" min-h-screen bg-[#0a0f1a]">
      <Nav />
      <HeroSection />
      <Features />
      <Footer />
    </div>
  );
}
