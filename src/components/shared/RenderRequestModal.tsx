import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { Upload, Sparkles, Check, Download, FileText } from "lucide-react";
import { useToast } from "@/hooks/use-toast";
import { Separator } from "@/components/ui/separator";

interface RenderRequestModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  defaultContext?: string;
}

const moodboards = [
  { id: "scandinavian", name: "Scandinavian", description: "Light, minimal, functional", thumbnail: "/placeholder.svg?style=scandinavian" },
  { id: "minimal", name: "Minimal Modern", description: "Clean lines, neutral tones", thumbnail: "/placeholder.svg?style=minimal" },
  { id: "luxury", name: "Luxury Contemporary", description: "Premium finishes, elegant", thumbnail: "/placeholder.svg?style=luxury" },
  { id: "industrial", name: "Industrial", description: "Raw materials, urban vibe", thumbnail: "/placeholder.svg?style=industrial" },
  { id: "mediterranean", name: "Mediterranean", description: "Warm, coastal, inviting", thumbnail: "/placeholder.svg?style=mediterranean" },
  { id: "classic", name: "Classic Elegant", description: "Timeless, sophisticated", thumbnail: "/placeholder.svg?style=classic" },
];

const environments = [
  "Living Room",
  "Kitchen",
  "Bedroom",
  "Bathroom",
  "Terrace / Outdoor",
  "Corridor / Entrance",
];

const viewPricing = [
  { views: "1", price: 600, label: "1 View", pricePerView: 600 },
  { views: "2", price: 1000, label: "2 Views", pricePerView: 500 },
  { views: "3", price: 1400, label: "3 Views", pricePerView: 467 },
  { views: "5", price: 2000, label: "5 Views", badge: "Best Price - €400/view", pricePerView: 400 },
  { views: "custom", price: 0, label: "Custom", pricePerView: 400 },
];

