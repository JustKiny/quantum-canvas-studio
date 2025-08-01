import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import OurApproach from "@/components/OurApproach";
import OurWork from "@/components/OurWork";
import Contact from "@/components/Contact";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <WhoWeAre />
      <OurApproach />
      <OurWork />
      <Contact />
    </div>
  );
};

export default Index;
