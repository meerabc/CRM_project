import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card } from "@/components/ui/card";
import { X, Plus, Upload, ExternalLink } from "lucide-react";
import { VirtualMediaItem, DocumentItem } from "@/types/project";

interface MediaUploadSectionProps {
  projectGallery: string[];
  onGalleryChange: (gallery: string[]) => void;
  virtualMedia: VirtualMediaItem[];
  onVirtualMediaChange: (media: VirtualMediaItem[]) => void;
  documents: DocumentItem[];
  onDocumentsChange: (docs: DocumentItem[]) => void;
}

export default function MediaUploadSection({
  projectGallery,
  onGalleryChange,
  virtualMedia,
  onVirtualMediaChange,
  documents,
  onDocumentsChange,
}: MediaUploadSectionProps) {
  const [newVirtualTitle, setNewVirtualTitle] = useState("");
  const [newVirtualUrl, setNewVirtualUrl] = useState("");
  const [newDocTitle, setNewDocTitle] = useState("");
  const [newDocUrl, setNewDocUrl] = useState("");

  const handleGalleryUpload = () => {
    const mockUrl = `/placeholder.svg?render=${Date.now()}`;
    onGalleryChange([...projectGallery, mockUrl]);
  };

  const handleRemoveGalleryImage = (index: number) => {
    onGalleryChange(projectGallery.filter((_, i) => i !== index));
  };

  const handleAddVirtualMedia = () => {
    if (!newVirtualTitle || !newVirtualUrl) return;
    
    const newItem: VirtualMediaItem = {
      id: `vm-${Date.now()}`,
      title: newVirtualTitle,
      url: newVirtualUrl,
      thumb: "/placeholder.svg",
      description: "",
    };
    
    onVirtualMediaChange([...virtualMedia, newItem]);
    setNewVirtualTitle("");
    setNewVirtualUrl("");
  };

  const handleRemoveVirtualMedia = (id: string) => {
    onVirtualMediaChange(virtualMedia.filter((item) => item.id !== id));
  };

  const handleAddDocument = () => {
    if (!newDocTitle || !newDocUrl) return;
    
    const newDoc: DocumentItem = {
      id: `doc-${Date.now()}`,
      title: newDocTitle,
      url: newDocUrl,
      type: newDocUrl.endsWith(".pdf") ? "pdf" : "image",
    };
    
    onDocumentsChange([...documents, newDoc]);
    setNewDocTitle("");
    setNewDocUrl("");
  };

  const handleRemoveDocument = (id: string) => {
    onDocumentsChange(documents.filter((doc) => doc.id !== id));
  };

  return (
    <div className="space-y-6">
      {/* Project Renders */}
      <div className="space-y-3">
        <Label className="text-base font-display">Project Renders</Label>
        <p className="text-sm text-muted-foreground">Upload multiple images for the project gallery (JPG, PNG, WebP - max 5MB each)</p>
        <div className="flex gap-2">
          <Button type="button" onClick={handleGalleryUpload} variant="outline" size="sm">
            <Upload className="h-4 w-4 mr-2" />
            Upload Image (Mock)
          </Button>
        </div>
        {projectGallery.length > 0 && (
          <div className="grid grid-cols-4 gap-3 mt-3">
            {projectGallery.map((url, i) => (
              <div key={i} className="relative group">
                <div className="aspect-video bg-muted rounded-lg border border-border overflow-hidden">
                  <img src={url} alt={`Render ${i + 1}`} className="w-full h-full object-cover" />
                </div>
                <button
                  type="button"
                  onClick={() => handleRemoveGalleryImage(i)}
                  className="absolute -top-2 -right-2 p-1 bg-destructive text-destructive-foreground rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <X className="h-3 w-3" />
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Virtual Tours & Interactive Media */}
      <div className="space-y-3 pt-4 border-t">
        <Label className="text-base font-display">Virtual Tours & Interactive Experiences</Label>
        <p className="text-sm text-muted-foreground">Add links to virtual tours, configurators, and interactive plans</p>
        
        <Card className="p-4 bg-muted/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <Label className="text-sm">Title</Label>
              <Input
                placeholder="e.g. Virtual Tour, Configurator"
                value={newVirtualTitle}
                onChange={(e) => setNewVirtualTitle(e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm">URL</Label>
              <Input
                placeholder="https://example.com/tour"
                value={newVirtualUrl}
                onChange={(e) => setNewVirtualUrl(e.target.value)}
              />
            </div>
          </div>
          <Button
            type="button"
            onClick={handleAddVirtualMedia}
            variant="outline"
            size="sm"
            className="mt-3"
            disabled={!newVirtualTitle || !newVirtualUrl}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Virtual Media
          </Button>
        </Card>

        {virtualMedia.length > 0 && (
          <div className="space-y-2 mt-3">
            {virtualMedia.map((item) => (
              <div key={item.id} className="flex items-center justify-between p-3 bg-card border border-border rounded-lg group">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <ExternalLink className="h-4 w-4 text-muted-foreground shrink-0" />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{item.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{item.url}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(item.url, '_blank')}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    Open
                  </Button>
                  <button
                    type="button"
                    onClick={() => handleRemoveVirtualMedia(item.id)}
                    className="p-1 text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Plans & Documents */}
      <div className="space-y-3 pt-4 border-t">
        <Label className="text-base font-display">Plans & Documents</Label>
        <p className="text-sm text-muted-foreground">Upload technical plans, brochures, and documentation (PDF or images)</p>
        
        <Card className="p-4 bg-muted/20">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            <div>
              <Label className="text-sm">Document Title</Label>
              <Input
                placeholder="e.g. Master Plan, Brochure"
                value={newDocTitle}
                onChange={(e) => setNewDocTitle(e.target.value)}
              />
            </div>
            <div>
              <Label className="text-sm">File URL or Path</Label>
              <Input
                placeholder="https://example.com/doc.pdf"
                value={newDocUrl}
                onChange={(e) => setNewDocUrl(e.target.value)}
              />
            </div>
          </div>
          <Button
            type="button"
            onClick={handleAddDocument}
            variant="outline"
            size="sm"
            className="mt-3"
            disabled={!newDocTitle || !newDocUrl}
          >
            <Plus className="h-4 w-4 mr-2" />
            Add Document
          </Button>
        </Card>

        {documents.length > 0 && (
          <div className="space-y-2 mt-3">
            {documents.map((doc) => (
              <div key={doc.id} className="flex items-center justify-between p-3 bg-card border border-border rounded-lg group">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <div className="w-8 h-8 rounded bg-muted/50 flex items-center justify-center shrink-0">
                    <span className="text-xs font-medium uppercase">{doc.type}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-sm">{doc.title}</p>
                    <p className="text-xs text-muted-foreground truncate">{doc.url}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={() => window.open(doc.url, '_blank')}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ExternalLink className="h-3 w-3 mr-1" />
                    View
                  </Button>
                  <button
                    type="button"
                    onClick={() => handleRemoveDocument(doc.id)}
                    className="p-1 text-destructive opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
