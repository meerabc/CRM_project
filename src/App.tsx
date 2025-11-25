import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import { lazy, Suspense } from "react";
import DashboardLayout from "./components/layout/DashboardLayout";
import Dashboard from "./pages/Dashboard";
import Projects from "./pages/Projects";
import Pipelines from "./pages/Pipelines";
import Clients from "./pages/Clients";
import Activities from "./pages/Activities";
import Analytics from "./pages/Analytics";
import Users from "./pages/Users";
import Commissions from "./pages/Commissions";
import AgentsCommissions from "./modules/commissions/pages/AgentsCommissions";
import ProjectsCommissions from "./modules/commissions/pages/ProjectsCommissions";
import PayoutsPage from "./modules/commissions/pages/PayoutsPage";
import SitesOverview from "./pages/SitesOverview";
import SiteDetail from "./pages/SiteDetail";
import ProjectWizardPage from "./modules/projects/pages/ProjectWizardPage";
import Settings from "./pages/Settings";
import NotFound from "./pages/NotFound";
import { Skeleton } from "./components/ui/skeleton";
import SocialCalendar from "./pages/marketing/SocialCalendar";
import EmailCampaigns from "./pages/marketing/EmailCampaigns";
import Funnels from "./pages/marketing/Funnels";
import FunnelBuilder from "./pages/marketing/FunnelBuilder";
import WebsitesLanding from "./pages/marketing/WebsitesLanding";
import PageBuilder from "./pages/marketing/PageBuilder";
import AIAgents from "./pages/marketing/AIAgents";
import AgentEditor from "./pages/marketing/AgentEditor";
import Automations from "./pages/marketing/Automations";
import AutomationBuilder from "./pages/marketing/AutomationBuilder";
import MarketingAnalytics from "./pages/marketing/MarketingAnalytics";
import Treasury from "./pages/economics/Treasury";
import MovementsHub from "./pages/economics/MovementsHub";
import FixedCosts from "./pages/economics/FixedCosts";
import Loans from "./pages/economics/Loans";
import CompanyKPIs from "./pages/economics/CompanyKPIs";
import HRProductivity from "./pages/economics/HRProductivity";
import ManagementControl from "./pages/economics/ManagementControl";
import SettingsTaxonomy from "./pages/economics/SettingsTaxonomy";
import Landing from "./pages/Landing";
import DemoLogin from "./pages/DemoLogin";
import Auth from "./pages/Auth";

// Lazy load detail pages for better performance
const ProjectDetailPage = lazy(() => import("./pages/ProjectDetailPage"));
const UnitDetailPage = lazy(() => import("./pages/UnitDetailPage"));
const ProjectCreatePage = lazy(() => import("./modules/projects/pages/ProjectCreatePage"));
const ProjectEditPage = lazy(() => import("./modules/projects/pages/ProjectEditPage"));
const CapitolatiPage = lazy(() => import("./modules/settings/pages/CapitolatiPage"));
const ProjectAnalyticsPage = lazy(() => import("./modules/analytics/pages/ProjectAnalyticsPage"));
const UnitAnalyticsPage = lazy(() => import("./modules/analytics/pages/UnitAnalyticsPage"));

const queryClient = new QueryClient();

// Loading fallback for lazy-loaded pages
const PageLoader = () => (
  <div className="space-y-6">
    <Skeleton className="h-8 w-96" />
    <Skeleton className="h-[600px]" />
  </div>
);

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<Landing />} />
          <Route path="/demo-login" element={<DemoLogin />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/signup" element={<Auth />} />
          
          {/* CRM Routes - Wrapped by DashboardLayout */}
          <Route element={<DashboardLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/projects" element={<Projects />} />
            <Route
              path="/projects/new"
              element={
                <Suspense fallback={<PageLoader />}>
                  <ProjectCreatePage />
                </Suspense>
              }
            />
            <Route
              path="/projects/:projectId/edit"
              element={
                <Suspense fallback={<PageLoader />}>
                  <ProjectEditPage />
                </Suspense>
              }
            />
            <Route
              path="/projects/:projectId/details"
              element={
                <Suspense fallback={<PageLoader />}>
                  <ProjectDetailPage />
                </Suspense>
              }
            />
            <Route
              path="/projects/:projectId/units/:unitId"
              element={
                <Suspense fallback={<PageLoader />}>
                  <UnitDetailPage />
                </Suspense>
              }
            />
            <Route path="/pipelines" element={<Pipelines />} />
            <Route path="/clients" element={<Clients />} />
            <Route path="/activities" element={<Activities />} />
            <Route path="/analytics" element={<Analytics />} />
            <Route path="/users" element={<Users />} />
            <Route
              path="/analytics/projects/:projectId"
              element={
                <Suspense fallback={<PageLoader />}>
                  <ProjectAnalyticsPage />
                </Suspense>
              }
            />
            <Route
              path="/analytics/projects/:projectId/units/:unitId"
              element={
                <Suspense fallback={<PageLoader />}>
                  <UnitAnalyticsPage />
                </Suspense>
              }
            />
            <Route path="/commissions" element={<Commissions />} />
            <Route path="/commissions/agents" element={<AgentsCommissions />} />
            <Route path="/commissions/projects" element={<ProjectsCommissions />} />
            <Route path="/commissions/payouts" element={<PayoutsPage />} />
            <Route path="/construction/sites" element={<SitesOverview />} />
            <Route path="/construction/sites/:id" element={<SiteDetail />} />
            <Route path="/construction/projects/new" element={<ProjectWizardPage />} />
            <Route path="/marketing/social-calendar" element={<SocialCalendar />} />
            <Route path="/marketing/email-campaigns" element={<EmailCampaigns />} />
            <Route path="/marketing/funnels" element={<Funnels />} />
            <Route path="/marketing/funnels/builder/:funnelId" element={<FunnelBuilder />} />
            <Route path="/marketing/websites-landing" element={<WebsitesLanding />} />
            <Route path="/marketing/websites-landing/builder/:pageId" element={<PageBuilder />} />
            <Route path="/marketing/ai-agents" element={<AIAgents />} />
            <Route path="/marketing/ai-agents/:agentId" element={<AgentEditor />} />
            <Route path="/marketing/automations" element={<Automations />} />
            <Route path="/marketing/automations/builder/:automationId" element={<AutomationBuilder />} />
            <Route path="/marketing/analytics" element={<MarketingAnalytics />} />
            <Route path="/economics/treasury" element={<Treasury />} />
            <Route path="/economics/movements" element={<MovementsHub />} />
            <Route path="/economics/fixed-costs" element={<FixedCosts />} />
            <Route path="/economics/loans" element={<Loans />} />
            <Route path="/economics/company-kpis" element={<CompanyKPIs />} />
            <Route path="/economics/hr-productivity" element={<HRProductivity />} />
            <Route path="/economics/management-control" element={<ManagementControl />} />
            <Route path="/economics/settings" element={<SettingsTaxonomy />} />
            <Route path="/settings" element={<Settings />} />
            <Route
              path="/settings/capitolati"
              element={
                <Suspense fallback={<PageLoader />}>
                  <CapitolatiPage />
                </Suspense>
              }
            />
          </Route>
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
