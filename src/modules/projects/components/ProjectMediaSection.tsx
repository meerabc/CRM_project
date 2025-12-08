import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ExternalLink, FileText, Image as ImageIcon } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import ImageSlider from "./ImageSlider";
import { ProjectMedia } from "@/types/project";

// Real media data (used as fallback when project has no media)
const demoProjectMedia = {
  renders: [
    { id: 1, url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/10/Services_render7_5-6.jpg", caption: "Exterior View" },
    { id: 2, url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/10/Services_render6_5-4.jpg", caption: "Interior Design" },
    { id: 3, url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/10/Services_render5_1-1.jpg", caption: "Common Areas" },
  ],
  interactive: [
    { 
      id: 1, 
      title: "Virtual Tour - Main Residence", 
      url: "https://storage.net-fs.com/hosting/7845721/31/",
      thumb: "/placeholder.svg",
      description: "360° immersive walkthrough"
    },
    { 
      id: 2, 
      title: "Virtual Tour - Amenities", 
      url: "https://storage.net-fs.com/hosting/7845721/30",
      thumb: "/placeholder.svg",
      description: "Explore common areas"
    },
  ],
  documents: [
    { id: 1, title: "Floor Planning - Phase 1", url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124.pdf", type: "pdf" as const },
    { id: 2, title: "Floor Planning - Phase 2", url: "http://www.expressive-olive-raccoon.86-107-32-109.cpanel.site/wp-content/uploads/2025/11/BARDONECCHIA_FLOOR-PLANNING_221124-1.pdf", type: "pdf" as const },
  ],
};

interface ProjectMediaSectionProps {
  projectId: string;
  media?: ProjectMedia;
}

export default function ProjectMediaSection({ projectId, media }: ProjectMediaSectionProps) {
  const [sliderOpen, setSliderOpen] = useState(false);
  const [sliderInitialIndex, setSliderInitialIndex] = useState(0);

  // Transform media data to expected format
  const renders = media?.renders?.map((url, index) => ({
    id: index + 1,
    url,
    caption: `Render ${index + 1}`,
  })) || demoProjectMedia.renders;

  const interactive = media?.virtualMedia?.map((item, index) => ({
    id: index + 1,
    title: item.title,
    url: item.url,
    thumb: item.thumb || "/placeholder.svg",
    description: item.description || "",
  })) || demoProjectMedia.interactive;

  const documents = media?.documents?.map((doc, index) => ({
    id: index + 1,
    title: doc.title,
    url: doc.url,
    type: doc.type,
  })) || demoProjectMedia.documents;

  const handleImageClick = (index: number) => {
    setSliderInitialIndex(index);
    setSliderOpen(true);
  };

  return (
    <>
      <Card>
        <CardHeader>
          <CardTitle className="font-display">Visual Media & Project Materials</CardTitle>
          <p className="text-sm text-muted-foreground">Renders, tours, and documentation</p>
        </CardHeader>
        <CardContent>
          <Accordion type="single" collapsible defaultValue="renders" className="space-y-4">
            {/* A. Project Renders / Gallery */}
            <AccordionItem value="renders" className="border border-border rounded-xl bg-card">
              <AccordionTrigger className="px-6 py-4 hover:no-underline">
                <div>
                  <h3 className="text-lg font-display font-medium text-left">Project Renders</h3>
                  <p className="text-sm text-muted-foreground text-left">Click to preview images</p>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="px-6 pb-6">
                  {renders.length > 0 ? (
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                      {renders.map((render, index) => (
                        <button
                          key={render.id}
                          onClick={() => handleImageClick(index)}
                          className="group relative aspect-video overflow-hidden rounded-lg border border-border bg-muted/30 transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        >
                          <img
                            src={render.url}
                            alt={render.caption}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-center justify-center">
                            <ImageIcon className="h-8 w-8 text-card opacity-0 group-hover:opacity-100 transition-opacity" />
                          </div>
                        </button>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-8">No renders available yet.</p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* B. Virtual Tours & Interactive Media */}
            <AccordionItem value="virtual" className="border border-border rounded-xl bg-card">
              <AccordionTrigger className="px-6 py-4 hover:no-underline">
                <div>
                  <h3 className="text-lg font-display font-medium text-left">Virtual Tours & Interactive Experiences</h3>
                  <p className="text-sm text-muted-foreground text-left">Immersive 360° experiences</p>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="px-6 pb-6 space-y-6">
                  {interactive.length > 0 ? (
                    interactive.map((item) => {
                      const is3DVista = item.url.includes('storage.net-fs.com') || item.url.includes('3dvista');
                      const isMatterport = item.url.includes('matterport.com');
                      const embedUrl = is3DVista 
                        ? item.url 
                        : isMatterport 
                          ? item.url.replace('/show/?m=', '/show/?m=') + '&play=1&qs=1&brand=0'
                          : item.url;
                      
                      return (
                        <div key={item.id} className="space-y-3">
                          <div className="flex flex-col gap-2 sm:gap-0 sm:flex-row sm:items-center sm:justify-between">
                            <div>
                              <h4 className="font-medium text-foreground">{item.title}</h4>
                              <p className="text-xs text-muted-foreground">{item.description}</p>
                            </div>
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium text-foreground bg-secondary/10 border border-border rounded-lg hover:bg-secondary/20 transition-colors self-end sm:self-auto"
                            >
                              Open Fullscreen
                              <ExternalLink className="h-4 w-4" />
                            </a>
                          </div>
                          {is3DVista || isMatterport ? (
                            <div className="relative w-full aspect-video overflow-hidden rounded-lg border border-border bg-muted/30">
                              <iframe
                                src={embedUrl}
                                className="absolute inset-0 w-full h-full"
                                frameBorder="0"
                                allow="xr-spatial-tracking; gyroscope; accelerometer; fullscreen"
                                allowFullScreen
                              />
                            </div>
                          ) : (
                            <a
                              href={item.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="block relative w-full aspect-video overflow-hidden rounded-lg border border-border bg-muted/30 hover:scale-105 transition-transform"
                            >
                              <img
                                src={item.thumb}
                                alt={item.title}
                                className="w-full h-full object-cover"
                              />
                            </a>
                          )}
                        </div>
                      );
                    })
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-8">No virtual tours available yet.</p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>

            {/* C. Plans & Documents */}
            <AccordionItem value="plans" className="border border-border rounded-xl bg-card">
              <AccordionTrigger className="px-6 py-4 hover:no-underline">
                <div>
                  <h3 className="text-lg font-display font-medium text-left">Plans & Documents</h3>
                  <p className="text-sm text-muted-foreground text-left">Click to view or download</p>
                </div>
              </AccordionTrigger>
              <AccordionContent>
                <div className="px-6 pb-6">
                  {documents.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      {documents.map((doc) => (
                        <a
                          key={doc.id}
                          href={doc.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="group flex items-center space-x-4 p-4 rounded-lg border border-border bg-card transition-all duration-300 hover:scale-105 hover:shadow-lg"
                        >
                          <div className="flex-shrink-0 w-12 h-12 rounded-lg bg-muted/50 flex items-center justify-center">
                            {doc.type === "pdf" ? (
                              <FileText className="h-6 w-6 text-destructive" />
                            ) : (
                              <ImageIcon className="h-6 w-6 text-secondary" />
                            )}
                          </div>
                          <div className="flex-1 min-w-0">
                            <h4 className="font-medium text-foreground group-hover:text-secondary transition-colors truncate">
                              {doc.title}
                            </h4>
                            <p className="text-xs text-muted-foreground uppercase mt-1">
                              {doc.type}
                            </p>
                          </div>
                          <ExternalLink className="h-4 w-4 text-muted-foreground group-hover:text-secondary transition-colors flex-shrink-0" />
                        </a>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-muted-foreground text-center py-8">No documents available yet.</p>
                  )}
                </div>
              </AccordionContent>
            </AccordionItem>
          </Accordion>
        </CardContent>
      </Card>

      {/* Image Slider Modal */}
      <ImageSlider
        images={renders}
        initialIndex={sliderInitialIndex}
        isOpen={sliderOpen}
        onClose={() => setSliderOpen(false)}
      />
    </>
  );
}
