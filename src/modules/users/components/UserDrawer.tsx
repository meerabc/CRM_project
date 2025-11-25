import { useState, useEffect } from 'react';
import { useQuery } from '@tanstack/react-query';
import { X } from 'lucide-react';
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from '@/components/ui/sheet';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { getUser, upsertUser, getRoleDefaults } from '@/services/usersService';
import { User, UserRole, Permission } from '@/types/users';
import { toast } from 'sonner';
import ProfileTab from './tabs/ProfileTab';
import RolesAccessTab from './tabs/RolesAccessTab';
import AssignmentsTab from './tabs/AssignmentsTab';
import NotificationsTab from './tabs/NotificationsTab';
import { Button } from '@/components/ui/button';

interface UserDrawerProps {
  open: boolean;
  onClose: () => void;
  userId: string | null;
}

export default function UserDrawer({ open, onClose, userId }: UserDrawerProps) {
  const [activeTab, setActiveTab] = useState('profile');
  const [formData, setFormData] = useState<Partial<User>>({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    role: 'AGENT',
    permissions: getRoleDefaults('AGENT'),
    assignedProjectIds: [],
    assignedUnitIds: [],
    notifications: {
      opportunityUpdates: true,
      activityReminders: true,
      documentRequests: true
    }
  });

  const { data: user, isLoading } = useQuery({
    queryKey: ['user', userId],
    queryFn: () => getUser(userId!),
    enabled: !!userId
  });

  useEffect(() => {
    if (user) {
      setFormData(user);
    } else {
      setFormData({
        firstName: '',
        lastName: '',
        email: '',
        phone: '',
        role: 'AGENT',
        permissions: getRoleDefaults('AGENT'),
        assignedProjectIds: [],
        assignedUnitIds: [],
        notifications: {
          opportunityUpdates: true,
          activityReminders: true,
          documentRequests: true
        }
      });
    }
  }, [user]);

  const handleSave = async () => {
    try {
      if (!formData.firstName || !formData.lastName || !formData.email) {
        toast.error('Please fill in all required fields');
        return;
      }

      await upsertUser(formData);
      toast.success(userId ? 'User updated successfully' : 'User created successfully');
      onClose();
    } catch (error) {
      toast.error('Failed to save user');
    }
  };

  const handleRoleChange = (role: UserRole) => {
    // Set default notifications based on role
    const defaultNotifications = role === 'CUSTOMER' 
      ? {
          opportunityUpdates: false,
          activityReminders: true,
          documentRequests: true
        }
      : {
          opportunityUpdates: true,
          activityReminders: true,
          documentRequests: true
        };

    setFormData({
      ...formData,
      role,
      permissions: getRoleDefaults(role),
      notifications: defaultNotifications
    });
  };

  const handlePermissionsChange = (permissions: Permission[]) => {
    setFormData({ ...formData, permissions });
  };

  const handleAssignmentsChange = (
    assignedProjectIds: string[],
    assignedUnitIds: string[]
  ) => {
    setFormData({ ...formData, assignedProjectIds, assignedUnitIds });
  };

  const handleNotificationsChange = (notifications: { [key: string]: boolean }) => {
    setFormData({ ...formData, notifications });
  };

  return (
    <Sheet open={open} onOpenChange={onClose}>
      <SheetContent className="sm:max-w-2xl overflow-y-auto">
        <SheetHeader className="pb-4 border-b">
          <div className="flex items-center justify-between">
            <SheetTitle>
              {userId ? 'Edit User' : 'Create New User'}
            </SheetTitle>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="h-4 w-4" />
            </Button>
          </div>
        </SheetHeader>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="mt-6">
          <TabsList className="grid w-full grid-cols-4">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="roles">Roles & Access</TabsTrigger>
            <TabsTrigger value="assignments">Assignments</TabsTrigger>
            <TabsTrigger value="notifications">Notifications</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-4 mt-6">
            <ProfileTab
              formData={formData}
              onChange={setFormData}
              onRoleChange={handleRoleChange}
            />
          </TabsContent>

          <TabsContent value="roles" className="space-y-4 mt-6">
            <RolesAccessTab
              role={formData.role!}
              permissions={formData.permissions || []}
              onPermissionsChange={handlePermissionsChange}
              onRoleChange={handleRoleChange}
            />
          </TabsContent>

          <TabsContent value="assignments" className="space-y-4 mt-6">
            <AssignmentsTab
              role={formData.role!}
              assignedProjectIds={formData.assignedProjectIds || []}
              assignedUnitIds={formData.assignedUnitIds || []}
              onChange={handleAssignmentsChange}
            />
          </TabsContent>

          <TabsContent value="notifications" className="space-y-4 mt-6">
            <NotificationsTab
              notifications={formData.notifications || {}}
              onChange={handleNotificationsChange}
            />
          </TabsContent>
        </Tabs>

        <div className="flex justify-end gap-3 pt-6 border-t mt-6">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSave}>
            {userId ? 'Save Changes' : 'Create User'}
          </Button>
        </div>
      </SheetContent>
    </Sheet>
  );
}
