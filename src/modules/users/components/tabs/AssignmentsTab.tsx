import { useState } from 'react';
import { UserRole } from '@/types/users';
import { Label } from '@/components/ui/label';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { X } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

interface AssignmentsTabProps {
  role: UserRole;
  assignedProjectIds: string[];
  assignedUnitIds: string[];
  onChange: (projectIds: string[], unitIds: string[]) => void;
}

// Mock data for projects and units
const mockProjects = [
  { id: '1', name: 'Residenza Vittoria' },
  { id: '2', name: 'Torre del Mare' },
  { id: '3', name: 'Villa Serena' },
];

const mockUnits = [
  { id: '101', name: 'Apt 101', projectId: '1' },
  { id: '102', name: 'Apt 102', projectId: '1' },
  { id: '103', name: 'Apt 103', projectId: '1' },
  { id: '201', name: 'Unit 201', projectId: '2' },
  { id: '202', name: 'Unit 202', projectId: '2' },
  { id: '301', name: 'Villa A', projectId: '3' },
];

export default function AssignmentsTab({
  role,
  assignedProjectIds,
  assignedUnitIds,
  onChange
}: AssignmentsTabProps) {
  const [selectedProject, setSelectedProject] = useState<string>('');
  const [selectedUnit, setSelectedUnit] = useState<string>('');

  const handleAddProject = () => {
    if (selectedProject && !assignedProjectIds.includes(selectedProject)) {
      onChange([...assignedProjectIds, selectedProject], assignedUnitIds);
      setSelectedProject('');
    }
  };

  const handleRemoveProject = (projectId: string) => {
    // Also remove units from this project
    const unitsToRemove = mockUnits
      .filter(u => u.projectId === projectId)
      .map(u => u.id);
    onChange(
      assignedProjectIds.filter(id => id !== projectId),
      assignedUnitIds.filter(id => !unitsToRemove.includes(id))
    );
  };

  const handleAddUnit = () => {
    if (selectedUnit && !assignedUnitIds.includes(selectedUnit)) {
      onChange(assignedProjectIds, [...assignedUnitIds, selectedUnit]);
      setSelectedUnit('');
    }
  };

  const handleRemoveUnit = (unitId: string) => {
    onChange(assignedProjectIds, assignedUnitIds.filter(id => id !== unitId));
  };

  const availableProjects = mockProjects.filter(
    p => !assignedProjectIds.includes(p.id)
  );

  const availableUnits = mockUnits.filter(
    u => !assignedUnitIds.includes(u.id) && 
         assignedProjectIds.includes(u.projectId)
  );

  if (role === 'DEVELOPER') {
    return (
      <div className="p-4 bg-muted rounded-lg">
        <p className="text-sm text-muted-foreground">
          Developers have full access to all projects and units. Assignments are not required.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="p-4 bg-muted rounded-lg">
        <p className="text-sm text-muted-foreground">
          Assignments scope what this user can see across the app. {role === 'AGENT' ? 'Agents' : 'Customers'} can only access data from their assigned projects and units.
        </p>
      </div>

      {/* Projects */}
      <div className="space-y-3">
        <Label>Assigned Projects</Label>
        <div className="flex flex-col items-end sm:flex-row gap-2">
          <Select value={selectedProject} onValueChange={setSelectedProject}>
            <SelectTrigger className="flex-1">
              <SelectValue placeholder="Select a project..." />
            </SelectTrigger>
            <SelectContent>
              {availableProjects.map(project => (
                <SelectItem key={project.id} value={project.id}>
                  {project.name}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <Button className="w-fit"
            onClick={handleAddProject}
            disabled={!selectedProject}
          >
            Add
          </Button> 
        </div>
        <div className="flex flex-wrap gap-2">
          {assignedProjectIds.map(projectId => {
            const project = mockProjects.find(p => p.id === projectId);
            return (
              <Badge key={projectId} variant="secondary" className="gap-1">
                {project?.name}
                <button
                  onClick={() => handleRemoveProject(projectId)}
                  className="ml-1 hover:text-destructive"
                >
                  <X className="h-3 w-3" />
                </button>
              </Badge>
            );
          })}
          {assignedProjectIds.length === 0 && (
            <p className="text-sm text-muted-foreground">No projects assigned</p>
          )}
        </div>
      </div>

      {/* Units */}
      <div className="space-y-3">
        <Label>Assigned Units</Label>
        {assignedProjectIds.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            Select projects first to assign units
          </p>
        ) : (
          <>
            <div className="flex gap-2">
              <Select value={selectedUnit} onValueChange={setSelectedUnit}>
                <SelectTrigger className="flex-1">
                  <SelectValue placeholder="Select a unit..." />
                </SelectTrigger>
                <SelectContent>
                  {availableUnits.map(unit => {
                    const project = mockProjects.find(p => p.id === unit.projectId);
                    return (
                      <SelectItem key={unit.id} value={unit.id}>
                        {unit.name} ({project?.name})
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </Select>
              <Button
                onClick={handleAddUnit}
                disabled={!selectedUnit}
              >
                Add
              </Button>
            </div>
            <div className="flex flex-wrap gap-2">
              {assignedUnitIds.map(unitId => {
                const unit = mockUnits.find(u => u.id === unitId);
                const project = mockProjects.find(p => p.id === unit?.projectId);
                return (
                  <Badge key={unitId} variant="secondary" className="gap-1">
                    {unit?.name} ({project?.name})
                    <button
                      onClick={() => handleRemoveUnit(unitId)}
                      className="ml-1 hover:text-destructive"
                    >
                      <X className="h-3 w-3" />
                    </button>
                  </Badge>
                );
              })}
              {assignedUnitIds.length === 0 && (
                <p className="text-sm text-muted-foreground">No units assigned</p>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
