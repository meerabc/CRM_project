import { UserRole, Permission, FEATURE_LABELS, ROLE_DESCRIPTIONS } from '@/types/users';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { getRoleDefaults } from '@/services/usersService';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';

interface RolesAccessTabProps {
  role: UserRole;
  permissions: Permission[];
  onPermissionsChange: (permissions: Permission[]) => void;
  onRoleChange: (role: UserRole) => void;
}

export default function RolesAccessTab({
  role,
  permissions,
  onPermissionsChange,
  onRoleChange
}: RolesAccessTabProps) {
  const handlePermissionToggle = (
    feature: Permission['feature'],
    action: keyof Omit<Permission, 'feature'>,
    value: boolean
  ) => {
    const updated = permissions.map(p => {
      if (p.feature === feature) {
        return { ...p, [action]: value };
      }
      return p;
    });
    onPermissionsChange(updated);
  };

  const handleApplyPreset = (presetRole: UserRole) => {
    onRoleChange(presetRole);
  };

  return (
    <div className="space-y-6">
      {/* Role Hint */}
      <div className="p-4 bg-muted rounded-lg">
        <div className="flex items-center justify-between mb-2">
          <Badge variant="outline">{role}</Badge>
        </div>
        <p className="text-sm text-muted-foreground">
          {ROLE_DESCRIPTIONS[role]}
        </p>
      </div>

      {/* Preset Buttons */}
      <div className="space-y-2">
        <Label>Quick Presets</Label>
        <div className="flex flex-col sm:flex-row gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleApplyPreset('DEVELOPER')}
          >
            Developer defaults
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleApplyPreset('AGENT')}
          >
            Agent defaults
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => handleApplyPreset('CUSTOMER')}
          >
            Customer defaults
          </Button>
        </div>
        <p className="text-xs text-muted-foreground">
          Apply role defaults, then customize below
        </p>
      </div>

      {/* Permissions Matrix */}
      <div className="space-y-2">
        <Label>Feature Access</Label>
        <div className="rounded-lg border">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Feature</TableHead>
                <TableHead className="text-center">View</TableHead>
                <TableHead className="text-center">Create</TableHead>
                <TableHead className="text-center">Edit</TableHead>
                <TableHead className="text-center">Delete</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {permissions.map((permission) => {
                const hasCreate = permission.create !== undefined;
                const hasEdit = permission.edit !== undefined;
                const hasDel = permission.del !== undefined;
                
                return (
                  <TableRow key={permission.feature}>
                    <TableCell className="font-medium">
                      {FEATURE_LABELS[permission.feature]}
                    </TableCell>
                    <TableCell className="text-center">
                      <Checkbox
                        checked={permission.view}
                        onCheckedChange={(checked) =>
                          handlePermissionToggle(permission.feature, 'view', checked as boolean)
                        }
                      />
                    </TableCell>
                    <TableCell className="text-center">
                      {hasCreate ? (
                        <Checkbox
                          checked={permission.create}
                          onCheckedChange={(checked) =>
                            handlePermissionToggle(permission.feature, 'create', checked as boolean)
                          }
                          disabled={!permission.view}
                        />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {hasEdit ? (
                        <Checkbox
                          checked={permission.edit}
                          onCheckedChange={(checked) =>
                            handlePermissionToggle(permission.feature, 'edit', checked as boolean)
                          }
                          disabled={!permission.view}
                        />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                    <TableCell className="text-center">
                      {hasDel ? (
                        <Checkbox
                          checked={permission.del}
                          onCheckedChange={(checked) =>
                            handlePermissionToggle(permission.feature, 'del', checked as boolean)
                          }
                          disabled={!permission.view}
                        />
                      ) : (
                        <span className="text-muted-foreground">—</span>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </div>
    </div>
  );
}
