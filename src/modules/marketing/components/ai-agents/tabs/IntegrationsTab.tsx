import { Workflow, Globe, Users, Bell, Mail, MessageSquare } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";

export default function IntegrationsTab() {
  return (
    <div className="space-y-6">
      {/* Funnels */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Workflow className="h-5 w-5 text-primary" />
            <CardTitle>Connect to Funnels</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Select Funnel</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Choose a funnel" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="lead-gen">Lead Generation Funnel</SelectItem>
                <SelectItem value="qualification">Qualification Funnel</SelectItem>
                <SelectItem value="nurture">Nurture Sequence</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline" className="w-full">
            Add Funnel Connection
          </Button>
        </CardContent>
      </Card>

      {/* Landing Pages */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Globe className="h-5 w-5 text-primary" />
            <CardTitle>Connect to Landing Pages</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Select Landing Page</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Choose a page" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="vista">Vista Towers Landing</SelectItem>
                <SelectItem value="riverside">Riverside Lofts</SelectItem>
                <SelectItem value="garden">Garden City</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button variant="outline" className="w-full">
            Add Page Connection
          </Button>
        </CardContent>
      </Card>

      {/* Sales Pipeline */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Users className="h-5 w-5 text-primary" />
            <CardTitle>Send Leads to Sales Pipeline</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label>Pipeline</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Choose pipeline" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="sales">Sales Pipeline</SelectItem>
                <SelectItem value="rental">Rental Pipeline</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label>Stage</Label>
            <Select>
              <SelectTrigger>
                <SelectValue placeholder="Choose stage" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="new">New Lead</SelectItem>
                <SelectItem value="contacted">First Contact</SelectItem>
                <SelectItem value="qualified">Qualified</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Notifications */}
      <Card>
        <CardHeader>
          <div className="flex items-center gap-3">
            <Bell className="h-5 w-5 text-primary" />
            <CardTitle>Notifications</CardTitle>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label htmlFor="email-summary">Email Summary</Label>
                <p className="text-xs text-muted-foreground">
                  Daily conversation summaries
                </p>
              </div>
            </div>
            <Switch id="email-summary" defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <MessageSquare className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label htmlFor="whatsapp">WhatsApp Alert</Label>
                <p className="text-xs text-muted-foreground">
                  New lead notifications
                </p>
              </div>
            </div>
            <Switch id="whatsapp" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="slack">Slack Webhook URL</Label>
            <Input
              id="slack"
              placeholder="https://hooks.slack.com/services/..."
            />
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
