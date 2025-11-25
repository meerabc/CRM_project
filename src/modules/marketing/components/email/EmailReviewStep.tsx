import { Mail, Users, Calendar, CheckCircle2 } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

type EmailReviewStepProps = {
  emailData: {
    template: string;
    subject: string;
    content: string;
    recipients: string;
    scheduleType: string;
    scheduleDate: string;
    scheduleTime: string;
  };
};

export default function EmailReviewStep({ emailData }: EmailReviewStepProps) {
  const getRecipientLabel = (type: string) => {
    switch (type) {
      case "all":
        return "All Leads (1,247 contacts)";
      case "tagged":
        return "Tagged Leads (456 contacts)";
      case "project":
        return "Per Project (789 contacts)";
      case "custom":
        return "Custom List";
      default:
        return "Not selected";
    }
  };

  const getScheduleLabel = () => {
    if (emailData.scheduleType === "now") {
      return "Send immediately";
    } else if (emailData.scheduleType === "scheduled") {
      return `${emailData.scheduleDate} at ${emailData.scheduleTime}`;
    } else if (emailData.scheduleType === "recurring") {
      return "Recurring schedule";
    }
    return "Not scheduled";
  };

  return (
    <div className="space-y-6">
      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Mail className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Email Content</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-sm">
              <div className="font-medium text-muted-foreground">Subject:</div>
              <div className="text-foreground mt-1">
                {emailData.subject || "No subject"}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Users className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Recipients</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-foreground">
              {getRecipientLabel(emailData.recipients)}
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-3">
            <div className="flex items-center gap-2">
              <Calendar className="h-5 w-5 text-primary" />
              <CardTitle className="text-base">Schedule</CardTitle>
            </div>
          </CardHeader>
          <CardContent>
            <div className="text-sm text-foreground">{getScheduleLabel()}</div>
          </CardContent>
        </Card>
      </div>

      {/* Email Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Email Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="bg-muted/30 rounded-lg p-6 border">
            <div className="bg-background rounded-lg p-8 max-w-2xl mx-auto">
              <div className="border-b pb-4 mb-6">
                <h2 className="text-2xl font-bold text-foreground">
                  {emailData.subject || "Email Subject"}
                </h2>
              </div>
              <div className="text-foreground whitespace-pre-wrap text-sm leading-relaxed">
                {emailData.content || "Email content will appear here..."}
              </div>
              <div className="mt-8 pt-6 border-t text-xs text-muted-foreground">
                <p>RE CRM - Real Estate Management</p>
                <p>Via Roma 123, 20100 Milano, Italy</p>
                <p className="mt-2">
                  You are receiving this email because you signed up on our website.
                </p>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Confirmation Checklist */}
      <Card className="bg-accent/20">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <CheckCircle2 className="h-5 w-5 text-green-500" />
            Ready to Send
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-2">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <span className="text-sm">Email content reviewed</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <span className="text-sm">Recipients selected</span>
            </div>
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 text-green-500" />
              <span className="text-sm">Schedule configured</span>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
