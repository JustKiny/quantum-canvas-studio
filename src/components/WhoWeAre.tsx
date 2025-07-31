import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Lightbulb, Zap, Globe, Users } from "lucide-react";

const WhoWeAre = () => {
  const highlights = [
    {
      icon: Lightbulb,
      title: "Disruptive Innovations",
      description: "Pioneering socio-technological solutions that transform communities"
    },
    {
      icon: Zap,
      title: "Renewable Energy Focus",
      description: "Advancing productive use of renewable energy for grassroots communities"
    },
    {
      icon: Globe,
      title: "Digital Transformation",
      description: "Strategic consulting for development and humanitarian agencies"
    },
    {
      icon: Users,
      title: "Gender Equity",
      description: "Empowering women through sustainable enterprise development"
    }
  ];

  return (
    <section id="who-we-are" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 text-neon-secondary border-neon-secondary/30">Who We Are</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-neon-primary">Catalyzing Change</span>
            <br />
            Through Innovation
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            ALTINNOVA specializes in transformative technologies and strategic solutions 
            that address the world's most pressing challenges in climate, health, energy, and food security.
          </p>
        </div>

        {/* Split content */}
        <div className="grid lg:grid-cols-2 gap-16 items-center mb-16">
          {/* Mission statement */}
          <div className="space-y-6">
            <div className="glass-effect p-8 rounded-2xl hover-glow">
              <h3 className="text-2xl font-bold text-neon-primary mb-4">Our Mission</h3>
              <p className="text-lg leading-relaxed mb-6">
                We bridge the gap between innovative technologies and real-world impact, 
                focusing on sustainable solutions that empower communities and drive inclusive growth.
              </p>
              <div className="space-y-4">
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-neon-primary mt-2"></div>
                  <span>Innovative technologies in grassroots productive use of renewable energy</span>
                </div>
                <div className="flex items-start space-x-3">
                  <div className="w-2 h-2 rounded-full bg-neon-secondary mt-2"></div>
                  <span>Digital transformation consulting for development and humanitarian agencies</span>
                </div>
              </div>
            </div>
          </div>

          {/* Focus areas */}
          <div className="space-y-6">
            <h3 className="text-2xl font-bold text-neon-secondary mb-6">Focus Areas</h3>
            <div className="grid gap-4">
              {highlights.map((item, index) => (
                <Card 
                  key={index} 
                  className="glass-effect hover-glow p-6 group cursor-pointer"
                >
                  <div className="flex items-start space-x-4">
                    <div className="p-3 rounded-lg bg-neon-primary/20 group-hover:bg-neon-primary/30 transition-colors">
                      <item.icon className="w-6 h-6 text-neon-primary" />
                    </div>
                    <div>
                      <h4 className="font-semibold mb-2 group-hover:text-neon-primary transition-colors">
                        {item.title}
                      </h4>
                      <p className="text-muted-foreground text-sm">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </div>

        {/* Core values */}
        <div className="glass-effect p-8 rounded-2xl">
          <h3 className="text-2xl font-bold text-center mb-8">Our Core Values</h3>
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 rounded-full gradient-primary mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold">S</span>
              </div>
              <h4 className="font-semibold mb-2">Sustainability</h4>
              <p className="text-muted-foreground text-sm">
                Building solutions that endure and create lasting positive impact
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full gradient-secondary mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold">E</span>
              </div>
              <h4 className="font-semibold mb-2">Equity</h4>
              <p className="text-muted-foreground text-sm">
                Ensuring inclusive access to opportunities and resources
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 rounded-full bg-neon-accent/20 mx-auto mb-4 flex items-center justify-center">
                <span className="text-2xl font-bold text-neon-accent">I</span>
              </div>
              <h4 className="font-semibold mb-2">Innovation</h4>
              <p className="text-muted-foreground text-sm">
                Pioneering creative approaches to complex challenges
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default WhoWeAre;