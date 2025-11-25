import { useState } from "react";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Upload, FileText, Trash2, Download } from "lucide-react";

interface Unit {
  id: string;
  code: string;
  buyerName?: string;
  documentsAvailable: number;
  missingItems: number;
  status: "ready" | "incomplete";
}

interface UnitBuyerPackageModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  unit: Unit | null;
}

export function UnitBuyerPackageModal({ open, onOpenChange, unit }: UnitBuyerPackageModalProps) {
  const [activeTab, setActiveTab] = useState("maintenance");

  if (!unit) return null;

  // Mock documents
  const maintenanceBooks = [
    { name: "HVAC System Manual.pdf", uploadDate: "2024-01-10", size: "2.4 MB" },
    { name: "Electrical System Guide.pdf", uploadDate: "2024-01-12", size: "1.8 MB" },
  ];

  const houseManuals = [
    { name: "Apartment User Guide.pdf", uploadDate: "2024-01-08", size: "3.2 MB" },
  ];

  const warranties = [
    { name: "Construction Warranty.pdf", uploadDate: "2024-01-15", size: "890 KB" },
    { name: "Appliances Warranty.pdf", uploadDate: "2024-01-15", size: "450 KB" },
  ];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <DialogTitle>Buyer Package - Unit {unit.code}</DialogTitle>
          <DialogDescription>
            {unit.buyerName ? `Buyer: ${unit.buyerName}` : "Unit not yet assigned to a buyer"}
          </DialogDescription>
        </DialogHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="grid w-full grid-cols-5">
            <TabsTrigger value="maintenance">Maintenance</TabsTrigger>
            <TabsTrigger value="manual">Manual</TabsTrigger>
            <TabsTrigger value="warranty">Warranty</TabsTrigger>
            <TabsTrigger value="utility">Utility</TabsTrigger>
            <TabsTrigger value="notes">Notes</TabsTrigger>
          </TabsList>

          {/* System Maintenance Books */}
          <TabsContent value="maintenance" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">System Maintenance Books</CardTitle>
                <CardDescription>Upload maintenance manuals for all building systems</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {maintenanceBooks.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium text-sm">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">{doc.uploadDate} • {doc.size}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Maintenance Book
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* House Manual */}
          <TabsContent value="manual" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">House Manual / Instructions</CardTitle>
                <CardDescription>General apartment usage guide and instructions</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-2">
                  {houseManuals.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium text-sm">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">{doc.uploadDate} • {doc.size}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload House Manual
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Warranty */}
          <TabsContent value="warranty" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Warranty Summary</CardTitle>
                <CardDescription>Construction and appliance warranty documents</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid gap-4 mb-4">
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Construction Warranty</p>
                      <p className="text-xs text-muted-foreground">Valid until: 2034-01-15</p>
                    </div>
                    <Badge className="bg-green-500/10 text-green-700 dark:text-green-400">10 Years</Badge>
                  </div>
                  <div className="flex items-center justify-between p-3 bg-muted/30 rounded-lg">
                    <div>
                      <p className="font-medium text-sm">Appliances Warranty</p>
                      <p className="text-xs text-muted-foreground">Valid until: 2026-01-15</p>
                    </div>
                    <Badge className="bg-blue-500/10 text-blue-700 dark:text-blue-400">2 Years</Badge>
                  </div>
                </div>
                <div className="space-y-2">
                  {warranties.map((doc, index) => (
                    <div key={index} className="flex items-center justify-between p-3 border rounded-lg">
                      <div className="flex items-center gap-3">
                        <FileText className="w-5 h-5 text-primary" />
                        <div>
                          <p className="font-medium text-sm">{doc.name}</p>
                          <p className="text-xs text-muted-foreground">{doc.uploadDate} • {doc.size}</p>
                        </div>
                      </div>
                      <div className="flex gap-2">
                        <Button variant="ghost" size="sm">
                          <Download className="w-4 h-4" />
                        </Button>
                        <Button variant="ghost" size="sm">
                          <Trash2 className="w-4 h-4 text-destructive" />
                        </Button>
                      </div>
                    </div>
                  ))}
                </div>
                <Button variant="outline" className="w-full">
                  <Upload className="w-4 h-4 mr-2" />
                  Upload Warranty Document
                </Button>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Utility Info */}
          <TabsContent value="utility" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Utility Information</CardTitle>
                <CardDescription>Utility provider details and account information</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="space-y-4">
                  <div>
                    <Label htmlFor="electricity">Electricity Provider</Label>
                    <Input id="electricity" placeholder="Enter provider name" defaultValue="Enel Energia" />
                  </div>
                  <div>
                    <Label htmlFor="gas">Gas Provider</Label>
                    <Input id="gas" placeholder="Enter provider name" defaultValue="Eni Gas e Luce" />
                  </div>
                  <div>
                    <Label htmlFor="water">Water Provider</Label>
                    <Input id="water" placeholder="Enter provider name" defaultValue="Acquedotto Municipale" />
                  </div>
                  <div>
                    <Label htmlFor="internet">Internet Provider</Label>
                    <Input id="internet" placeholder="Enter provider name" />
                  </div>
                  <div>
                    <Label htmlFor="utility-notes">Additional Notes</Label>
                    <Textarea 
                      id="utility-notes" 
                      placeholder="Add any additional utility information..."
                      rows={4}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          {/* Handover Notes */}
          <TabsContent value="notes" className="space-y-4">
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Handover Notes</CardTitle>
                <CardDescription>Important notes and instructions for the buyer</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="handover-notes">Notes</Label>
                  <Textarea 
                    id="handover-notes" 
                    placeholder="Add handover instructions, special considerations, or important reminders..."
                    rows={8}
                    defaultValue="Keys location: Front desk will provide all keys at pickup.&#10;&#10;Parking: Unit includes spot #A-101 in underground garage.&#10;&#10;Access codes: Building entrance code will be provided separately via SMS."
                  />
                </div>
                <div>
                  <Label>Attachments</Label>
                  <Button variant="outline" className="w-full mt-2">
                    <Upload className="w-4 h-4 mr-2" />
                    Upload Additional Files
                  </Button>
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            Cancel
          </Button>
          <Button onClick={() => onOpenChange(false)}>
            Save Changes
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
