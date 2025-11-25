import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Badge } from "@/components/ui/badge";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Client } from "@/types/client";
import { Pencil, Mail, Phone, Save, X } from "lucide-react";
import { toast } from "sonner";

interface ClientDrawerProps {
  client: Client | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdate: () => void;
  projects: Array<{ id: string; name: string }>;
}

const countryCodes = [
  { code: "+1", country: "US/CA" },
  { code: "+39", country: "IT" },
  { code: "+33", country: "FR" },
  { code: "+44", country: "UK" },
  { code: "+49", country: "DE" },
  { code: "+34", country: "ES" },
];

export function ClientDrawer({ client, open, onOpenChange, onUpdate, projects }: ClientDrawerProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [formData, setFormData] = useState<Partial<Client>>({});

  useEffect(() => {
    if (client) {
      setFormData(client);
      setIsEditing(false);
    }
  }, [client]);

  if (!client) return null;

  const handleSave = () => {
    // Mock save - in real app would call API
    toast.success("Client updated successfully");
    setIsEditing(false);
    onUpdate();
  };

  const handleCancel = () => {
    setFormData(client);
    setIsEditing(false);
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle>Client Details</SheetTitle>
            {!isEditing ? (
              <Button size="sm" variant="outline" onClick={() => setIsEditing(true)}>
                <Pencil className="h-4 w-4 mr-2" />
                Edit
              </Button>
            ) : (
              <div className="flex gap-2">
                <Button size="sm" variant="outline" onClick={handleCancel}>
                  <X className="h-4 w-4 mr-2" />
                  Cancel
                </Button>
                <Button size="sm" onClick={handleSave}>
                  <Save className="h-4 w-4 mr-2" />
                  Save
                </Button>
              </div>
            )}
          </div>
        </SheetHeader>

        <div className="space-y-6 mt-6">
          {/* Avatar & Name */}
          <div className="flex items-center gap-4">
            <Avatar className="h-16 w-16">
              <AvatarImage src={client.avatar} alt={client.name} />
              <AvatarFallback>{client.name.split(" ").map(n => n[0]).join("")}</AvatarFallback>
            </Avatar>
            {!isEditing ? (
              <div>
                <h3 className="text-xl font-semibold">{client.name}</h3>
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
            ) : (
              <div className="flex-1 space-y-2">
                <Input
                  value={formData.name || ""}
                  onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  placeholder="Name"
                />
                <Select
                  value={formData.status || "prospect"}
                  onValueChange={(value: any) => setFormData({ ...formData, status: value })}
                >
                  <SelectTrigger>
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="prospect">Prospect</SelectItem>
                    <SelectItem value="active">Active</SelectItem>
                    <SelectItem value="inactive">Inactive</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            )}
          </div>

          {/* Contact Information */}
          <div className="space-y-4">
            <h4 className="font-medium text-sm text-muted-foreground">Contact Information</h4>
            
            <div>
              <Label>Email</Label>
              {!isEditing ? (
                <div className="flex items-center gap-2 text-sm mt-1">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span>{client.email}</span>
                </div>
              ) : (
                <Input
                  type="email"
                  value={formData.email || ""}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="mt-1"
                />
              )}
            </div>

            <div>
              <Label>Phone</Label>
              {!isEditing ? (
                <div className="flex items-center gap-2 text-sm mt-1">
                  <Phone className="h-4 w-4 text-muted-foreground" />
                  <span>{client.phoneCountryCode} {client.phone}</span>
                </div>
              ) : (
                <div className="flex gap-2 mt-1">
                  <Select
                    value={formData.phoneCountryCode || "+1"}
                    onValueChange={(value) => setFormData({ ...formData, phoneCountryCode: value })}
                  >
                    <SelectTrigger className="w-[120px]">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {countryCodes.map((cc) => (
                        <SelectItem key={cc.code} value={cc.code}>
                          {cc.code} ({cc.country})
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                  <Input
                    value={formData.phone || ""}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                    className="flex-1"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Project Association */}
          <div>
            <Label>Interested in Project</Label>
            {!isEditing ? (
              <div className="text-sm mt-1">
                {client.projectName ? (
                  <Badge variant="outline">{client.projectName}</Badge>
                ) : (
                  <span className="text-muted-foreground">No project assigned</span>
                )}
              </div>
            ) : (
              <Select
                value={formData.projectId || ""}
                onValueChange={(value) => {
                  const project = projects.find(p => p.id === value);
                  setFormData({ 
                    ...formData, 
                    projectId: value || undefined,
                    projectName: project?.name 
                  });
                }}
              >
                <SelectTrigger className="mt-1">
                  <SelectValue placeholder="Select a project" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="">None</SelectItem>
                  {projects.map((project) => (
                    <SelectItem key={project.id} value={project.id}>
                      {project.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            )}
          </div>

          {/* Notes */}
          <div>
            <Label>Notes</Label>
            {!isEditing ? (
              <div className="text-sm mt-1 text-muted-foreground">
                {client.notes || "No notes"}
              </div>
            ) : (
              <Textarea
                value={formData.notes || ""}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                rows={4}
                className="mt-1"
              />
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
