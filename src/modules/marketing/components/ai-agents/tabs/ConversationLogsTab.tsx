import { MessageSquare, Phone, Eye } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function ConversationLogsTab() {
  const conversations = [
    {
      id: "1",
      timestamp: "2024-01-15 14:30:45",
      channel: "chat",
      visitor: "John Smith",
      summary: "Inquiry about 2BR units in Vista Towers",
      duration: "5m 23s",
    },
    {
      id: "2",
      timestamp: "2024-01-15 12:15:30",
      channel: "voice",
      visitor: "Anonymous",
      summary: "Pricing information request",
      duration: "3m 45s",
    },
    {
      id: "3",
      timestamp: "2024-01-15 10:45:12",
      channel: "chat",
      visitor: "Maria Garcia",
      summary: "Schedule property visit",
      duration: "7m 12s",
    },
  ];

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle>Conversation History</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Timestamp</TableHead>
                <TableHead>Channel</TableHead>
                <TableHead>Visitor/Lead</TableHead>
                <TableHead>Summary</TableHead>
                <TableHead>Duration</TableHead>
                <TableHead>Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {conversations.map((conv) => (
                <TableRow key={conv.id}>
                  <TableCell className="font-medium">{conv.timestamp}</TableCell>
                  <TableCell>
                    <div className="flex items-center gap-2">
                      {conv.channel === "chat" ? (
                        <MessageSquare className="h-4 w-4" />
                      ) : (
                        <Phone className="h-4 w-4" />
                      )}
                      <span className="capitalize">{conv.channel}</span>
                    </div>
                  </TableCell>
                  <TableCell>{conv.visitor}</TableCell>
                  <TableCell className="max-w-xs truncate">
                    {conv.summary}
                  </TableCell>
                  <TableCell>{conv.duration}</TableCell>
                  <TableCell>
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-2" />
                          View
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="max-w-3xl max-h-[80vh] overflow-y-auto">
                        <DialogHeader>
                          <DialogTitle>Conversation Transcript</DialogTitle>
                        </DialogHeader>
                        <div className="space-y-4">
                          <div className="flex items-center justify-between text-sm text-muted-foreground">
                            <span>{conv.timestamp}</span>
                            <Badge variant="outline">{conv.channel}</Badge>
                          </div>

                          {/* Chat bubbles */}
                          <div className="space-y-3">
                            <div className="flex justify-end">
                              <div className="bg-primary text-primary-foreground rounded-lg p-3 max-w-[80%]">
                                <p className="text-sm">
                                  Hi! I'm interested in learning more about the
                                  2BR units.
                                </p>
                              </div>
                            </div>
                            <div className="flex justify-start">
                              <div className="bg-muted rounded-lg p-3 max-w-[80%]">
                                <p className="text-sm">
                                  Hello! I'd be happy to help you with
                                  information about our 2BR units. We currently
                                  have several available in Vista Towers...
                                </p>
                              </div>
                            </div>
                            <div className="flex justify-end">
                              <div className="bg-primary text-primary-foreground rounded-lg p-3 max-w-[80%]">
                                <p className="text-sm">
                                  What's the price range?
                                </p>
                              </div>
                            </div>
                            <div className="flex justify-start">
                              <div className="bg-muted rounded-lg p-3 max-w-[80%]">
                                <p className="text-sm">
                                  Our 2BR units range from $450,000 to $620,000
                                  depending on floor level and view...
                                </p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </DialogContent>
                    </Dialog>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
