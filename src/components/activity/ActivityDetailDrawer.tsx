import { useState, useEffect } from "react";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Activity } from "@/types/activity";
import { Pencil, Phone, Mail, Calendar, FileText, MessageSquare } from "lucide-react";
import { format, parseISO } from "date-fns";

interface ActivityDetailDrawerProps {
  activity: Activity | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onEdit: (activity: Activity) => void;
}

const iconMap: Record<string, any> = {
  call: Phone,
  email: Mail,
  meeting: Calendar,
  action: FileText,
  note: MessageSquare,
  stage_change: FileText,
  CALL: Phone,
  EMAIL: Mail,
  VISIT: Calendar,
  TASK: FileText,
};

const iconColors: Record<string, string> = {
  meeting: "text-blue-600 bg-blue-50",
  call: "text-green-600 bg-green-50",
  email: "text-purple-600 bg-purple-50",
  action: "text-accent bg-accent/10",
  note: "text-orange-600 bg-orange-50",
  stage_change: "text-primary bg-primary/10",
  CALL: "text-green-600 bg-green-50",
  EMAIL: "text-purple-600 bg-purple-50",
  VISIT: "text-blue-600 bg-blue-50",
  TASK: "text-orange-600 bg-orange-50",
};

const statusColors: Record<string, string> = {
  OPEN: "bg-blue-100 text-blue-800",
  COMPLETED: "bg-green-100 text-green-800",
  CANCELED: "bg-gray-100 text-gray-800",
};

export function ActivityDetailDrawer({ activity, open, onOpenChange, onEdit }: ActivityDetailDrawerProps) {
  if (!activity) return null;

  const Icon = iconMap[activity.type] || FileText;
  const dueDate = activity.dueAt || activity.startAt;

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-xl overflow-y-auto">
        <SheetHeader>
          <div className="flex items-center justify-between">
            <SheetTitle>Activity Details</SheetTitle>
            <Button size="sm" variant="outline" onClick={() => onEdit(activity)}>
              <Pencil className="h-4 w-4 mr-2" />
              Edit
            </Button>
          </div>
        </SheetHeader>

        <div className="space-y-6 mt-6">
          {/* Icon & Title */}
          <div className="flex items-start gap-4">
            <div className={`p-3 rounded-lg ${iconColors[activity.type]}`}>
              <Icon className="h-6 w-6" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-semibold mb-2">{activity.title}</h3>
              {activity.status && (
                <Badge className={statusColors[activity.status]}>
                  {activity.status}
                </Badge>
              )}
            </div>
          </div>

          {/* Details Grid */}
          <div className="grid gap-4">
            {activity.assigneeName && (
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Assigned to</p>
                <p className="text-sm">{activity.assigneeName}</p>
              </div>
            )}

            {dueDate && (
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Due date</p>
                <p className="text-sm">{format(parseISO(dueDate), "MMMM dd, yyyy 'at' HH:mm")}</p>
              </div>
            )}

            {activity.relatedType && (
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Related to</p>
                <Badge variant="outline">{activity.relatedType}</Badge>
              </div>
            )}

            {activity.relatedName && (
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Related name</p>
                <p className="text-sm">{activity.relatedName}</p>
              </div>
            )}

            {activity.priority && (
              <div>
                <p className="text-sm font-medium text-muted-foreground mb-1">Priority</p>
                <Badge 
                  variant={
                    activity.priority === "High" 
                      ? "destructive" 
                      : activity.priority === "Medium" 
                      ? "default" 
                      : "secondary"
                  }
                >
                  {activity.priority}
                </Badge>
              </div>
            )}
          </div>

          {/* Notes */}
          {activity.notes && (
            <div>
              <p className="text-sm font-medium text-muted-foreground mb-2">Notes</p>
              <p className="text-sm whitespace-pre-wrap">{activity.notes}</p>
            </div>
          )}

          {/* Metadata */}
          <div className="pt-4 border-t space-y-2">
            <div className="flex justify-between text-xs text-muted-foreground">
              <span>Created</span>
              <span>{format(parseISO(activity.createdAt), "MMM dd, yyyy HH:mm")}</span>
            </div>
            {activity.updatedAt && activity.updatedAt !== activity.createdAt && (
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>Last updated</span>
                <span>{format(parseISO(activity.updatedAt), "MMM dd, yyyy HH:mm")}</span>
              </div>
            )}
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}
