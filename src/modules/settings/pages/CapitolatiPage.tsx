import { useState, useEffect } from "react";
import { Capitolato } from "@/types/capitolato";
import { capitolatiService } from "@/services/capitolatiService";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { toast } from "@/hooks/use-toast";
import { Plus, Edit, Copy, Power, Trash } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

export default function CapitolatiPage() {
  const [capitolati, setCapitolati] = useState<Capitolato[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteId, setDeleteId] = useState<string | null>(null);

  const fetchCapitolati = async () => {
    try {
      setLoading(true);
      const data = await capitolatiService.listCapitolati();
      setCapitolati(data);
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to load capitolati",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchCapitolati();
  }, []);

  const handleToggleActive = async (id: string, currentStatus: boolean) => {
    try {
      await capitolatiService.toggleCapitolato(id, !currentStatus);
      toast({
        title: "Success",
        description: `Capitolato ${!currentStatus ? "enabled" : "disabled"} successfully`,
      });
      fetchCapitolati();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to update capitolato status",
        variant: "destructive",
      });
    }
  };

  const handleDuplicate = async (id: string) => {
    try {
      await capitolatiService.duplicateCapitolato(id);
      toast({
        title: "Success",
        description: "Capitolato duplicated successfully",
      });
      fetchCapitolati();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to duplicate capitolato",
        variant: "destructive",
      });
    }
  };

  const handleDelete = async () => {
    if (!deleteId) return;

    try {
      await capitolatiService.deleteCapitolato(deleteId);
      toast({
        title: "Success",
        description: "Capitolato deleted successfully",
      });
      fetchCapitolati();
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to delete capitolato",
        variant: "destructive",
      });
    } finally {
      setDeleteId(null);
    }
  };

  if (loading) {
    return (
      <div className="space-y-6 p-8">
        <div className="flex justify-between items-center">
          <Skeleton className="h-10 w-64" />
          <Skeleton className="h-10 w-32" />
        </div>
        <Skeleton className="h-96 w-full" />
      </div>
    );
  }

  return (
    <div className="space-y-6 p-8">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold">Capitolati Management</h1>
          <p className="text-muted-foreground mt-1">
            Manage configuration presets for project units
          </p>
        </div>
        <Button>
          <Plus className="h-4 w-4 mr-2" />
          New Capitolato
        </Button>
      </div>

      <Card>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Name</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Groups</TableHead>
              <TableHead>Options</TableHead>
              <TableHead>Last Updated</TableHead>
              <TableHead className="text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {capitolati.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} className="text-center py-8 text-muted-foreground">
                  No capitolati found. Create one to get started.
                </TableCell>
              </TableRow>
            ) : (
              capitolati.map((cap) => (
                <TableRow key={cap.id}>
                  <TableCell>
                    <div>
                      <div className="font-medium">{cap.name}</div>
                      {cap.description && (
                        <div className="text-sm text-muted-foreground truncate max-w-xs">
                          {cap.description}
                        </div>
                      )}
                    </div>
                  </TableCell>
                  <TableCell>
                    <Badge variant={cap.active ? "default" : "secondary"}>
                      {cap.active ? "Active" : "Inactive"}
                    </Badge>
                  </TableCell>
                  <TableCell>{cap.groups.length}</TableCell>
                  <TableCell>{cap.options.length}</TableCell>
                  <TableCell>
                    {new Date(cap.updatedAt).toLocaleDateString()}
                  </TableCell>
                  <TableCell className="text-right">
                    <div className="flex justify-end gap-2">
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleToggleActive(cap.id, cap.active)}
                        title={cap.active ? "Disable" : "Enable"}
                      >
                        <Power className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => handleDuplicate(cap.id)}
                        title="Duplicate"
                      >
                        <Copy className="h-4 w-4" />
                      </Button>
                      <Button variant="ghost" size="icon" title="Edit">
                        <Edit className="h-4 w-4" />
                      </Button>
                      <Button
                        variant="ghost"
                        size="icon"
                        onClick={() => setDeleteId(cap.id)}
                        title="Delete"
                      >
                        <Trash className="h-4 w-4" />
                      </Button>
                    </div>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </Card>

      <AlertDialog open={!!deleteId} onOpenChange={() => setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete Capitolato</AlertDialogTitle>
            <AlertDialogDescription>
              Are you sure you want to delete this capitolato? This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={handleDelete}>Delete</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
