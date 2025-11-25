import { Opportunity } from "@/types/opportunity";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { format } from "date-fns";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface OpportunitiesTableViewProps {
  opportunities: Opportunity[];
  onRowClick: (id: string) => void;
}

type SortField = "name" | "stage" | "amount" | "probability" | "expectedCloseDate";
type SortDirection = "asc" | "desc";

export function OpportunitiesTableView({
  opportunities,
  onRowClick,
}: OpportunitiesTableViewProps) {
  const [sortField, setSortField] = useState<SortField>("name");
  const [sortDirection, setSortDirection] = useState<SortDirection>("asc");

  const handleSort = (field: SortField) => {
    if (sortField === field) {
      setSortDirection(sortDirection === "asc" ? "desc" : "asc");
    } else {
      setSortField(field);
      setSortDirection("asc");
    }
  };

  const sortedOpportunities = [...opportunities].sort((a, b) => {
    let comparison = 0;
    
    switch (sortField) {
      case "name":
        comparison = a.name.localeCompare(b.name);
        break;
      case "stage":
        comparison = a.stage.localeCompare(b.stage);
        break;
      case "amount":
        comparison = a.amount - b.amount;
        break;
      case "probability":
        comparison = (a.probability || 0) - (b.probability || 0);
        break;
      case "expectedCloseDate":
        const dateA = a.expectedCloseDate ? new Date(a.expectedCloseDate).getTime() : 0;
        const dateB = b.expectedCloseDate ? new Date(b.expectedCloseDate).getTime() : 0;
        comparison = dateA - dateB;
        break;
    }

    return sortDirection === "asc" ? comparison : -comparison;
  });

  const formatAmount = (amount: number) => {
    return new Intl.NumberFormat("en-EU", {
      style: "currency",
      currency: "EUR",
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  };

  const getWeightedAmount = (opp: Opportunity) => {
    return opp.amount * ((opp.probability || 0) / 100);
  };

  const SortButton = ({ field, label }: { field: SortField; label: string }) => (
    <Button
      variant="ghost"
      size="sm"
      className="h-8 -ml-3"
      onClick={() => handleSort(field)}
    >
      {label}
      <ArrowUpDown className="ml-2 h-4 w-4" />
    </Button>
  );

  return (
    <div className="border rounded-lg bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>
              <SortButton field="name" label="Opportunity" />
            </TableHead>
            <TableHead>
              <SortButton field="stage" label="Stage" />
            </TableHead>
            <TableHead>
              <SortButton field="amount" label="Amount" />
            </TableHead>
            <TableHead>
              <SortButton field="probability" label="Probability" />
            </TableHead>
            <TableHead>Weighted Amount</TableHead>
            <TableHead>
              <SortButton field="expectedCloseDate" label="Expected Close" />
            </TableHead>
            <TableHead>Owner</TableHead>
            <TableHead>Project</TableHead>
            <TableHead>Source</TableHead>
            <TableHead>Status</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {sortedOpportunities.map((opp) => (
            <TableRow
              key={opp.id}
              onClick={() => onRowClick(opp.id)}
              className="cursor-pointer hover:bg-muted/50"
            >
              <TableCell className="font-medium">
                <div>
                  <p className="font-medium">{opp.name}</p>
                  {opp.contactName && (
                    <p className="text-sm text-muted-foreground">{opp.contactName}</p>
                  )}
                </div>
              </TableCell>
              <TableCell>
                <Badge variant="secondary">{opp.stage}</Badge>
              </TableCell>
              <TableCell className="font-semibold">
                {formatAmount(opp.amount)}
              </TableCell>
              <TableCell>
                {opp.probability !== undefined ? `${opp.probability}%` : "-"}
              </TableCell>
              <TableCell className="text-muted-foreground">
                {formatAmount(getWeightedAmount(opp))}
              </TableCell>
              <TableCell>
                {opp.expectedCloseDate
                  ? format(new Date(opp.expectedCloseDate), "MMM dd, yyyy")
                  : "-"}
              </TableCell>
              <TableCell className="text-sm">{opp.ownerUserName || "-"}</TableCell>
              <TableCell className="text-sm">
                {opp.projectName ? (
                  <div>
                    <p>{opp.projectName}</p>
                    {opp.unitCode && (
                      <p className="text-xs text-muted-foreground">{opp.unitCode}</p>
                    )}
                  </div>
                ) : (
                  "-"
                )}
              </TableCell>
              <TableCell className="text-sm">{opp.source || "-"}</TableCell>
              <TableCell>
                <Badge variant={opp.status === "Open" ? "default" : "secondary"}>
                  {opp.status}
                </Badge>
              </TableCell>
            </TableRow>
          ))}
          {sortedOpportunities.length === 0 && (
            <TableRow>
              <TableCell colSpan={10} className="text-center text-muted-foreground py-8">
                No opportunities found
              </TableCell>
            </TableRow>
          )}
        </TableBody>
      </Table>
    </div>
  );
}
