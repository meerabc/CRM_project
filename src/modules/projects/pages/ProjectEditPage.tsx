import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { projectFormSchema, type ProjectFormData, type AssignedUser, type UnitCreateInput, type VirtualMediaItem, type DocumentItem } from "@/types/project";
import { Capitolato, ProjectCapitolato } from "@/types/capitolato";
import { projectService } from "@/services/projectService";
import { capitolatiService } from "@/services/capitolatiService";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/hooks/use-toast";
import { ArrowLeft, Save, Upload, FileText } from "lucide-react";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { ProjectStatus } from "@/types/project";
import UnitsGridEditor from "../components/UnitsGridEditor";
import PermissionsEditor from "../components/PermissionsEditor";
import CapitolatoConfigurator from "../components/CapitolatoConfigurator";
import MediaUploadSection from "../components/MediaUploadSection";
import BreadcrumbNav from "@/components/ui/breadcrumb-nav";
import { Label } from "@/components/ui/label";

export default function ProjectEditPage() {
  const navigate = useNavigate();
  const { projectId } = useParams<{ projectId: string }>();
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [assignedUsers, setAssignedUsers] = useState<AssignedUser[]>([]);
  const [units, setUnits] = useState<UnitCreateInput[]>([]);
  const [capitolati, setCapitolati] = useState<Capitolato[]>([]);
  const [selectedCapitolatoId, setSelectedCapitolatoId] = useState<string>("");
  const [projectName, setProjectName] = useState("");
  const [projectCapitolato, setProjectCapitolato] = useState<ProjectCapitolato[] | ProjectCapitolato | null>(null);
  const [websiteUrl, setWebsiteUrl] = useState("");
  const [landingPageUrl, setLandingPageUrl] = useState("");
  const [projectGallery, setProjectGallery] = useState<string[]>([]);
  const [projectBrochure, setProjectBrochure] = useState("");
  const [virtualMedia, setVirtualMedia] = useState<VirtualMediaItem[]>([]);
  const [documents, setDocuments] = useState<DocumentItem[]>([]);

  const form = useForm<ProjectFormData>({
    resolver: zodResolver(projectFormSchema),
  });

  useEffect(() => {
    const fetchData = async () => {
      if (!projectId) return;

      try {
        setLoading(true);
        const [project, caps] = await Promise.all([
          projectService.getProjectById(projectId),
          capitolatiService.listCapitolati(),
        ]);

        if (!project) {
          toast({
            title: "Error",
            description: "Project not found",
            variant: "destructive",
          });
          navigate("/projects");
          return;
        }

        setProjectName(project.name);
        setCapitolati(caps.filter(c => c.active));
        setAssignedUsers(project.assignedUsers || []);
        setSelectedCapitolatoId(project.defaultCapitolatoId || "");
        setWebsiteUrl(project.websiteUrl || "");
        setLandingPageUrl(project.landingPageUrl || "");
        setProjectGallery(project.projectGallery || []);
        setProjectBrochure(project.projectBrochure || "");
        setVirtualMedia(project.media?.virtualMedia || []);
        setDocuments(project.media?.documents || []);

        form.reset({
          name: project.name,
          location: project.location,
          status: project.status,
          startDate: project.startDate,
          endDate: project.endDate,
          manager: project.manager,
          units: project.units,
          budget: project.budget,
          description: project.description || "",
        });
      } catch (error) {
        toast({
          title: "Error",
          description: "Failed to load project",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [projectId, navigate, form]);

  const handleGalleryUpload = () => {
    // Mock upload
    const mockUrl = `https://storage.example.com/gallery-${Date.now()}.jpg`;
    setProjectGallery([...projectGallery, mockUrl]);
    toast({
      title: "Image uploaded",
      description: "Gallery image added successfully (mock)",
    });
  };

  const handleBrochureUpload = () => {
    // Mock upload
    const mockUrl = `https://storage.example.com/brochure-${Date.now()}.pdf`;
    setProjectBrochure(mockUrl);
    toast({
      title: "Brochure uploaded",
      description: "Project brochure added successfully (mock)",
    });
  };

  const avgUnitSurface = units.length > 0
    ? units.reduce((sum, u) => sum + u.surface, 0) / units.length
    : 80;

  const onSubmit = async (data: ProjectFormData) => {
    if (!projectId) return;

    setIsSubmitting(true);

    try {
      await projectService.updateProject(projectId, data);

      // Bulk upsert units if any
      if (units.length > 0) {
        await projectService.bulkUpsertUnits(projectId, units);
      }

      toast({
        title: "Success",
        description: "Project updated successfully",
      });

      navigate(`/projects/${projectId}/details`);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update project",
        variant: "destructive",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-background p-8 space-y-6">
        <Skeleton className="h-8 w-96" />
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background sm:p-8 space-y-6">
      <BreadcrumbNav
        items={[
          { label: "Projects", href: "/projects" },
          { label: projectName, href: `/projects/${projectId}/details` },
          { label: "Edit", href: `/projects/${projectId}/edit` },
        ]}
      />

      <div className="flex flex-col gap-2 sm:flex-row sm:justify-between sm:items-center">
        <div>
          <h1 className="text-3xl font-bold">Edit Project</h1>
          <p className="text-muted-foreground mt-1">
            Update project details, units, and configurations
          </p>
        </div>
        <Button className="self-end sm:self-auto" variant="outline" onClick={() => navigate(`/projects/${projectId}/details`)}>
          <ArrowLeft className="h-4 w-4 mr-2" />
          Back to Details
        </Button>
      </div>

      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
          <Accordion
            type="multiple"
            defaultValue={["basics"]}
            className="space-y-4"
          >
            {/* Project Basics */}
            <AccordionItem value="basics">
              <Card>
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <h2 className="text-xl font-display font-semibold">Project Basics</h2>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-6 pb-6 space-y-6">

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <FormField
                control={form.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Name *</FormLabel>
                    <FormControl>
                      <Input placeholder="Sunset Heights Residences" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="location"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Location *</FormLabel>
                    <FormControl>
                      <Input placeholder="Downtown District, Manhattan" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="status"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Status *</FormLabel>
                    <Select onValueChange={field.onChange} value={field.value}>
                      <FormControl>
                        <SelectTrigger>
                          <SelectValue />
                        </SelectTrigger>
                      </FormControl>
                      <SelectContent>
                        <SelectItem value={ProjectStatus.DESIGN}>Design</SelectItem>
                        <SelectItem value={ProjectStatus.PERMIT_REQUEST}>Permit Request</SelectItem>
                        <SelectItem value={ProjectStatus.UNDER_CONSTRUCTION}>Under Construction</SelectItem>
                        <SelectItem value={ProjectStatus.OCCUPANCY}>Occupancy</SelectItem>
                      </SelectContent>
                    </Select>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="manager"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Project Manager *</FormLabel>
                    <FormControl>
                      <Input placeholder="Sarah Mitchell" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="startDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Start Date *</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="endDate"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>End Date *</FormLabel>
                    <FormControl>
                      <Input type="date" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="units"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Total Units *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(parseInt(e.target.value) || 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />

              <FormField
                control={form.control}
                name="budget"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Budget (€) *</FormLabel>
                    <FormControl>
                      <Input
                        type="number"
                        {...field}
                        onChange={(e) => field.onChange(parseFloat(e.target.value) || 0)}
                      />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
            </div>

                    <div>
                      <FormLabel>Default Specifications (Optional)</FormLabel>
                      <Select value={selectedCapitolatoId} onValueChange={setSelectedCapitolatoId}>
                        <SelectTrigger>
                          <SelectValue placeholder="Select a capitolato preset" />
                        </SelectTrigger>
                        <SelectContent>
                          {capitolati.map((cap) => (
                            <SelectItem key={cap.id} value={cap.id}>
                              {cap.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                      <p className="text-sm text-muted-foreground mt-1">
                        Units will inherit this capitolato unless overridden individually
                      </p>
                    </div>

                    {/* Website & Landing Page */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Website URL</Label>
                        <Input
                          placeholder="https://project-website.com"
                          value={websiteUrl}
                          onChange={(e) => setWebsiteUrl(e.target.value)}
                        />
                      </div>
                      <div className="space-y-2">
                        <Label>Landing Page URL</Label>
                        <Input
                          placeholder="https://landing.project.com"
                          value={landingPageUrl}
                          onChange={(e) => setLandingPageUrl(e.target.value)}
                        />
                      </div>
                    </div>

                    {/* Project Gallery */}
                    <div className="space-y-2">
                      <Label>Project Gallery</Label>
                      <div className="flex gap-2">
                        <Input
                          placeholder="Upload images (JPG, PNG, WebP - max 5MB)"
                          disabled
                        />
                        <Button type="button" onClick={handleGalleryUpload}>
                          <Upload className="h-4 w-4" />
                        </Button>
                      </div>
                      {projectGallery.length > 0 && (
                        <div className="flex gap-2 flex-wrap">
                          {projectGallery.map((url, i) => (
                            <div key={i} className="w-20 h-20 bg-muted rounded flex items-center justify-center text-xs">
                              Image {i + 1}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Project Brochure */}
                    <div className="space-y-2">
                      <Label>Project Brochure (PDF)</Label>
                      <div className="flex gap-2">
                        <Input
                          placeholder={projectBrochure || "Upload PDF (max 20MB)"}
                          value={projectBrochure}
                          onChange={(e) => setProjectBrochure(e.target.value)}
                        />
                        <Button type="button" onClick={handleBrochureUpload}>
                          <FileText className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </AccordionContent>
              </Card>
            </AccordionItem>

            {/* Configure Specifications */}
            <AccordionItem value="capitolato">
              <Card>
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <div>
                    <h2 className="text-xl font-display font-semibold">Specifications</h2>
                    <p className="text-sm text-muted-foreground mt-1">Technical specs & materials</p>
                  </div>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-6 pb-6">
                    <CapitolatoConfigurator
                      onSave={(newSpec) => {
                        setProjectCapitolato((prev) => {
                          const prevArray = Array.isArray(prev) ? prev : (prev ? [prev] : []);
                          return [...prevArray, newSpec];
                        });
                      }}
                      avgUnitSurface={avgUnitSurface}
                      savedSpecifications={Array.isArray(projectCapitolato) ? projectCapitolato : (projectCapitolato ? [projectCapitolato] : [])}
                      onSetDefault={(id) => {
                        setProjectCapitolato((prev) => {
                          const prevArray = Array.isArray(prev) ? prev : (prev ? [prev] : []);
                          return prevArray.map((spec) => ({
                            ...spec,
                            isDefault: spec.id === id,
                          }));
                        });
                      }}
                    />
                  </div>
                </AccordionContent>
              </Card>
            </AccordionItem>

            {/* Add Residential Units */}
            <AccordionItem value="units">
              <Card>
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <h2 className="text-xl font-display font-semibold">Add Residential Units</h2>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-6 pb-6">
                    <UnitsGridEditor
                      units={units}
                      onChange={setUnits}
                      capitolati={capitolati.map(c => ({ id: c.id, name: c.name }))}
                      defaultCapitolatoId={selectedCapitolatoId}
                    />
                  </div>
                </AccordionContent>
              </Card>
            </AccordionItem>

            {/* Description & Attachments */}
            <AccordionItem value="description">
              <Card>
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <h2 className="text-xl font-display font-semibold">Description & Attachments</h2>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-6 pb-6 space-y-6">
                    <FormField
                      control={form.control}
                      name="description"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Project Description</FormLabel>
                          <FormControl>
                            <Textarea
                              placeholder="Enter detailed project description..."
                              rows={6}
                              {...field}
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                  </div>
                </AccordionContent>
              </Card>
            </AccordionItem>

            {/* Media & Documents */}
            <AccordionItem value="media">
              <Card>
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <h2 className="text-xl font-display font-semibold">Media & Documents</h2>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-6 pb-6">
                    <p className="text-sm text-muted-foreground mb-6">
                      Upload project renders, add virtual tours, and attach technical documents
                    </p>
                    <MediaUploadSection
                      projectGallery={projectGallery}
                      onGalleryChange={setProjectGallery}
                      virtualMedia={virtualMedia}
                      onVirtualMediaChange={setVirtualMedia}
                      documents={documents}
                      onDocumentsChange={setDocuments}
                    />
                  </div>
                </AccordionContent>
              </Card>
            </AccordionItem>

            {/* Permissions */}
            <AccordionItem value="permissions">
              <Card>
                <AccordionTrigger className="px-6 py-4 hover:no-underline">
                  <h2 className="text-xl font-display font-semibold">Permissions</h2>
                </AccordionTrigger>
                <AccordionContent>
                  <div className="px-6 pb-6">
                    <p className="text-sm text-muted-foreground mb-4">
                      Select users who can access this project and configure their edit permissions
                    </p>
                    <PermissionsEditor
                      assignedUsers={assignedUsers}
                      onChange={setAssignedUsers}
                    />
                  </div>
                </AccordionContent>
              </Card>
            </AccordionItem>
          </Accordion>

          <div className="flex justify-end gap-4 mt-6">
            <Button
              type="button"
              variant="outline"
              onClick={() => navigate(`/projects/${projectId}/details`)}
              disabled={isSubmitting}
            >
              Cancel
            </Button>
            <Button type="submit" disabled={isSubmitting}>
              <Save className="h-4 w-4 mr-2" />
              {isSubmitting ? "Updating..." : "Update Project"}
            </Button>
          </div>
        </form>
      </Form>
    </div>
  );
}
