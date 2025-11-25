import { Building2, Users, Megaphone, DollarSign, Crown } from "lucide-react";
import { Card } from "@/components/ui/card";
import { useNavigate } from "react-router-dom";

const DemoLogin = () => {
  const navigate = useNavigate();

  const roles = [
    {
      id: "operations",
      icon: Building2,
      title: "Operations Manager",
      subtitle: "Construction Management Experience",
      description: "Access project tracking, site supervision, and handover processes",
      redirectTo: "/construction/sites",
    },
    {
      id: "sales",
      icon: Users,
      title: "Sales & Agency Manager",
      subtitle: "Sales CRM Experience",
      description: "Manage leads, pipelines, opportunities, and client relationships",
      redirectTo: "/pipelines",
    },
    {
      id: "marketing",
      icon: Megaphone,
      title: "Marketing & AI Manager",
      subtitle: "Marketing & Automation Experience",
      description: "Create campaigns, AI agents, landing pages, and automation workflows",
      redirectTo: "/marketing/social-calendar",
    },
    {
      id: "cfo",
      icon: DollarSign,
      title: "CFO / Finance Manager",
      subtitle: "Company Economics Experience",
      description: "View KPIs, treasury, portfolio metrics, and financial analytics",
      redirectTo: "/economics/company-kpis",
    },
    {
      id: "admin",
      icon: Crown,
      title: "Full Admin",
      subtitle: "Complete Product Experience",
      description: "Access all modules with unrestricted visibility",
      redirectTo: "/dashboard",
    },
  ];

  const handleRoleSelect = (role: typeof roles[0]) => {
    // Store demo role in localStorage for navigation filtering
    localStorage.setItem("demoRole", role.id);
    navigate(role.redirectTo);
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-4">
      <div className="w-full max-w-5xl mx-auto space-y-12">
        {/* Header */}
        <div className="text-center space-y-4">
          <h1 className="text-4xl lg:text-5xl font-bold text-foreground">
            Choose Your Demo Experience
          </h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore the platform as different roles used in real estate development.
          </p>
        </div>

        {/* Role Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {roles.map((role) => (
            <Card
              key={role.id}
              className="p-6 cursor-pointer bg-card border-border hover:border-primary hover:shadow-xl transition-all duration-300 group"
              onClick={() => handleRoleSelect(role)}
            >
              <div className="space-y-4">
                {/* Icon */}
                <div className="w-14 h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <role.icon className="h-7 w-7" />
                </div>

                {/* Content */}
                <div className="space-y-2">
                  <h3 className="text-xl font-semibold text-foreground">
                    {role.title}
                  </h3>
                  <p className="text-sm font-medium text-primary">
                    {role.subtitle}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    {role.description}
                  </p>
                </div>
              </div>
            </Card>
          ))}
        </div>

        {/* Back Link */}
        <div className="text-center">
          <button
            onClick={() => navigate("/")}
            className="text-muted-foreground hover:text-foreground transition-colors text-sm"
          >
            ← Back to Landing Page
          </button>
        </div>
      </div>
    </div>
  );
};

export default DemoLogin;
