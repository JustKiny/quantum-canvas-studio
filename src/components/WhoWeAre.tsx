import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { ArrowRight, Lightbulb, Zap } from "lucide-react";

const WhoWeAre = () => {
  const handleScrollToWork = (section: string) => {
    const element = document.getElementById('work');
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      // After scrolling, trigger the tab selection
      setTimeout(() => {
        const event = new CustomEvent('selectWorkTab', { detail: section });
        window.dispatchEvent(event);
      }, 500);
    }
  };

  return (
    <section id="who-we-are" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 text-neon-secondary border-neon-secondary/30">Who We Are</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-neon-primary">ALTINNOVA</span>
          </h2>
        </div>

        {/* Principal Areas */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {/* Area 1: Innovative Technologies */}
          <Card className="glass-effect hover-glow p-8 group cursor-pointer transition-all duration-300">
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-4 rounded-lg bg-neon-primary/20 group-hover:bg-neon-primary/30 transition-colors">
                <Zap className="w-8 h-8 text-neon-primary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-neon-primary mb-4">
                  Innovative technologies in grassroots productive use of renewable energy
                </h3>
              </div>
            </div>
            
            <div className="space-y-4 mb-6">
              <p className="text-muted-foreground leading-relaxed">
                A social entrepreneurship grassroots organization that champions disruptive socio-technological innovation ecosystems and nurtures innovative solutions in climate, health, energy and food security that can scale up commercially and remain sustainably viable
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                Employing a combination of innovation, technology and business model to build a customer-centric, sustainable & equitable enterprises that address challenges in climate, health, energy and food security
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                Invests in the development, rigorous testing, proofing concepts and scaling up of new products, services or business process, that are more cost-effective than current practice and targeted at improving the lives of the world's poorest people.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                Open to innovative ideas. Because the best ideas for solving some of the world's most critical development problems can come from anyone, anywhere, we provide an open window to receive innovative ideas.
              </p>
            </div>
            
            <Button 
              className="w-full group-hover:bg-neon-primary group-hover:text-background transition-all"
              variant="outline"
              onClick={() => handleScrollToWork('renewable-energy')}
            >
              Learn More <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Card>

          {/* Area 2: Digital Transformation Consulting */}
          <Card className="glass-effect hover-glow p-8 group cursor-pointer transition-all duration-300">
            <div className="flex items-start space-x-4 mb-6">
              <div className="p-4 rounded-lg bg-neon-secondary/20 group-hover:bg-neon-secondary/30 transition-colors">
                <Lightbulb className="w-8 h-8 text-neon-secondary" />
              </div>
              <div className="flex-1">
                <h3 className="text-2xl font-bold text-neon-secondary mb-4">
                  Innovations and digital transformation consulting
                </h3>
              </div>
            </div>
            
            <div className="space-y-4 mb-6">
              <p className="text-muted-foreground leading-relaxed">
                Provide innovations and digitalization program evaluation services to international development and humanitarian agencies.
              </p>
              
              <p className="text-muted-foreground leading-relaxed">
                Provides innovations and digitalization strategy development services to international development and humanitarian agencies.
              </p>
            </div>
            
            <Button 
              className="w-full group-hover:bg-neon-secondary group-hover:text-background transition-all"
              variant="outline"
              onClick={() => handleScrollToWork('consulting')}
            >
              Learn More <ArrowRight className="w-4 h-4 ml-2" />
            </Button>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;