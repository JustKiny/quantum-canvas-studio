import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Target, Users2, Lightbulb, TrendingUp, Heart, Recycle } from "lucide-react";

const OurApproach = () => {
  const approaches = [
    {
      id: "gender",
      title: "Gender Equity Focus",
      icon: Heart,
      description: "Prioritizing women's economic empowerment and inclusive participation",
      details: [
        "Women-led enterprise development",
        "Gender-responsive technology design",
        "Capacity building for female entrepreneurs",
        "Policy advocacy for gender equality"
      ]
    },
    {
      id: "innovation",
      title: "Business Model Innovation",
      icon: Lightbulb,
      description: "Reimagining how solutions are delivered and scaled",
      details: [
        "CapEx-as-a-Service models",
        "Community-owned infrastructure",
        "Blended finance mechanisms",
        "Impact measurement frameworks"
      ]
    },
    {
      id: "sustainability",
      title: "Sustainability & Scalability",
      icon: Recycle,
      description: "Building solutions that grow and endure",
      details: [
        "Circular economy principles",
        "Local capacity development",
        "Technology transfer programs",
        "Ecosystem approach to scaling"
      ]
    },
    {
      id: "empowerment",
      title: "Women's Economic Empowerment",
      icon: Users2,
      description: "Creating pathways for economic independence",
      details: [
        "Financial inclusion initiatives",
        "Skills development programs",
        "Market access facilitation",
        "Leadership development"
      ]
    }
  ];

  return (
    <section id="our-approach" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 text-neon-accent border-neon-accent/30">Our Approach</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-neon-accent">Methodology</span>
            <br />
            <span className="gradient-secondary bg-clip-text text-transparent">for Impact</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Our systematic approach combines innovation, sustainability, and equity 
            to create lasting change in communities worldwide.
          </p>
        </div>

        {/* Approach tabs */}
        <Tabs defaultValue="gender" className="max-w-6xl mx-auto">
          <TabsList className="grid w-full grid-cols-2 lg:grid-cols-4 glass-effect p-2 h-auto">
            {approaches.map((approach) => (
              <TabsTrigger 
                key={approach.id} 
                value={approach.id}
                className="flex flex-col items-center p-4 data-[state=active]:bg-neon-primary/20 data-[state=active]:text-neon-primary"
              >
                <approach.icon className="w-6 h-6 mb-2" />
                <span className="text-sm font-medium text-center">{approach.title}</span>
              </TabsTrigger>
            ))}
          </TabsList>

          {approaches.map((approach) => (
            <TabsContent key={approach.id} value={approach.id} className="mt-8">
              <Card className="glass-effect hover-glow p-8">
                <div className="grid md:grid-cols-2 gap-8 items-center">
                  <div>
                    <div className="flex items-center space-x-4 mb-6">
                      <div className="p-4 rounded-xl bg-neon-primary/20">
                        <approach.icon className="w-8 h-8 text-neon-primary" />
                      </div>
                      <div>
                        <h3 className="text-2xl font-bold text-neon-primary">{approach.title}</h3>
                        <p className="text-muted-foreground">{approach.description}</p>
                      </div>
                    </div>
                  </div>
                  
                  <div className="space-y-4">
                    <h4 className="text-lg font-semibold mb-4">Key Components:</h4>
                    <div className="grid gap-3">
                      {approach.details.map((detail, index) => (
                        <div 
                          key={index} 
                          className="flex items-center space-x-3 p-3 rounded-lg bg-secondary/50 hover:bg-secondary/70 transition-colors"
                        >
                          <div className="w-2 h-2 rounded-full bg-neon-secondary"></div>
                          <span>{detail}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </TabsContent>
          ))}
        </Tabs>

        {/* Process timeline */}
        <div className="mt-20">
          <h3 className="text-3xl font-bold text-center mb-12">Our Process</h3>
          <div className="grid md:grid-cols-4 gap-8">
            {[
              { step: "01", title: "Assess", description: "Community needs and context analysis" },
              { step: "02", title: "Design", description: "Co-create solutions with stakeholders" },
              { step: "03", title: "Implement", description: "Deploy with local capacity building" },
              { step: "04", title: "Scale", description: "Expand impact through partnerships" }
            ].map((item, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full gradient-primary mx-auto flex items-center justify-center text-xl font-bold group-hover:scale-110 transition-transform duration-300">
                    {item.step}
                  </div>
                  {index < 3 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-neon-primary to-neon-secondary"></div>
                  )}
                </div>
                <h4 className="text-xl font-semibold mb-2 group-hover:text-neon-primary transition-colors">
                  {item.title}
                </h4>
                <p className="text-muted-foreground">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default OurApproach;