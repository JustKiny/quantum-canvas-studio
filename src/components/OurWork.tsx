import { useState, useEffect } from "react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Zap, Lightbulb, FlaskConical, Cog, Users, Target, TrendingUp } from "lucide-react";

const OurWork = () => {
  const [activeTab, setActiveTab] = useState("renewable-energy");

  useEffect(() => {
    const handleTabSelection = (event: CustomEvent) => {
      setActiveTab(event.detail);
    };

    window.addEventListener('selectWorkTab', handleTabSelection as EventListener);
    
    return () => {
      window.removeEventListener('selectWorkTab', handleTabSelection as EventListener);
    };
  }, []);

  const renewableEnergyContent = {
    sections: [
      {
        title: "Proof of concepts (POC) & Evidence generation",
        icon: FlaskConical,
        subtitle: "Design and conduct POCs on:",
        items: [
          "Small scale community run mini hydro's providing power for irrigation water pumping",
          "Portable renewable energy-based irrigation water pumping packs", 
          "Irrigation water pumping as service for small scale farmers",
          "CapEx-as-a-Service (CaaS) for irrigation water pumping for small scale farmers",
          "Scaling of Decentralized Renewable Energy (DRE) innovations in rural communities",
          "Develop business models of scaling proven viable innovative options"
        ]
      },
      {
        title: "Contribute to evidence on:",
        icon: Target,
        items: [
          "The viability and effectiveness of various innovative business solutions across agricultural value chains.",
          "The social-economic benefits of adopting innovative technologies including improvements in income, productivity, and quality of life.",
          "The benefits of capacity-building and matchmaking support in facilitating the integration of innovative technologies in agricultural value chains."
        ]
      },
      {
        title: "Innovation in Renewable Energy in Small scale irrigation water pumping",
        icon: Zap,
        items: [
          "Productive Use of Renewable (PURE) Technologies in Agricultural Value Chains",
          "Mobilize resources to support scaling of innovative business models that incorporate PURE technologies.",
          "Scale innovative business models including CapEx-as-a-Service (CaaS), Irrigation as a service (IaaS) and lease to own models for small holder agriculture"
        ],
        subSection: {
          title: "Enhance capacity and foster strategic linkages:",
          items: [
            "By strengthening the abilities of cooperatives, farmer producer organizations, self-help groups, and women's groups – to integrate PURE technologies to improve their agronomy practices",
            "Encourage collaborations with other stakeholders to create a supportive ecosystem for the adoption and sustainability of PURE technologies."
          ]
        }
      },
      {
        title: "Decentralized Renewable Energy (DRE) innovations in rural communities",
        icon: Cog,
        items: [
          "Development of mini hydro-based power generation plants (<1MW) as off grid sources for portable power (power on wheels) to health facilities, schools, community lighting and irrigation",
          "Development youth and women operated cost effective power on wheels solutions for health facilities, schools, community lighting and irrigation",
          "Initiate partnerships to train local youths to undertake low skill electrical work to support power on wheels solutions in the rural areas"
        ]
      }
    ]
  };

  const consultingContent = {
    sections: [
      {
        title: "Innovations and digital transformation evaluations for Country Strategies",
        icon: Lightbulb,
        items: [
          "Country Programs Evaluation (CPEs) and Thematic Evaluations (TEs) for the UN, Governments and international agencies on Innovations and digital transformations",
          "Strategic and technical advisory on innovations and digital transformation",
          "Strategic and technical advisory services at pre-planning, planning and execution phase of innovations and digital transformation",
          "Development of innovations and digital transformation operational plans",
          "Development of innovations and digital transformation operational plans that align to the organization's strategic perspectives, resource capacity and changes in the market"
        ]
      }
    ]
  };

  return (
    <section id="work" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 text-neon-accent border-neon-accent/30">Our Work</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Our <span className="text-neon-accent">Focus Areas</span>
          </h2>
        </div>

        {/* Work Categories */}
        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-2 mb-8">
            <TabsTrigger value="renewable-energy" className="text-sm">
              Renewable Energy Technologies
            </TabsTrigger>
            <TabsTrigger value="consulting" className="text-sm">
              Digital Transformation Consulting
            </TabsTrigger>
          </TabsList>

          <TabsContent value="renewable-energy" className="space-y-8">
            <div className="space-y-8">
              {renewableEnergyContent.sections.map((section, index) => (
                <Card key={index} className="glass-effect hover-glow">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="p-3 rounded-lg bg-neon-primary/20">
                        <section.icon className="w-6 h-6 text-neon-primary" />
                      </div>
                      <CardTitle className="text-neon-primary">{section.title}</CardTitle>
                    </div>
                    {section.subtitle && (
                      <CardDescription className="text-lg font-medium text-foreground ml-16">
                        {section.subtitle}
                      </CardDescription>
                    )}
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <ul className="space-y-3">
                      {section.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start space-x-3">
                          <div className="w-2 h-2 rounded-full bg-neon-primary mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                    
                    {section.subSection && (
                      <div className="mt-6 p-4 bg-neon-primary/5 rounded-lg border border-neon-primary/20">
                        <h4 className="font-semibold text-neon-primary mb-3">{section.subSection.title}</h4>
                        <ul className="space-y-2">
                          {section.subSection.items.map((item, itemIndex) => (
                            <li key={itemIndex} className="flex items-start space-x-3">
                              <div className="w-2 h-2 rounded-full bg-neon-secondary mt-2 flex-shrink-0"></div>
                              <span className="text-muted-foreground text-sm">{item}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    )}
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>

          <TabsContent value="consulting" className="space-y-8">
            <div className="space-y-8">
              {consultingContent.sections.map((section, index) => (
                <Card key={index} className="glass-effect hover-glow">
                  <CardHeader>
                    <div className="flex items-center space-x-4">
                      <div className="p-3 rounded-lg bg-neon-secondary/20">
                        <section.icon className="w-6 h-6 text-neon-secondary" />
                      </div>
                      <CardTitle className="text-neon-secondary">{section.title}</CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <ul className="space-y-3">
                      {section.items.map((item, itemIndex) => (
                        <li key={itemIndex} className="flex items-start space-x-3">
                          <div className="w-2 h-2 rounded-full bg-neon-secondary mt-2 flex-shrink-0"></div>
                          <span className="text-muted-foreground">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </div>
    </section>
  );
};

export default OurWork;