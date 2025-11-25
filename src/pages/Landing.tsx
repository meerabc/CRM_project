import { Building2, BarChart3, Megaphone, DollarSign, ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";
import heroBackground from "@/assets/hero-background.jpg";
import constructionScreenshot from "@/assets/screenshots/construction-sites.jpg";
import salesScreenshot from "@/assets/screenshots/sales-pipeline.jpg";
import marketingScreenshot from "@/assets/screenshots/marketing-automations.jpg";
import financialScreenshot from "@/assets/screenshots/financial-dashboard.jpg";

const Landing = () => {
  const navigate = useNavigate();

  const features = [
    {
      icon: Building2,
      title: "Construction Management",
      description: "Track projects, phases, site supervision, and handover processes with complete transparency.",
      screenshot: constructionScreenshot,
    },
    {
      icon: BarChart3,
      title: "Sales CRM",
      description: "Manage leads, opportunities, pipelines, and close deals faster with intelligent automation.",
      screenshot: salesScreenshot,
    },
    {
      icon: Megaphone,
      title: "Marketing & Automation",
      description: "Create campaigns, landing pages, AI agents, and automated workflows to drive conversions.",
      screenshot: marketingScreenshot,
    },
    {
      icon: DollarSign,
      title: "Financial Control & CFO Dashboard",
      description: "Real-time economics, treasury management, KPIs, and productivity metrics in one place.",
      screenshot: financialScreenshot,
    },
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section with Background */}
      <div 
        className="relative overflow-hidden"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundRepeat: 'no-repeat'
        }}
      >
        {/* Overlay for text readability */}
        <div className="absolute inset-0 bg-background/80 backdrop-blur-sm"></div>
        
        <div className="relative container mx-auto px-4 py-20 lg:py-32">
          <div className="max-w-4xl mx-auto text-center space-y-8">
            <h1 className="text-5xl lg:text-7xl font-bold text-foreground leading-tight">
              A unified CRM for
              <span className="block text-primary mt-2">Real Estate Developers</span>
            </h1>
            
            <p className="text-xl lg:text-2xl text-muted-foreground max-w-3xl mx-auto">
              Construction, Sales, Marketing, Finance, and AI Automation in one platform. 
              Built for developers who demand excellence.
            </p>

            <Button 
              size="lg" 
              className="h-14 px-8 text-lg mt-8"
              onClick={() => navigate("/demo-login")}
            >
              Explore the Product Demo
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </div>
        </div>
      </div>

      {/* Features Grid */}
      <div className="container mx-auto px-4 pb-32 pt-[2vh]">
        <div className="grid md:grid-cols-2 gap-6 max-w-6xl mx-auto">
          {features.map((feature, index) => (
            <Card 
              key={index}
              className="p-8 bg-card border-border hover:border-primary/50 transition-all duration-300 hover:shadow-lg group"
            >
              <div className="flex items-start gap-4 mb-6">
                <div className="p-3 rounded-full bg-primary/10 text-primary">
                  <feature.icon className="h-6 w-6" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {feature.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {feature.description}
                  </p>
                </div>
              </div>
              <div className="mt-6 rounded-lg overflow-hidden border border-border/50 shadow-sm group-hover:shadow-md transition-shadow">
                <img 
                  src={feature.screenshot} 
                  alt={`${feature.title} interface preview`}
                  className="w-full h-auto object-cover"
                />
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Landing;
