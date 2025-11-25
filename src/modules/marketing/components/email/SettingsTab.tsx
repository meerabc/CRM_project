import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { CheckCircle2, XCircle } from "lucide-react";

export default function SettingsTab() {
  return (
    <div className="space-y-6 max-w-3xl">
      {/* Sender Information */}
      <Card>
        <CardHeader>
          <CardTitle>Sender Information</CardTitle>
          <CardDescription>
            Configure default sender details for your email campaigns
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="senderName">Default Sender Name</Label>
              <Input id="senderName" placeholder="Your Company Name" defaultValue="RE CRM" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="senderEmail">Default Sender Email</Label>
              <Input
                id="senderEmail"
                type="email"
                placeholder="hello@yourcompany.com"
                defaultValue="info@recrm.com"
              />
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="replyTo">Reply-To Email</Label>
            <Input
              id="replyTo"
              type="email"
              placeholder="support@yourcompany.com"
              defaultValue="support@recrm.com"
            />
          </div>
        </CardContent>
      </Card>

      {/* Email Footer */}
      <Card>
        <CardHeader>
          <CardTitle>Email Footer & Unsubscribe</CardTitle>
          <CardDescription>
            Add footer content and unsubscribe information
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="footer">Email Footer Text</Label>
            <Textarea
              id="footer"
              rows={4}
              placeholder="Add your company address, social links, and legal information"
              defaultValue="RE CRM - Real Estate Management&#10;Via Roma 123, 20100 Milano, Italy&#10;&#10;You are receiving this email because you signed up on our website."
            />
          </div>
        </CardContent>
      </Card>

      {/* Branding */}
      <Card>
        <CardHeader>
          <CardTitle>Branding</CardTitle>
          <CardDescription>Customize the look and feel of your emails</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="logo">Company Logo URL</Label>
            <Input
              id="logo"
              type="url"
              placeholder="https://yourcompany.com/logo.png"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="primaryColor">Primary Color</Label>
              <div className="flex gap-2">
                <Input
                  id="primaryColor"
                  type="color"
                  defaultValue="#1E1E1E"
                  className="w-16 h-10 p-1"
                />
                <Input defaultValue="#1E1E1E" className="flex-1" />
              </div>
            </div>
            <div className="space-y-2">
              <Label htmlFor="accentColor">Accent Color</Label>
              <div className="flex gap-2">
                <Input
                  id="accentColor"
                  type="color"
                  defaultValue="#BCA6CA"
                  className="w-16 h-10 p-1"
                />
                <Input defaultValue="#BCA6CA" className="flex-1" />
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Authentication */}
      <Card>
        <CardHeader>
          <CardTitle>Email Authentication</CardTitle>
          <CardDescription>
            Verify your domain to improve deliverability
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <div className="font-medium text-foreground">DKIM Records</div>
              <div className="text-sm text-muted-foreground">
                DomainKeys Identified Mail
              </div>
            </div>
            <Badge variant="secondary" className="bg-green-500">
              <CheckCircle2 className="h-3 w-3 mr-1" />
              Verified
            </Badge>
          </div>
          <div className="flex items-center justify-between p-4 bg-muted rounded-lg">
            <div>
              <div className="font-medium text-foreground">SPF Records</div>
              <div className="text-sm text-muted-foreground">Sender Policy Framework</div>
            </div>
            <Badge variant="secondary" className="bg-red-500">
              <XCircle className="h-3 w-3 mr-1" />
              Not Verified
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Save Button */}
      <div className="flex justify-end gap-3">
        <Button variant="outline">Cancel</Button>
        <Button>Save Settings</Button>
      </div>
    </div>
  );
}
