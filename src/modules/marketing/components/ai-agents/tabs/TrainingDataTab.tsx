import { Upload, FileText, Link, Database } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";

export default function TrainingDataTab() {
  const uploadedDocs = [
    { name: "Vista Towers Brochure.pdf", size: "2.4 MB", date: "2024-01-15" },
    { name: "Price List Q1 2024.xlsx", size: "890 KB", date: "2024-01-14" },
  ];

  return (
    <div className="space-y-6">
      {/* Attach Documents */}
      <Card>
        <CardHeader>
          <CardTitle>Attach Documents</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="border-2 border-dashed rounded-lg p-8 text-center">
            <Upload className="h-12 w-12 text-muted-foreground mx-auto mb-3" />
            <p className="text-sm font-medium mb-1">
              Upload documents for training
            </p>
            <p className="text-xs text-muted-foreground mb-4">
              PDF, DOCX, or TXT files up to 10MB
            </p>
            <Button variant="outline">Choose Files</Button>
          </div>

          {uploadedDocs.length > 0 && (
            <div className="space-y-2">
              <h4 className="text-sm font-semibold">Uploaded Documents</h4>
              {uploadedDocs.map((doc, idx) => (
                <div
                  key={idx}
                  className="flex items-center justify-between p-3 rounded-lg border"
                >
                  <div className="flex items-center gap-3">
                    <FileText className="h-5 w-5 text-muted-foreground" />
                    <div>
                      <p className="font-medium text-sm">{doc.name}</p>
                      <p className="text-xs text-muted-foreground">
                        {doc.size} • {doc.date}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="sm">
                    Remove
                  </Button>
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Connect Live Data */}
      <Card>
        <CardHeader>
          <CardTitle>Connect Live Data</CardTitle>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label htmlFor="project-data">Connect to Project Data</Label>
                <p className="text-xs text-muted-foreground">
                  Access project details, descriptions, and specifications
                </p>
              </div>
            </div>
            <Switch id="project-data" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label htmlFor="units-data">Connect to Units & Pricing</Label>
                <p className="text-xs text-muted-foreground">
                  Real-time unit availability and pricing information
                </p>
              </div>
            </div>
            <Switch id="units-data" defaultChecked />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <Database className="h-5 w-5 text-muted-foreground" />
              <div>
                <Label htmlFor="faqs-data">Connect to FAQs</Label>
                <p className="text-xs text-muted-foreground">
                  Access frequently asked questions and answers
                </p>
              </div>
            </div>
            <Switch id="faqs-data" />
          </div>
        </CardContent>
      </Card>

      {/* RAG Preview */}
      <Card>
        <CardHeader>
          <CardTitle>Knowledge Base Preview</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="p-4 rounded-lg bg-muted">
            <div className="flex items-start gap-3 mb-3">
              <Link className="h-5 w-5 text-primary mt-0.5" />
              <div>
                <p className="text-sm font-medium">RAG System Active</p>
                <p className="text-xs text-muted-foreground mt-1">
                  Your agent will use the uploaded documents and connected data
                  sources to provide accurate, contextual responses.
                </p>
              </div>
            </div>
            <div className="space-y-2 mt-4">
              <div className="flex items-center gap-2 text-sm">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span>2 documents indexed</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span>3 data sources connected</span>
              </div>
              <div className="flex items-center gap-2 text-sm">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span>Last updated: 2 hours ago</span>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
