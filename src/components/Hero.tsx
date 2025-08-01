import { ArrowRight, Play, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

const Hero = () => {
  const stats = [
    { label: "People Reached", value: "50K+", description: "Across 15 countries" },
    { label: "Projects Implemented", value: "150+", description: "In renewable energy" },
    { label: "Innovations Supported", value: "75+", description: "From ideation to scale" },
    { label: "Partners", value: "40+", description: "Development agencies & NGOs" },
  ];

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img 
          src="/lovable-uploads/e533d2b5-4079-4a2b-941e-2a42977e4056.png" 
          alt="Innovation Background" 
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/60"></div>
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-20 h-20 rounded-full bg-neon-primary/20 animate-float"></div>
      <div className="absolute top-40 right-20 w-32 h-32 rounded-full bg-neon-secondary/10 animate-float" style={{ animationDelay: '2s' }}></div>
      <div className="absolute bottom-40 left-1/4 w-16 h-16 rounded-full bg-neon-accent/30 animate-float" style={{ animationDelay: '4s' }}></div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Main content */}
        <div className="text-center max-w-5xl mx-auto">
          <h1 className="text-5xl md:text-7xl font-bold mb-6 animate-fade-in-up">
            <span className="text-neon-primary">Turning Innovation</span>
            <br />
            <span className="gradient-primary bg-clip-text text-transparent">into Impact</span>
          </h1>
          
          <p className="text-xl md:text-2xl text-muted-foreground mb-8 max-w-3xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.2s' }}>
            Accelerating digital and renewable solutions for inclusive growth
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-16 animate-fade-in-up" style={{ animationDelay: '0.4s' }}>
            <Button 
              size="lg" 
              className="gradient-primary hover-glow text-lg px-8 py-6"
              asChild
            >
              <a href="#work">
                Explore Our Work
                <ArrowRight className="ml-2 w-5 h-5" />
              </a>
            </Button>
            <Button 
              variant="outline" 
              size="lg"
              className="glass-effect hover-glow text-lg px-8 py-6"
            >
              <Play className="mr-2 w-5 h-5" />
              Watch Demo
            </Button>
          </div>
        </div>

        {/* Stats carousel */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 max-w-6xl mx-auto animate-fade-in-up" style={{ animationDelay: '0.6s' }}>
          {stats.map((stat, index) => (
            <Card 
              key={index} 
              className="glass-effect hover-glow p-6 text-center group cursor-pointer"
              style={{ animationDelay: `${0.1 * index}s` }}
            >
              <div className="text-3xl md:text-4xl font-bold text-neon-primary mb-2 group-hover:scale-110 transition-transform duration-300">
                {stat.value}
              </div>
              <div className="text-lg font-semibold mb-1">{stat.label}</div>
              <div className="text-muted-foreground text-sm">{stat.description}</div>
            </Card>
          ))}
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 animate-bounce">
          <ChevronDown className="w-8 h-8 text-neon-primary" />
        </div>
      </div>
    </section>
  );
};

export default Hero;