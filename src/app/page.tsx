"use client";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import SkillGrid from "@/components/SkillGrid";
import Timeline from "@/components/Timeline";
import ProjectSection from "@/components/ProjectCard";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <About />
        <SkillGrid />
        <Timeline />
        <ProjectSection />
        <ContactForm />
      </main>
      <Footer />
    </>
  );
}
