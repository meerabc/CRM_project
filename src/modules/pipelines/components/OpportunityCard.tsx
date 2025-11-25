import { Opportunity } from "@/types/opportunity";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Building2, DollarSign } from "lucide-react";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";

interface OpportunityCardProps {
  opportunity: Opportunity;
  onClick: () => void;
}

export function OpportunityCard({ opportunity, onClick }: OpportunityCardProps) {
  const {
    attributes,
    listeners,
    setNodeRef,
    transform,
    transition,
    isDragging,
  } = useSortable({ id: opportunity.id });

  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
    opacity: isDragging ? 0.5 : 1,
  };

  const formatAmount = (amount: number) => {
    return `€${(amount / 1000).toFixed(0)}K`;
  };

  const getInitials = (name?: string) => {
    if (!name) return "?";
    return name
      .split(" ")
      .map((n) => n[0])
      .join("")
      .toUpperCase()
      .substring(0, 2);
  };

  return (
    <Card
      ref={setNodeRef}
      style={style}
      {...attributes}
      {...listeners}
      onClick={onClick}
      className="p-3 bg-card hover:shadow-md transition-all cursor-grab active:cursor-grabbing mb-3"
    >
      <div className="space-y-2">
        <div className="flex items-start justify-between gap-2">
          <p className="text-sm font-medium line-clamp-2">
            {opportunity.contactName || opportunity.name}
          </p>
          {opportunity.priority && (
            <Badge
              variant={
                opportunity.priority === "High"
                  ? "destructive"
                  : opportunity.priority === "Medium"
                  ? "default"
                  : "secondary"
              }
              className="text-xs shrink-0"
            >
              {opportunity.priority}
            </Badge>
          )}
        </div>

        {opportunity.company && (
          <p className="text-xs text-muted-foreground line-clamp-1">
            {opportunity.company}
          </p>
        )}

        {opportunity.projectName && (
          <div className="flex items-center gap-1 text-xs text-muted-foreground">
            <Building2 className="h-3 w-3" />
            <span className="line-clamp-1">
              {opportunity.projectName}
              {opportunity.unitCode && ` • ${opportunity.unitCode}`}
            </span>
          </div>
        )}

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 text-sm font-semibold text-primary">
            <DollarSign className="h-4 w-4" />
            {formatAmount(opportunity.amount)}
          </div>
          {opportunity.ownerUserName && (
            <Avatar className="h-6 w-6">
              <AvatarFallback className="text-xs">
                {getInitials(opportunity.ownerUserName)}
              </AvatarFallback>
            </Avatar>
          )}
        </div>

        {opportunity.tags && opportunity.tags.length > 0 && (
          <div className="flex gap-1 flex-wrap">
            {opportunity.tags.slice(0, 2).map((tag) => (
              <Badge key={tag} variant="outline" className="text-xs">
                {tag}
              </Badge>
            ))}
          </div>
        )}
      </div>
    </Card>
  );
}
