import { Trash2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

export default function SettingsTab() {
  return (
    <div className="space-y-6 max-w-3xl">
      {/* General Settings */}
      <Card>
        <CardHeader>
          <CardTitle>General Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="agent-name">Agent Name</Label>
            <Input id="agent-name" defaultValue="Sales Assistant Bot" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="project">Associated Project</Label>
            <Select defaultValue="vista">
              <SelectTrigger id="project">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">None</SelectItem>
                <SelectItem value="vista">Vista Towers</SelectItem>
                <SelectItem value="riverside">Riverside Lofts</SelectItem>
                <SelectItem value="garden">Garden City</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="tags">Tags</Label>
            <Input id="tags" placeholder="sales, lead-gen, ai" />
          </div>
        </CardContent>
      </Card>

      {/* Voice Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Voice Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="phone">Phone Number</Label>
            <Input id="phone" placeholder="+1 (555) 123-4567" />
            <p className="text-xs text-muted-foreground">
              Contact support to configure phone numbers
            </p>
          </div>
          <div className="space-y-2">
            <Label htmlFor="schedule">Schedule Availability</Label>
            <Select defaultValue="24-7">
              <SelectTrigger id="schedule">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="24-7">24/7 Availability</SelectItem>
                <SelectItem value="business">Business Hours Only</SelectItem>
                <SelectItem value="custom">Custom Schedule</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="forwarding">Call Forwarding</Label>
            <Input id="forwarding" placeholder="Forward to number" />
          </div>
        </CardContent>
      </Card>

      {/* Chat Settings */}
      <Card>
        <CardHeader>
          <CardTitle>Chat Widget Settings</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="widget-color">Primary Color</Label>
            <Input id="widget-color" type="color" defaultValue="#000000" />
          </div>
          <div className="space-y-2">
            <Label htmlFor="avatar">Avatar Image URL</Label>
            <Input
              id="avatar"
              placeholder="https://example.com/avatar.png"
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="bubble-radius">Bubble Border Radius</Label>
            <Select defaultValue="medium">
              <SelectTrigger id="bubble-radius">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="none">Square</SelectItem>
                <SelectItem value="small">Small (4px)</SelectItem>
                <SelectItem value="medium">Medium (8px)</SelectItem>
                <SelectItem value="large">Large (16px)</SelectItem>
                <SelectItem value="full">Fully Rounded</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="position">Widget Position</Label>
            <Select defaultValue="right">
              <SelectTrigger id="position">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="left">Bottom Left</SelectItem>
                <SelectItem value="right">Bottom Right</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="space-y-2">
            <Label htmlFor="welcome">Welcome Message</Label>
            <Input
              id="welcome"
              placeholder="Hi! How can I help you today?"
              defaultValue="Hi! How can I help you today?"
            />
          </div>
        </CardContent>
      </Card>

      {/* Danger Zone */}
      <Card className="border-destructive">
        <CardHeader>
          <CardTitle className="text-destructive">Danger Zone</CardTitle>
        </CardHeader>
        <CardContent>
          <AlertDialog>
            <AlertDialogTrigger asChild>
              <Button variant="destructive">
                <Trash2 className="h-4 w-4 mr-2" />
                Delete Agent
              </Button>
            </AlertDialogTrigger>
            <AlertDialogContent>
              <AlertDialogHeader>
                <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
                <AlertDialogDescription>
                  This action cannot be undone. This will permanently delete the
                  agent and all associated conversation data.
                </AlertDialogDescription>
              </AlertDialogHeader>
              <AlertDialogFooter>
                <AlertDialogCancel>Cancel</AlertDialogCancel>
                <AlertDialogAction className="bg-destructive">
                  Delete Agent
                </AlertDialogAction>
              </AlertDialogFooter>
            </AlertDialogContent>
          </AlertDialog>
        </CardContent>
      </Card>
    </div>
  );
}
