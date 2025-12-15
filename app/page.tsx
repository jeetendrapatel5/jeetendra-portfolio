import Navbar from "@/components/layouts/Navbar";
import Staggernavbar from "@/components/layouts/StaggerNavbar";
import Techstack from "@/components/layouts/Techstack";
import About from "@/components/sections/About";
import Hero from "@/components/sections/Hero";

export default function Home() {
  return (
    <>
    <Staggernavbar />
    <Hero />
    <About />
    <Techstack />
    </>
  )
}

