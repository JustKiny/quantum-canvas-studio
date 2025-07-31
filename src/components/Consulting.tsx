import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { 
  FileText, 
  Target, 
  Lightbulb, 
  TrendingUp, 
  Download,
  Calendar,
  CheckCircle
} from "lucide-react";

const Consulting = () => {
  const services = [
    {
      icon: FileText,
      title: "Country Programs Evaluation (CPE)",
      description: "Comprehensive assessment of national development programs and their effectiveness",
      features: [
        "Policy framework analysis",
        "Implementation effectiveness review",
        "Stakeholder impact assessment",
        "Recommendations for improvement"
      ],
      deliverables: "Detailed evaluation report with actionable recommendations"
    },
    {
      icon: Target,
      title: "Thematic Evaluations (TE)",
      description: "Deep-dive analysis of specific sectors or thematic areas across multiple contexts",
      features: [
        "Cross-country comparative analysis",
        "Best practices identification",
        "Impact measurement frameworks",
        "Scaling strategy development"
      ],
      deliverables: "Thematic analysis report with scaling roadmap"
    },
    {
      icon: Lightbulb,
      title: "Strategy Development",
      description: "Co-creation of innovative strategies for sustainable development and social impact",
      features: [
        "Theory of change development",
        "Innovation pipeline design",
        "Partnership strategy formulation",
        "Resource mobilization planning"
      ],
      deliverables: "Strategic plan with implementation timeline"
    },
    {
      icon: TrendingUp,
      title: "Digital Transformation Planning",
      description: "Operational planning for technology adoption and digital capacity building",
      features: [
        "Digital readiness assessment",
        "Technology roadmap development",
        "Change management strategy",
        "Capacity building framework"
      ],
      deliverables: "Digital transformation roadmap and training materials"
    }
  ];

  const process = [
    {
      step: "Discovery",
      description: "Understanding your context, challenges, and objectives",
      duration: "1-2 weeks"
    },
    {
      step: "Design",
      description: "Co-creating solutions and methodologies with your team",
      duration: "2-3 weeks"
    },
    {
      step: "Implementation", 
      description: "Executing the consulting engagement with regular check-ins",
      duration: "4-12 weeks"
    },
    {
      step: "Delivery",
      description: "Presenting findings, recommendations, and supporting materials",
      duration: "1-2 weeks"
    }
  ];

  return (
    <section id="consulting" className="py-20 relative">
      <div className="container mx-auto px-4">
        {/* Section header */}
        <div className="text-center mb-16">
          <Badge className="mb-4 text-neon-secondary border-neon-secondary/30">Consulting Services</Badge>
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="text-neon-secondary">Strategic</span>
            <br />
            <span className="gradient-secondary bg-clip-text text-transparent">Consulting</span>
          </h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Expert consulting services for development agencies, NGOs, and social enterprises 
            looking to enhance their impact through strategic innovation and digital transformation.
          </p>
        </div>

        {/* Services grid */}
        <div className="grid lg:grid-cols-2 gap-8 mb-16">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="glass-effect hover-glow p-8 group cursor-pointer"
            >
              <div className="flex items-start space-x-4 mb-6">
                <div className="p-4 rounded-xl bg-neon-secondary/20 group-hover:bg-neon-secondary/30 transition-colors">
                  <service.icon className="w-8 h-8 text-neon-secondary" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-neon-secondary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground mb-4">
                    {service.description}
                  </p>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-sm uppercase tracking-wider">Key Features:</h4>
                <div className="grid gap-2">
                  {service.features.map((feature, idx) => (
                    <div key={idx} className="flex items-center space-x-3">
                      <CheckCircle className="w-4 h-4 text-neon-primary flex-shrink-0" />
                      <span className="text-sm">{feature}</span>
                    </div>
                  ))}
                </div>
                
                <div className="pt-4 border-t border-border">
                  <p className="text-sm text-muted-foreground mb-3">
                    <strong>Deliverables:</strong> {service.deliverables}
                  </p>
                  <Button size="sm" variant="outline" className="glass-effect hover-glow">
                    Learn More
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Process section */}
        <div className="glass-effect p-8 rounded-2xl mb-16">
          <h3 className="text-3xl font-bold text-center mb-12">Our Consulting Process</h3>
          <div className="grid md:grid-cols-4 gap-6">
            {process.map((step, index) => (
              <div key={index} className="text-center group">
                <div className="relative mb-6">
                  <div className="w-16 h-16 rounded-full gradient-secondary mx-auto flex items-center justify-center text-xl font-bold group-hover:scale-110 transition-transform duration-300">
                    {index + 1}
                  </div>
                  {index < process.length - 1 && (
                    <div className="hidden md:block absolute top-8 left-full w-full h-0.5 bg-gradient-to-r from-neon-secondary to-neon-accent"></div>
                  )}
                </div>
                <h4 className="text-lg font-semibold mb-2 group-hover:text-neon-secondary transition-colors">
                  {step.step}
                </h4>
                <p className="text-muted-foreground text-sm mb-2">{step.description}</p>
                <Badge variant="secondary" className="text-xs">
                  {step.duration}
                </Badge>
              </div>
            ))}
          </div>
        </div>

        {/* CTA section */}
        <div className="text-center space-y-6">
          <div className="grid md:grid-cols-2 gap-4 max-w-md mx-auto">
            <Button className="gradient-secondary hover-glow">
              <Calendar className="w-4 h-4 mr-2" />
              Book Consultation
            </Button>
            <Button variant="outline" className="glass-effect hover-glow">
              <Download className="w-4 h-4 mr-2" />
              Download Brief
            </Button>
          </div>
          
          {/* Testimonial */}
          <div className="max-w-3xl mx-auto mt-12">
            <Card className="glass-effect p-8">
              <blockquote className="text-lg italic text-center mb-4">
                "ALTINNOVA's strategic guidance helped us redesign our country program, 
                resulting in 40% improved efficiency and significantly better community outcomes."
              </blockquote>
              <div className="text-center">
                <p className="font-semibold">Dr. Sarah Chen</p>
                <p className="text-muted-foreground text-sm">Program Director, Global Development Initiative</p>
              </div>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Consulting;