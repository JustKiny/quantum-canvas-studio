import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Lightbulb, Users2, Leaf, TrendingUp } from "lucide-react";

const OurApproach = () => {
  const steps = [
    {
      number: "01",
      title: "Innovation & Technology",
      description: "We employ a combination of innovation, technology and business model to build customer-centric innovative solutions"
    },
    {
      number: "02", 
      title: "Climate Solutions",
      description: "Focus on climate, health, energy and food security that can scale up commercially and remain sustainably viable"
    },
    {
      number: "03",
      title: "Women's Empowerment", 
      description: "Intentional commitment to advancing women's economic empowerment as both investment theme and strategic goal"
    },
    {
      number: "04",
      title: "Gender Equality",
      description: "Recognizing that women and girls are disproportionately affected by climate change, health crises, food insecurity and forced migration"
    }
  ];

  return (
    <section id="approach" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 text-neon-primary border-neon-primary/30">Our Approach</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-neon-primary">Methodology</span>
          </h2>
        </div>

        {/* Main approach statement */}
        <div className="glass-effect p-8 rounded-2xl mb-16">
          <div className="max-w-4xl mx-auto text-center">
            <p className="text-xl leading-relaxed mb-8">
              We employ a combination of innovation, technology and business model to build a customer-centric innovative solutions in climate, health, energy and food security that can scale up commercially and remain sustainably viable.
            </p>
            
            <div className="p-6 bg-neon-secondary/10 rounded-xl border border-neon-secondary/20">
              <h3 className="text-lg font-semibold text-neon-secondary mb-4">Gender Equality Focus</h3>
              <p className="text-muted-foreground leading-relaxed">
                We have intentional commitment to advancing women's economic empowerment. Gender equality is both an investment theme and a strategic goal. We recognize that women and girls are disproportionately affected by prevailing issues in the developing world, such as climate change, global health crises, food insecurity and forced migration.
              </p>
            </div>
          </div>
        </div>

        {/* Process steps */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {steps.map((step, index) => (
            <Card key={index} className="glass-effect hover-glow p-6 text-center group">
              <div className="w-16 h-16 mx-auto mb-4 rounded-full gradient-primary flex items-center justify-center">
                <span className="text-2xl font-bold text-background">{step.number}</span>
              </div>
              <h3 className="text-lg font-semibold mb-3 group-hover:text-neon-primary transition-colors">
                {step.title}
              </h3>
              <p className="text-muted-foreground text-sm leading-relaxed">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurApproach;