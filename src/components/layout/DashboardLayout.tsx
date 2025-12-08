import { useState } from "react";
import { Outlet, Link, useLocation } from "react-router-dom";
import { 
  LayoutDashboard, 
  Building2, 
  GitBranch, 
  Users, 
  Activity, 
  BarChart3, 
  Settings,
  Menu,
  X,
  Bell,
  Search,
  Coins,
  ShoppingCart,
  HardHat,
  Hammer,
  FileText,
  ClipboardCheck,
  DollarSign,
  Scale,
  ChevronDown,
  ChevronRight,
  Megaphone,
  Calendar,
  Mail,
  Globe,
  Bot,
  Workflow,
  TrendingUp
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Input } from "@/components/ui/input";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";

type NavSection = {
  name: string;
  icon: any;
  items: Array<{ name: string; href: string; icon: any }>;
};

const navigationSections: NavSection[] = [
  {
    name: "Construction Management",
    icon: HardHat,
    items: [
      { name: "Sites Overview", href: "/construction/sites", icon: Building2 },
    ],
  },
  {
    name: "Marketing & Automation",
    icon: Megaphone,
    items: [
      { name: "Marketing Analytics", href: "/marketing/analytics", icon: TrendingUp },
      { name: "Social Calendar", href: "/marketing/social-calendar", icon: Calendar },
      { name: "Email Campaigns", href: "/marketing/email-campaigns", icon: Mail },
      { name: "Funnels", href: "/marketing/funnels", icon: GitBranch },
      { name: "Websites & Landing Pages", href: "/marketing/websites-landing", icon: Globe },
      { name: "AI Agents", href: "/marketing/ai-agents", icon: Bot },
      { name: "Automations", href: "/marketing/automations", icon: Workflow },
    ],
  },
  {
    name: "Sales",
    icon: ShoppingCart,
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
      { name: "Projects", href: "/projects", icon: Building2 },
      { name: "Pipelines", href: "/pipelines", icon: GitBranch },
      { name: "Clients", href: "/clients", icon: Users },
      { name: "Activities", href: "/activities", icon: Activity },
      { name: "Analytics", href: "/analytics", icon: BarChart3 },
      { name: "Commissions", href: "/commissions", icon: Coins },
      { name: "Users", href: "/users", icon: Users },
    ],
  },
  {
    name: "Company Economics",
    icon: DollarSign,
    items: [
      { name: "Treasury & Cashflow", href: "/economics/treasury", icon: DollarSign },
      { name: "Movements Hub", href: "/economics/movements", icon: Activity },
      { name: "Fixed Costs & Overheads", href: "/economics/fixed-costs", icon: Building2 },
      { name: "Loans & Financing", href: "/economics/loans", icon: Scale },
      { name: "Company KPIs", href: "/economics/company-kpis", icon: BarChart3 },
      { name: "HR & Productivity", href: "/economics/hr-productivity", icon: Users },
      { name: "Management Control & P&L View", href: "/economics/management-control", icon: BarChart3 },
      { name: "Settings & Taxonomy", href: "/economics/settings", icon: Settings },
    ],
  },
];

const standaloneNavItems = [
  { name: "Settings", href: "/settings", icon: Settings },
];

// Filter navigation based on demo role
const getFilteredNavigation = (demoRole: string | null) => {
  if (!demoRole || demoRole === "admin") {
    return navigationSections; // Full access
  }

  const roleMapping: Record<string, string[]> = {
    operations: ["Construction Management"],
    sales: ["Sales"],
    marketing: ["Marketing & Automation"],
    cfo: ["Company Economics"],
  };

  const allowedSections = roleMapping[demoRole] || [];
  return navigationSections.filter(section => allowedSections.includes(section.name));
};

export default function DashboardLayout() {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [openSections, setOpenSections] = useState<Record<string, boolean>>({
    "Construction Management": true, // Construction Management section open by default
  });
  const location = useLocation();
  
  // Get demo role from localStorage
  const demoRole = localStorage.getItem("demoRole");
  const filteredNavigation = getFilteredNavigation(demoRole);

  const toggleSection = (sectionName: string) => {
    setOpenSections((prev) => ({ ...prev, [sectionName]: !prev[sectionName] }));
  };

  return (
    <div className="min-h-screen flex w-full bg-background">
      {/* Sidebar for desktop */}
      <aside className="hidden lg:flex lg:flex-col lg:w-64 lg:fixed lg:inset-y-0 bg-sidebar overflow-hidden">
        <div className="flex items-center justify-center h-16 px-6 border-b border-sidebar-border flex-shrink-0">
          <Building2 className="h-8 w-8 text-sidebar-primary" />
          <span className="ml-2 text-xl font-semibold text-sidebar-foreground">RE CRM</span>
        </div>
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto min-h-0">
          {filteredNavigation.map((section) => (
            <Collapsible
              key={section.name}
              open={openSections[section.name]}
              onOpenChange={() => toggleSection(section.name)}
            >
              <CollapsibleTrigger className="flex items-center w-full px-4 py-2 text-sm font-semibold text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-lg transition-colors">
                <section.icon className="h-5 w-5 mr-3" />
                <span className="flex-1 text-left">{section.name}</span>
                {openSections[section.name] ? (
                  <ChevronDown className="h-4 w-4" />
                ) : (
                  <ChevronRight className="h-4 w-4" />
                )}
              </CollapsibleTrigger>
              <CollapsibleContent className="mt-1 space-y-1">
                {section.items.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      className={`
                        flex items-center pl-12 pr-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ease-in-out
                        ${
                          isActive
                            ? "bg-sidebar-accent/80 text-sidebar-primary border-l-[3px] border-sidebar-primary"
                            : "text-sidebar-foreground hover:bg-sidebar-accent/50 border-l-[3px] border-transparent"
                        }
                      `}
                    >
                      <item.icon className="h-4 w-4 mr-3" />
                      {item.name}
                    </Link>
                  );
                })}
              </CollapsibleContent>
            </Collapsible>
          ))}
          
          <div className="pt-2 space-y-1">
            {standaloneNavItems.map((item) => {
              const isActive = location.pathname === item.href;
              return (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`
                    flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ease-in-out
                    ${
                      isActive
                        ? "bg-sidebar-accent/80 text-sidebar-primary border-l-[3px] border-sidebar-primary"
                        : "text-sidebar-foreground hover:bg-sidebar-accent/50 border-l-[3px] border-transparent"
                    }
                  `}
                >
                  <item.icon className="h-5 w-5 mr-3" />
                  {item.name}
                </Link>
              );
            })}
          </div>
        </nav>
        <div className="p-4 border-t border-sidebar-border space-y-3 flex-shrink-0">
          {demoRole && (
            <Button
              variant="outline"
              size="sm"
              className="w-full"
              onClick={() => {
                localStorage.removeItem("demoRole");
                window.location.href = "/";
              }}
            >
              Exit Demo
            </Button>
          )}
          <div className="flex items-center">
            <Avatar className="h-9 w-9">
              <AvatarImage src="https://avatar.vercel.sh/user" alt="User" />
              <AvatarFallback>JD</AvatarFallback>
            </Avatar>
            <div className="ml-3">
              <p className="text-sm font-medium text-sidebar-foreground">John Doe</p>
              <p className="text-xs text-sidebar-foreground/70">Agent</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Mobile sidebar */}
      {sidebarOpen && (
        <>
          <div
            className="fixed inset-0 bg-black/50 z-40 lg:hidden"
            onClick={() => setSidebarOpen(false)}
          />
          <aside className="fixed inset-y-0 left-0 w-64 bg-sidebar z-50 lg:hidden flex flex-col overflow-hidden">
            <div className="flex items-center justify-between h-16 px-6 border-b border-sidebar-border flex-shrink-0">
              <div className="flex items-center">
                <Building2 className="h-8 w-8 text-sidebar-primary" />
                <span className="ml-2 text-xl font-semibold text-sidebar-foreground">RE CRM</span>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={() => setSidebarOpen(false)}
                className="text-sidebar-foreground"
              >
                <X className="h-6 w-6" />
              </Button>
            </div>
            <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto min-h-0">
              {filteredNavigation.map((section) => (
                <Collapsible
                  key={section.name}
                  open={openSections[section.name]}
                  onOpenChange={() => toggleSection(section.name)}
                >
                  <CollapsibleTrigger className="flex items-center w-full px-4 py-2 text-sm font-semibold text-sidebar-foreground hover:bg-sidebar-accent/50 rounded-lg transition-colors">
                    <section.icon className="h-5 w-5 mr-3" />
                    <span className="flex-1 text-left">{section.name}</span>
                    {openSections[section.name] ? (
                      <ChevronDown className="h-4 w-4" />
                    ) : (
                      <ChevronRight className="h-4 w-4" />
                    )}
                  </CollapsibleTrigger>
                  <CollapsibleContent className="mt-1 space-y-1">
                    {section.items.map((item) => {
                      const isActive = location.pathname === item.href;
                      return (
                        <Link
                          key={item.name}
                          to={item.href}
                          onClick={() => setSidebarOpen(false)}
                          className={`
                            flex items-center pl-12 pr-4 py-2 text-sm font-medium rounded-lg transition-all duration-200 ease-in-out
                            ${
                              isActive
                                ? "bg-sidebar-accent/80 text-sidebar-primary border-l-[3px] border-sidebar-primary"
                                : "text-sidebar-foreground hover:bg-sidebar-accent/50 border-l-[3px] border-transparent"
                            }
                          `}
                        >
                          <item.icon className="h-4 w-4 mr-3" />
                          {item.name}
                        </Link>
                      );
                    })}
                  </CollapsibleContent>
                </Collapsible>
              ))}
              
              <div className="pt-2 space-y-1">
                {standaloneNavItems.map((item) => {
                  const isActive = location.pathname === item.href;
                  return (
                    <Link
                      key={item.name}
                      to={item.href}
                      onClick={() => setSidebarOpen(false)}
                      className={`
                        flex items-center px-4 py-3 text-sm font-medium rounded-lg transition-all duration-200 ease-in-out
                        ${
                          isActive
                            ? "bg-sidebar-accent/80 text-sidebar-primary border-l-[3px] border-sidebar-primary"
                            : "text-sidebar-foreground hover:bg-sidebar-accent/50 border-l-[3px] border-transparent"
                        }
                      `}
                    >
                      <item.icon className="h-5 w-5 mr-3" />
                      {item.name}
                    </Link>
                  );
                })}
              </div>
            </nav>
            <div className="p-4 border-t border-sidebar-border space-y-3 flex-shrink-0">
              {demoRole && (
                <Button
                  variant="outline"
                  size="sm"
                  className="w-full"
                  onClick={() => {
                    localStorage.removeItem("demoRole");
                    window.location.href = "/";
                  }}
                >
                  Exit Demo
                </Button>
              )}
            </div>
          </aside>
        </>
      )}

      {/* Main content area */}
      <div className="flex-1 lg:pl-64 min-w-0 overflow-hidden">
        {/* Top navigation */}
        <header className="sticky top-0 z-30 flex h-16 items-center gap-4 border-b bg-card px-4 shadow-sm lg:px-6 min-w-0">
          <Button
            variant="ghost"
            size="icon"
            className="lg:hidden shrink-0"
            onClick={() => setSidebarOpen(true)}
          >
            <Menu className="h-6 w-6" />
          </Button>
          
          <div className="flex-1 flex items-center gap-4 min-w-0">
            <div className="relative flex-1 max-w-md min-w-0">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                type="search"
                placeholder="Search..."
                className="pl-9 w-full"
              />
            </div>
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative">
                  <Bell className="h-5 w-5" />
                  <span className="absolute top-1 right-1 h-2 w-2 rounded-full bg-accent" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80 bg-popover">
                <DropdownMenuLabel>Notifications</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium">New client added</p>
                    <p className="text-xs text-muted-foreground">John Smith was added to Project Alpha</p>
                  </div>
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <div className="flex flex-col gap-1">
                    <p className="text-sm font-medium">Pipeline updated</p>
                    <p className="text-xs text-muted-foreground">Sales pipeline moved to negotiation stage</p>
                  </div>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="ghost" className="relative h-9 w-9 rounded-full">
                  <Avatar className="h-9 w-9">
                    <AvatarImage src="https://avatar.vercel.sh/user" alt="User" />
                    <AvatarFallback>JD</AvatarFallback>
                  </Avatar>
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 bg-popover">
                <DropdownMenuLabel>
                  <div className="flex flex-col space-y-1">
                    <p className="text-sm font-medium">John Doe</p>
                    <p className="text-xs text-muted-foreground">john@example.com</p>
                  </div>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Profile</DropdownMenuItem>
                <DropdownMenuItem>Settings</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem>Log out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        {/* Page content */}
        <main className="flex-1 p-4 lg:p-6 min-w-0 overflow-x-hidden">
          <div className="w-full max-w-full min-w-0 break-words">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}
