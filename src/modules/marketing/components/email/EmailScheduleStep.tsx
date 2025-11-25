import { Calendar, Clock, Repeat } from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";

type EmailScheduleStepProps = {
  scheduleType: string;
  scheduleDate: string;
  scheduleTime: string;
  onScheduleTypeChange: (type: string) => void;
  onScheduleDateChange: (date: string) => void;
  onScheduleTimeChange: (time: string) => void;
};

export default function EmailScheduleStep({
  scheduleType,
  scheduleDate,
  scheduleTime,
  onScheduleTypeChange,
  onScheduleDateChange,
  onScheduleTimeChange,
}: EmailScheduleStepProps) {
  return (
    <div className="space-y-6">
      {/* Schedule Type */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Calendar className="h-5 w-5" />
            When to Send
          </CardTitle>
          <CardDescription>Choose when this email should be delivered</CardDescription>
        </CardHeader>
        <CardContent>
          <RadioGroup value={scheduleType} onValueChange={onScheduleTypeChange}>
            <div className="space-y-3">
              <Card
                className={`p-4 cursor-pointer transition-all ${
                  scheduleType === "now"
                    ? "ring-2 ring-primary bg-accent/50"
                    : "hover:bg-accent/20"
                }`}
                onClick={() => onScheduleTypeChange("now")}
              >
                <div className="flex items-start gap-3">
                  <RadioGroupItem value="now" id="now" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="now" className="cursor-pointer font-semibold">
                      Send Now
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Email will be sent immediately after confirmation
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                className={`p-4 cursor-pointer transition-all ${
                  scheduleType === "scheduled"
                    ? "ring-2 ring-primary bg-accent/50"
                    : "hover:bg-accent/20"
                }`}
                onClick={() => onScheduleTypeChange("scheduled")}
              >
                <div className="flex items-start gap-3">
                  <RadioGroupItem value="scheduled" id="scheduled" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="scheduled" className="cursor-pointer font-semibold">
                      Schedule for Later
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Choose a specific date and time
                    </p>
                  </div>
                </div>
              </Card>

              <Card
                className={`p-4 cursor-pointer transition-all ${
                  scheduleType === "recurring"
                    ? "ring-2 ring-primary bg-accent/50"
                    : "hover:bg-accent/20"
                }`}
                onClick={() => onScheduleTypeChange("recurring")}
              >
                <div className="flex items-start gap-3">
                  <RadioGroupItem value="recurring" id="recurring" className="mt-1" />
                  <div className="flex-1">
                    <Label htmlFor="recurring" className="cursor-pointer font-semibold">
                      Recurring Send
                    </Label>
                    <p className="text-sm text-muted-foreground mt-1">
                      Send automatically on a regular schedule
                    </p>
                  </div>
                </div>
              </Card>
            </div>
          </RadioGroup>
        </CardContent>
      </Card>

      {/* Schedule Details */}
      {scheduleType === "scheduled" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Clock className="h-5 w-5" />
              Schedule Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="scheduleDate">Date</Label>
                <Input
                  id="scheduleDate"
                  type="date"
                  value={scheduleDate}
                  onChange={(e) => onScheduleDateChange(e.target.value)}
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="scheduleTime">Time</Label>
                <Input
                  id="scheduleTime"
                  type="time"
                  value={scheduleTime}
                  onChange={(e) => onScheduleTimeChange(e.target.value)}
                />
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Recurring Options */}
      {scheduleType === "recurring" && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Repeat className="h-5 w-5" />
              Recurring Schedule
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Frequency</Label>
              <RadioGroup defaultValue="weekly">
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="daily" id="daily" />
                  <Label htmlFor="daily" className="font-normal cursor-pointer">
                    Daily
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="weekly" id="weekly" />
                  <Label htmlFor="weekly" className="font-normal cursor-pointer">
                    Weekly
                  </Label>
                </div>
                <div className="flex items-center space-x-2">
                  <RadioGroupItem value="monthly" id="monthly" />
                  <Label htmlFor="monthly" className="font-normal cursor-pointer">
                    Monthly
                  </Label>
                </div>
              </RadioGroup>
            </div>

            <div className="space-y-2">
              <Label>Start Date</Label>
              <Input type="date" />
            </div>

            <div className="space-y-2">
              <Label>Time</Label>
              <Input type="time" />
            </div>

            <div className="flex items-center space-x-2">
              <Checkbox id="endDate" />
              <Label htmlFor="endDate" className="cursor-pointer font-normal">
                Set end date
              </Label>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
