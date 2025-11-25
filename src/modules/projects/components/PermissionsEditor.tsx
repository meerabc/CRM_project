import { useState, useEffect } from "react";
import { AssignedUser } from "@/types/project";
import { projectService } from "@/services/projectService";
import { Card } from "@/components/ui/card";
import { Checkbox } from "@/components/ui/checkbox";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
interface PermissionsEditorProps {
  assignedUsers: AssignedUser[];
  onChange: (users: AssignedUser[]) => void;
}
export default function PermissionsEditor({
  assignedUsers,
  onChange
}: PermissionsEditorProps) {
  const [availableUsers, setAvailableUsers] = useState<AssignedUser[]>([]);
  const [loading, setLoading] = useState(true);
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const users = await projectService.listAssignableUsers();
        setAvailableUsers(users);
      } catch (error) {
        console.error("Failed to fetch users", error);
      } finally {
        setLoading(false);
      }
    };
    fetchUsers();
  }, []);
  const handleToggleUser = (userId: string, checked: boolean) => {
    if (checked) {
      const user = availableUsers.find(u => u.userId === userId);
      if (user) {
        onChange([...assignedUsers, user]);
      }
    } else {
      onChange(assignedUsers.filter(u => u.userId !== userId));
    }
  };
  const handleToggleEdit = (userId: string, canEdit: boolean) => {
    onChange(assignedUsers.map(u => u.userId === userId ? {
      ...u,
      canEdit
    } : u));
  };
  if (loading) {
    return <Card className="p-6 space-y-4">
        <Skeleton className="h-6 w-32" />
        <Skeleton className="h-20 w-full" />
      </Card>;
  }
  return <Card className="p-6 space-y-4">
      
      

      <div className="space-y-3">
        {availableUsers.map(user => {
        const isAssigned = assignedUsers.some(u => u.userId === user.userId);
        const assignedUser = assignedUsers.find(u => u.userId === user.userId);
        return <div key={user.userId} className="flex items-center justify-between p-3 border rounded-lg">
              <div className="flex items-center gap-3">
                <Checkbox checked={isAssigned} onCheckedChange={checked => handleToggleUser(user.userId, checked as boolean)} />
                <div>
                  <div className="font-medium">{user.name}</div>
                  <Badge variant="outline" className="text-xs">
                    {user.role}
                  </Badge>
                </div>
              </div>

              {isAssigned && <div className="flex items-center gap-2">
                  <Checkbox checked={assignedUser?.canEdit || false} onCheckedChange={checked => handleToggleEdit(user.userId, checked as boolean)} />
                  <span className="text-sm text-muted-foreground">Can edit</span>
                </div>}
            </div>;
      })}
      </div>
    </Card>;
}