export default function RenderRequestModal({ open, onOpenChange, defaultContext }: RenderRequestModalProps) {
  const [step, setStep] = useState(1);
  const [floorPlan2D, setFloorPlan2D] = useState<File | null>(null);
  const [floorPlan3D, setFloorPlan3D] = useState<File | null>(null);
  const [need3DModeling, setNeed3DModeling] = useState(false);
  const [selectedViews, setSelectedViews] = useState("5");
  const [customViews, setCustomViews] = useState<number>(1);
  const [selectedEnvironments, setSelectedEnvironments] = useState<string[]>([]);
  const [customEnvironment, setCustomEnvironment] = useState("");
  const [selectedMoodboard, setSelectedMoodboard] = useState("");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState(defaultContext || "");
  const [deliveryPreference, setDeliveryPreference] = useState("standard");
  const [rushDelivery, setRushDelivery] = useState(false);
  const { toast } = useToast();

  const resetModal = () => {
    setStep(1);
    setFloorPlan2D(null);
    setFloorPlan3D(null);
    setNeed3DModeling(false);
    setSelectedViews("5");
    setCustomViews(1);
    setSelectedEnvironments([]);
    setCustomEnvironment("");
    setSelectedMoodboard("");
    setName("");
    setEmail("");
    setPhone("");
    setNotes(defaultContext || "");
    setDeliveryPreference("standard");
    setRushDelivery(false);
  };

  const handleClose = () => {
    onOpenChange(false);
    setTimeout(resetModal, 300);
  };

  const handleNext = () => {
    setStep(step + 1);
  };

  const handlePrevious = () => {
    setStep(step - 1);
  };

  const handleSubmit = () => {
    toast({
      title: "Render Request Submitted",
      description: "We'll contact you within 24 hours to confirm your order.",
    });
    handleClose();
  };

  const getTotalPrice = () => {
    let renderPrice = 0;
    if (selectedViews === "custom") {
      renderPrice = customViews * 400;
    } else {
      renderPrice = viewPricing.find(p => p.views === selectedViews)?.price || 0;
    }
    const modelingFee = need3DModeling ? 150 : 0;
    const rushFee = rushDelivery ? 200 : 0;
    return renderPrice + modelingFee + rushFee;
  };

  const getNumberOfViews = () => {
    if (selectedViews === "custom") return customViews;
    return parseInt(selectedViews);
  };

  const getPricePerView = () => {
    if (selectedViews === "custom") return 400;
    const pricing = viewPricing.find(p => p.views === selectedViews);
    return pricing?.pricePerView || 0;
  };

  const getRenderPrice = () => {
    if (selectedViews === "custom") {
      return customViews * 400;
    }
    return viewPricing.find(p => p.views === selectedViews)?.price || 0;
  };

  const toggleEnvironment = (env: string) => {
    setSelectedEnvironments(prev =>
      prev.includes(env) ? prev.filter(e => e !== env) : [...prev, env]
    );
  };

  const renderStep1 = () => (
    <div className="space-y-4">
      <div className="p-3 bg-muted/50 rounded-lg border border-border mb-4">
        <p className="text-sm text-muted-foreground">
          You can upload a 2D plan, a 3D plan, or both. If you don't have a 3D file, we can create it for you later.
        </p>
      </div>

      <div>
        <Label htmlFor="floor-plan-2d">2D Floor Plan</Label>
        <div className="mt-2 flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => document.getElementById("floor-plan-2d-input")?.click()}
            className="w-full"
          >
            <Upload className="h-4 w-4 mr-2" />
            {floorPlan2D ? floorPlan2D.name : "Upload 2D Floor Plan"}
          </Button>
          <input
            id="floor-plan-2d-input"
            type="file"
            accept="image/*,.pdf"
            className="hidden"
            onChange={(e) => setFloorPlan2D(e.target.files?.[0] || null)}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1">PNG, JPG, or PDF format</p>
      </div>

      <div>
        <Label htmlFor="floor-plan-3d">3D Floor Plan</Label>
        <div className="mt-2 flex items-center gap-4">
          <Button
            variant="outline"
            onClick={() => document.getElementById("floor-plan-3d-input")?.click()}
            className="w-full"
          >
            <Upload className="h-4 w-4 mr-2" />
            {floorPlan3D ? floorPlan3D.name : "Upload 3D Floor Plan"}
          </Button>
          <input
            id="floor-plan-3d-input"
            type="file"
            accept="image/*,.pdf,.dwg,.skp"
            className="hidden"
            onChange={(e) => setFloorPlan3D(e.target.files?.[0] || null)}
          />
        </div>
        <p className="text-xs text-muted-foreground mt-1">
          DWG, SKP, or other 3D formats
        </p>
      </div>

      <div className="flex items-start gap-2 pt-2">
        <Checkbox
          id="3d-modeling"
          checked={need3DModeling}
          onCheckedChange={(checked) => setNeed3DModeling(checked as boolean)}
        />
        <div className="space-y-1">
          <Label htmlFor="3d-modeling" className="cursor-pointer font-medium">
            Request 3D modeling (+€150)
          </Label>
          <p className="text-xs text-muted-foreground">
            Our team will create a 3D model from your 2D floor plan.
          </p>
        </div>
      </div>
    </div>
  );

  const renderStep2 = () => (
    <div className="space-y-4">
      <Label>Choose Number of Views *</Label>
      <RadioGroup value={selectedViews} onValueChange={setSelectedViews}>
        <div className="space-y-3">
          {viewPricing.map((option) => (
            <div key={option.views} className="flex items-center space-x-3">
              <RadioGroupItem value={option.views} id={`views-${option.views}`} />
              <Label
                htmlFor={`views-${option.views}`}
                className="flex-1 cursor-pointer flex items-center justify-between"
              >
                <span>{option.label}</span>
                <div className="flex items-center gap-2">
                  {option.price > 0 && <span className="font-semibold">€{option.price.toLocaleString()}</span>}
                  {option.badge && (
                    <span className="text-xs bg-primary/10 text-primary px-2 py-1 rounded">
                      {option.badge}
                    </span>
                  )}
                </div>
              </Label>
            </div>
          ))}
        </div>
      </RadioGroup>

      {selectedViews === "custom" && (
        <div className="mt-4 p-4 border border-border rounded-lg">
          <Label htmlFor="custom-views">Number of Views</Label>
          <Input
            id="custom-views"
            type="number"
            min="1"
            value={customViews}
            onChange={(e) => setCustomViews(Math.max(1, parseInt(e.target.value) || 1))}
            className="mt-2"
          />
          <p className="text-xs text-muted-foreground mt-2">
            Price: €400 per view for 5+ views
          </p>
        </div>
      )}

      <div className="mt-6 p-4 bg-muted rounded-lg space-y-2">
        <div className="flex items-center justify-between text-sm">
          <span>Renders: {getNumberOfViews()} × €{getPricePerView()}/view</span>
          <span className="font-medium">€{getRenderPrice().toLocaleString()}</span>
        </div>
        {need3DModeling && (
          <div className="flex items-center justify-between text-sm">
            <span>3D Modelling</span>
            <span className="font-medium">€150</span>
          </div>
        )}
        <Separator className="my-2" />
        <div className="flex items-center justify-between">
          <span className="font-medium">Total Estimated:</span>
          <span className="text-2xl font-bold text-primary">
            €{getTotalPrice().toLocaleString()}
          </span>
        </div>
      </div>
    </div>
  );

  const renderStep3 = () => (
    <div className="space-y-4">
      <Label>Select Environments to Render *</Label>
      <div className="grid grid-cols-2 gap-3">
        {environments.map((env) => (
          <Card
            key={env}
            className={`cursor-pointer transition-all ${
              selectedEnvironments.includes(env)
                ? "border-primary bg-primary/5"
                : "hover:border-primary/50"
            }`}
            onClick={() => toggleEnvironment(env)}
          >
            <CardContent className="p-4">
              <div className="flex items-center gap-2">
                <Checkbox
                  checked={selectedEnvironments.includes(env)}
                  onCheckedChange={() => toggleEnvironment(env)}
                />
                <span className="text-sm font-medium">{env}</span>
              </div>
            </CardContent>
          </Card>
        ))}
        {/* Custom Environment Option */}
        <Card
          className={`cursor-pointer transition-all ${
            customEnvironment ? "border-primary bg-primary/5" : "hover:border-primary/50"
          }`}
        >
          <CardContent className="p-4">
            <Label className="text-sm font-medium">Custom Environment</Label>
          </CardContent>
        </Card>
      </div>
      
      {/* Custom environment input */}
      <div className="mt-4 p-4 border border-border rounded-lg">
        <Label htmlFor="custom-env">Describe Custom Environment (Optional)</Label>
        <Textarea
          id="custom-env"
          value={customEnvironment}
          onChange={(e) => setCustomEnvironment(e.target.value)}
          placeholder="e.g. mountain chalet, seaside loft, luxury penthouse..."
          rows={3}
          className="mt-2"
        />
      </div>

      <p className="text-xs text-muted-foreground">
        Select {selectedViews === "custom" ? "the" : selectedViews} environment(s) you want rendered
      </p>
    </div>
  );

  const renderStep4 = () => (
    <div className="space-y-4">
      <Label>Choose Moodboard Style *</Label>
      <div className="grid grid-cols-2 gap-4">
        {moodboards.map((moodboard) => (
          <Card
            key={moodboard.id}
            className={`cursor-pointer transition-all overflow-hidden ${
              selectedMoodboard === moodboard.id
                ? "border-primary ring-2 ring-primary"
                : "hover:border-primary/50"
            }`}
            onClick={() => setSelectedMoodboard(moodboard.id)}
          >
            <div className="aspect-video bg-muted overflow-hidden">
              <img 
                src={moodboard.thumbnail} 
                alt={moodboard.name}
                className="w-full h-full object-cover"
              />
            </div>
            <CardContent className="p-4">
              <div className="flex items-start gap-3">
                <div className={`mt-0.5 h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                  selectedMoodboard === moodboard.id
                    ? "border-primary bg-primary"
                    : "border-muted-foreground"
                }`}>
                  {selectedMoodboard === moodboard.id && (
                    <Check className="h-3 w-3 text-primary-foreground" />
                  )}
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{moodboard.name}</h4>
                  <p className="text-xs text-muted-foreground mt-1">{moodboard.description}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>
    </div>
  );

  const renderStep5 = () => (
    <div className="space-y-4">
      <div className="grid grid-cols-2 gap-4">
        <div>
          <Label htmlFor="name">Name *</Label>
          <Input
            id="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your name"
          />
        </div>
        <div>
          <Label htmlFor="email">Email *</Label>
          <Input
            id="email"
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="your@email.com"
          />
        </div>
      </div>

      <div>
        <Label htmlFor="phone">Phone</Label>
        <Input
          id="phone"
          type="tel"
          value={phone}
          onChange={(e) => setPhone(e.target.value)}
          placeholder="+39 123 456 7890"
        />
      </div>

      <div>
        <Label htmlFor="notes">Notes</Label>
        <Textarea
          id="notes"
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Any specific requirements or preferences..."
          rows={3}
        />
      </div>

      <div>
        <Label>Delivery Preference</Label>
        <div className="space-y-2 mt-2">
          <div className="flex items-center space-x-3">
            <Checkbox
              id="rush-delivery"
              checked={rushDelivery}
              onCheckedChange={(checked) => setRushDelivery(checked as boolean)}
            />
            <Label htmlFor="rush-delivery" className="cursor-pointer font-medium">
              Rush delivery (48h) +€200
            </Label>
          </div>
          <p className="text-xs text-muted-foreground pl-7">
            Standard delivery is 72 hours. Check this for expedited processing.
          </p>
        </div>
      </div>
    </div>
  );

  const renderStep6 = () => {
    const renderPrice = getRenderPrice();
    const modelingFee = need3DModeling ? 150 : 0;
    const rushFee = rushDelivery ? 200 : 0;
    const total = renderPrice + modelingFee + rushFee;

    return (
      <div className="space-y-6">
        <div className="text-center">
          <h3 className="text-lg font-display font-medium mb-2">Order Summary</h3>
          <p className="text-sm text-muted-foreground">Review your render request details</p>
        </div>

        <Card className="border-2">
          <CardContent className="p-6 space-y-4">
            {/* Materials */}
            <div>
              <h4 className="font-medium text-sm mb-2">Materials Uploaded</h4>
              <div className="space-y-1 text-sm text-muted-foreground">
                {floorPlan2D && <p>✓ 2D Floor Plan: {floorPlan2D.name}</p>}
                {floorPlan3D && <p>✓ 3D Floor Plan: {floorPlan3D.name}</p>}
                {need3DModeling && <p>✓ 3D Modeling Requested</p>}
              </div>
            </div>

            <Separator />

            {/* Views */}
            <div>
              <h4 className="font-medium text-sm mb-2">Number of Views</h4>
              <p className="text-sm text-muted-foreground">
                {getNumberOfViews()} view{getNumberOfViews() > 1 ? 's' : ''} @ €{getPricePerView()}/view
              </p>
            </div>

            <Separator />

            {/* Environments */}
            <div>
              <h4 className="font-medium text-sm mb-2">Environments</h4>
              <div className="text-sm text-muted-foreground">
                {selectedEnvironments.map(env => <p key={env}>• {env}</p>)}
                {customEnvironment && <p>• Custom: {customEnvironment}</p>}
              </div>
            </div>

            <Separator />

            {/* Moodboard */}
            <div>
              <h4 className="font-medium text-sm mb-2">Moodboard Style</h4>
              <p className="text-sm text-muted-foreground">
                {moodboards.find(m => m.id === selectedMoodboard)?.name || "Not selected"}
              </p>
            </div>

            <Separator />

            {/* Delivery */}
            <div>
              <h4 className="font-medium text-sm mb-2">Delivery</h4>
              <p className="text-sm text-muted-foreground">
                {rushDelivery ? "Rush Delivery (48 hours)" : "Standard Delivery (72 hours)"}
              </p>
            </div>

            <Separator />

            {/* Price Breakdown */}
            <div className="space-y-2">
              <h4 className="font-medium text-sm mb-3">Price Breakdown</h4>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Renders ({getNumberOfViews()} views)</span>
                  <span>€{renderPrice.toLocaleString()}</span>
                </div>
                {modelingFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">3D Modelling</span>
                    <span>€{modelingFee}</span>
                  </div>
                )}
                {rushFee > 0 && (
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Rush Delivery</span>
                    <span>€{rushFee}</span>
                  </div>
                )}
                <Separator className="my-2" />
                <div className="flex justify-between font-medium text-base">
                  <span>Total Estimated</span>
                  <span className="text-primary text-xl">€{total.toLocaleString()}</span>
                </div>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="flex gap-2">
          <Button variant="outline" className="flex-1" onClick={() => {
            toast({
              title: "PDF Summary",
              description: "Downloading summary...",
            });
          }}>
            <Download className="h-4 w-4 mr-2" />
            Download PDF Summary
          </Button>
          <Button variant="outline" className="flex-1" onClick={() => {
            toast({
              title: "Pro-forma Invoice",
              description: "Generating invoice...",
            });
          }}>
            <FileText className="h-4 w-4 mr-2" />
            Pro-forma Invoice
          </Button>
        </div>
      </div>
    );
  };

  return (
    <Dialog open={open} onOpenChange={handleClose}>
      <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-2">
            <Sparkles className="h-5 w-5 text-primary" />
            <DialogTitle>Order a Photorealistic Render</DialogTitle>
          </div>
          <p className="text-sm text-muted-foreground mt-2">
            Step {step} of 6 - Transform your floor plans into stunning visuals
          </p>
        </DialogHeader>

        <div className="py-4">
          {step === 1 && renderStep1()}
          {step === 2 && renderStep2()}
          {step === 3 && renderStep3()}
          {step === 4 && renderStep4()}
          {step === 5 && renderStep5()}
          {step === 6 && renderStep6()}
        </div>

        <DialogFooter className="gap-2">
          {step > 1 && (
            <Button variant="outline" onClick={handlePrevious}>
              Previous
            </Button>
          )}
          <Button variant="outline" onClick={handleClose}>
            Cancel
          </Button>
          {step < 5 ? (
            <Button 
              onClick={handleNext} 
              disabled={step === 1 && !floorPlan2D && !floorPlan3D}
            >
              Next
            </Button>
          ) : step === 5 ? (
            <Button onClick={handleNext} disabled={!name || !email}>
              Review Order
            </Button>
          ) : (
            <Button onClick={handleSubmit}>
              <Sparkles className="h-4 w-4 mr-2" />
              Submit Render Request
            </Button>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
