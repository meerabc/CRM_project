import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Plus, Mail, Phone, LayoutGrid, LayoutList } from "lucide-react";
import { useState, useEffect } from "react";
import { Client } from "@/types/client";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { NewClientModal } from "@/components/client/NewClientModal";
import { ClientDrawer } from "@/components/client/ClientDrawer";
import { ClientsTable } from "@/components/client/ClientsTable";
import { projectService } from "@/services/projectService";

const mockClients: Client[] = [
  {
    id: "1",
    name: "Sarah Johnson",
    email: "sarah.j@email.com",
    phone: "555-123-4567",
    phoneCountryCode: "+1",
    status: "active",
    projectId: "1",
    projectName: "Sunset Heights",
    avatar: "https://avatar.vercel.sh/sarah",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Michael Chen",
    email: "michael.c@email.com",
    phone: "555-234-5678",
    phoneCountryCode: "+1",
    status: "active",
    projectId: "2",
    projectName: "Villa Royale",
    avatar: "https://avatar.vercel.sh/michael",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    email: "emily.r@email.com",
    phone: "555-345-6789",
    phoneCountryCode: "+1",
    status: "prospect",
    projectId: "3",
    projectName: "Ocean View",
    avatar: "https://avatar.vercel.sh/emily",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    name: "David Kim",
    email: "david.k@email.com",
    phone: "555-456-7890",
    phoneCountryCode: "+1",
    status: "active",
    projectId: "4",
    projectName: "Downtown Lofts",
    avatar: "https://avatar.vercel.sh/david",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "5",
    name: "Lisa Wang",
    email: "lisa.w@email.com",
    phone: "555-567-8901",
    phoneCountryCode: "+1",
    status: "prospect",
    projectId: "1",
    projectName: "Sunset Heights",
    avatar: "https://avatar.vercel.sh/lisa",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "6",
    name: "James Brown",
    email: "james.b@email.com",
    phone: "555-678-9012",
    phoneCountryCode: "+1",
    status: "inactive",
    projectId: "2",
    projectName: "Villa Royale",
    avatar: "https://avatar.vercel.sh/james",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

export default function Clients() {
  const [clients, setClients] = useState<Client[]>(mockClients);
  const [projects, setProjects] = useState<Array<{ id: string; name: string }>>([]);
  const [projectFilter, setProjectFilter] = useState<string>("all");
  const [viewMode, setViewMode] = useState<"cards" | "table">("cards");
  const [newClientOpen, setNewClientOpen] = useState(false);
  const [selectedClient, setSelectedClient] = useState<Client | null>(null);
  const [drawerOpen, setDrawerOpen] = useState(false);

  useEffect(() => {
    loadProjects();
  }, []);

  const loadProjects = async () => {
    try {
      const data = await projectService.getProjects();
      setProjects(data.map(p => ({ id: p.id, name: p.name })));
    } catch (error) {
      console.error("Failed to load projects:", error);
    }
  };

  const handleClientClick = (client: Client) => {
    setSelectedClient(client);
    setDrawerOpen(true);
  };

  const handleNewClientSuccess = () => {
    // In real app, reload clients from API
    setClients([...clients]);
  };

  const handleUpdateClient = () => {
    // In real app, reload clients from API
    setClients([...clients]);
  };

  const filteredClients = projectFilter === "all" 
    ? clients 
    : clients.filter(c => c.projectId === projectFilter);
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-3xl font-bold text-foreground">Clients</h1>
          <p className="text-muted-foreground mt-1">Manage your client relationships</p>
        </div>
        <Button className="self-end sm:self-auto" onClick={() => setNewClientOpen(true)}>
          <Plus className="mr-2 h-4 w-4" />
          New Client
        </Button>
      </div>

      {/* Filters & View Toggle */}
      <div className="flex flex-col sm:flex-row gap-4 sm:items-center sm:justify-between">
        <div className="flex flex-1 gap-4 items-center">
          <Select value={projectFilter} onValueChange={setProjectFilter}>
            <SelectTrigger className="w-[385px]">
              <SelectValue placeholder="Filter by project" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Projects</SelectItem>
              {projects.map((project) => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <Tabs value={viewMode} onValueChange={(v: any) => setViewMode(v)}>
          <TabsList className='w-full sm:w-auto'>
            <TabsTrigger value="cards" className="gap-2 w-full sm:w-auto">
              <LayoutGrid className="h-4 w-4 mr-2" />
              Cards
            </TabsTrigger>
            <TabsTrigger value="table" className="gap-2 w-full sm:w-auto">
              <LayoutList className="h-4 w-4 mr-2" />
              Table
            </TabsTrigger>
          </TabsList>
        </Tabs>
      </div>

      {/* Cards View */}
      {viewMode === "cards" && (
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filteredClients.map((client) => (
            <Card 
              key={client.id} 
              className="shadow hover:shadow-md transition-shadow cursor-pointer"
              onClick={() => handleClientClick(client)}
            >
              <CardHeader>
                <div className="flex items-center gap-4">
                  <Avatar className="h-12 w-12">
                    <AvatarImage src={client.avatar} alt={client.name} />
                    <AvatarFallback>{client.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
                  </Avatar>
                  <div className="flex-1">
                    <CardTitle className="text-lg">{client.name}</CardTitle>
                    <Badge 
                      variant={
                        client.status === "active" 
                          ? "default" 
                          : client.status === "prospect" 
                          ? "secondary" 
                          : "outline"
                      }
                      className="mt-1"
                    >
                      {client.status}
                    </Badge>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Mail className="mr-2 h-4 w-4" />
                    {client.email}
                  </div>
                  <div className="flex items-center text-sm text-muted-foreground">
                    <Phone className="mr-2 h-4 w-4" />
                    {client.phoneCountryCode} {client.phone}
                  </div>
                </div>

                {client.projectName && (
                  <div className="pt-2 border-t">
                    <p className="text-sm text-muted-foreground">
                      Interested in <span className="font-semibold text-foreground">{client.projectName}</span>
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          ))}
        </div>
      )}

      {/* Table View */}
      {viewMode === "table" && (
        <ClientsTable clients={filteredClients} onClientClick={handleClientClick} />
      )}

      <NewClientModal
        open={newClientOpen}
        onOpenChange={setNewClientOpen}
        onSuccess={handleNewClientSuccess}
        projects={projects}
      />

      <ClientDrawer
        client={selectedClient}
        open={drawerOpen}
        onOpenChange={setDrawerOpen}
        onUpdate={handleUpdateClient}
        projects={projects}
      />
    </div>
  );
}
