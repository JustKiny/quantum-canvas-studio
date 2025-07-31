import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import WhoWeAre from "@/components/WhoWeAre";
import OurApproach from "@/components/OurApproach";
import OurWork from "@/components/OurWork";
import Consulting from "@/components/Consulting";

const Index = () => {
  return (
    <div className="min-h-screen bg-background">
      <Navigation />
      <Hero />
      <WhoWeAre />
      <OurApproach />
      <OurWork />
      <Consulting />
    </div>
  );
};

export default Index;
