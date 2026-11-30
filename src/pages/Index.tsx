import { useState } from "react";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Projects from "@/components/Projects";
import Gallery from "@/components/Gallery";
import Achievements from "@/components/Achievements";
import Team from "@/components/Team";
import Schedule from "@/components/Schedule";
import Contacts from "@/components/Contacts";
import Footer from "@/components/Footer";
import MobileButton from "@/components/MobileButton";

const Index = () => {
  const [selectedBranch, setSelectedBranch] = useState("kenesary");

  return (
    <main className="min-h-screen bg-background">
      <Hero />
      <Projects />
      <About />
      <Gallery />
      <Achievements />
      <Team />
      <Schedule selectedBranch={selectedBranch} onBranchChange={setSelectedBranch} />
      <Contacts selectedBranch={selectedBranch} onBranchChange={setSelectedBranch} />
      <Footer />
      <MobileButton />
    </main>
  );
};

export default Index;
