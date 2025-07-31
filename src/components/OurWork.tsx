import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { 
  Zap, 
  Droplets, 
  Sprout, 
  GraduationCap, 
  Download,
  PlayCircle,
  ExternalLink,
  Users
} from "lucide-react";

const OurWork = () => {
  const workCategories = [
    {
      id: "renewable",
      title: "Renewable Energy",
      icon: Zap,
      projects: [
        {
          title: "Mini Hydro Systems",
          description: "Community-owned micro-hydroelectric power generation",
          impact: "15+ communities powered",
          image: "🔋"
        },
        {
          title: "Portable Irrigation Kits",
          description: "Solar-powered irrigation for smallholder farmers",
          impact: "500+ farmers reached",
          image: "💧"
        },
        {
          title: "CapEx-as-a-Service",
          description: "Innovative financing model for renewable infrastructure",
          impact: "$2M+ in projects funded",
          image: "💰"
        }
      ]
    },
    {
      id: "agriculture",
      title: "Innovation in Agriculture",
      icon: Sprout,
      projects: [
        {
          title: "Smart Farming Solutions",
          description: "IoT-enabled precision agriculture systems",
          impact: "200% yield increase",
          image: "🌱"
        },
        {
          title: "Climate-Resilient Crops",
          description: "Drought-resistant seed varieties development",
          impact: "25+ varieties developed",
          image: "🌾"
        },
        {
          title: "Market Linkage Platform",
          description: "Digital marketplace connecting farmers to buyers",
          impact: "1000+ farmers connected",
          image: "📱"
        }
      ]
    },
    {
      id: "capacity",
      title: "Capacity Building",
      icon: GraduationCap,
      projects: [
        {
          title: "Youth Innovation Program",
          description: "Training young entrepreneurs in clean technology",
          impact: "500+ youth trained",
          image: "🎓"
        },
        {
          title: "Women's Leadership Initiative",
          description: "Empowering women in renewable energy sector",
          impact: "300+ women certified",
          image: "👩‍💼"
        },
        {
          title: "Technical Skills Development",
          description: "Hands-on training in renewable energy systems",
          impact: "150+ technicians certified",
          image: "🔧"
        }
      ]
    },
    {
      id: "evidence",
      title: "Proof of Concept",
      icon: Users,
      projects: [
        {
          title: "Impact Measurement Framework",
          description: "Standardized metrics for social enterprise evaluation",
          impact: "50+ organizations using",
          image: "📊"
        },
        {
          title: "Pilot Testing Program",
          description: "Rigorous testing of innovative solutions",
          impact: "30+ pilots completed",
          image: "🧪"
        },
        {
          title: "Evidence Generation",
          description: "Research and documentation of best practices",
          impact: "15+ reports published",
          image: "📝"
        }
      ]
    }
  ];

  return (
    <section id="our-work" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 text-neon-primary border-neon-primary/30">Our Work</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-neon-primary">Transformative</span>
            <br />
            <span className="gradient-primary bg-clip-text text-transparent">Projects</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Discover how we're turning innovative ideas into real-world solutions 
            that create lasting impact across communities and sectors.
          </p>
        </div>

        {/* Work categories */}
        <Tabs defaultValue="renewable" className="max-w-7xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 glass-effect p-2 h-auto mb-8">
            {workCategories.map((category) => (
              <TabsTrigger 
                key={category.id} 
                value={category.id}
                className="flex flex-col items-center p-4 data-[state=active]:bg-neon-primary/20 data-[state=active]:text-neon-primary"
              >
                <category.icon className="w-6 h-6 mb-2" />
                <span className="text-sm font-medium text-center">{category.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {workCategories.map((category) => (
            <TabsContent key={category.id} value={category.id}>
              <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                {category.projects.map((project, index) => (
                  <Card 
                    key={index} 
                    className="glass-effect hover-glow p-6 group cursor-pointer overflow-hidden relative"
                  >
                    <div className="text-4xl mb-4">{project.image}</div>
                    <h3 className="text-xl font-semibold mb-3 group-hover:text-neon-primary transition-colors">
                      {project.title}
                    </h3>
                    <p className="text-muted-foreground mb-4 text-sm">
                      {project.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <Badge variant="secondary" className="text-neon-secondary border-neon-secondary/30">
                        {project.impact}
                      </Badge>
                      <div className="flex space-x-2">
                        <Button size="sm" variant="ghost" className="hover:text-neon-primary">
                          <PlayCircle className="w-4 h-4" />
                        </Button>
                        <Button size="sm" variant="ghost" className="hover:text-neon-primary">
                          <ExternalLink className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>
                    
                    {/* Hover effect overlay */}
                    <div className="absolute inset-0 bg-gradient-to-br from-neon-primary/5 to-neon-secondary/5 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"></div>
                  </Card>
                ))}
              </div>

              {/* Category-specific CTA */}
              <div className="text-center mt-8">
                <Button variant="outline" className="glass-effect hover-glow">
                  <Download className="w-4 h-4 mr-2" />
                  Download {category.title} Report
                </Button>
              </div>
            </TabsContent>
          ))}
        </Tabs>

        {/* Partners section */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12">Our Partners</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-8">
            {[
              "UN Women", "UNDP", "World Bank", "USAID", "GIZ", "Oxfam",
              "Care International", "Plan International", "Save the Children", 
              "WFP", "UNICEF", "FAO"
            ].map((partner, index) => (
              <div 
                key={index} 
                className="glass-effect p-4 rounded-lg hover-glow flex items-center justify-center h-20 group cursor-pointer"
              >
                <span className="text-sm font-medium text-center group-hover:text-neon-primary transition-colors">
                  {partner}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Impact timeline */}
        <div className="mt-20 glass-effect p-8 rounded-2xl">
          <h3 className="text-3xl font-bold text-center mb-12">Impact Timeline</h3>
          <div className="space-y-8">
            {[
              { year: "2024", milestone: "Reached 50,000+ people with renewable energy solutions" },
              { year: "2023", milestone: "Launched 75+ innovation projects across 15 countries" },
              { year: "2022", milestone: "Established strategic partnerships with 40+ organizations" },
              { year: "2021", milestone: "Founded ALTINNOVA with mission to transform communities" }
            ].map((item, index) => (
              <div key={index} className="flex items-center space-x-6 group">
                <div className="w-20 h-20 rounded-full gradient-primary flex items-center justify-center font-bold text-lg group-hover:scale-110 transition-transform duration-300">
                  {item.year}
                </div>
                <div className="flex-1">
                  <p className="text-lg group-hover:text-neon-primary transition-colors">
                    {item.milestone}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurWork;