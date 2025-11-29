import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Search, UserPlus, Users as UsersIcon } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { UserRole } from '@/types/users';
import { usersService } from '@/services/usersService';
import UsersTable from '@/modules/users/components/UsersTable';
import UserDrawer from '@/modules/users/components/UserDrawer';

export default function SettingsUsers() {
  const [search, setSearch] = useState('');
  const [roleFilter, setRoleFilter] = useState<UserRole | 'all'>('all');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [editUserId, setEditUserId] = useState<string | undefined>();

  const { data: users = [], isLoading, refetch } = useQuery({
    queryKey: ['users', search, roleFilter, statusFilter],
    queryFn: () => usersService.listUsers({
      search,
      role: roleFilter === 'all' ? undefined : roleFilter,
      status: statusFilter === 'all' ? undefined : statusFilter
    })
  });

  const handleCreateNew = () => {
    setEditUserId(undefined);
    setDrawerOpen(true);
  };

  const handleQuickAdd = (role: UserRole) => {
    setEditUserId(undefined);
    setDrawerOpen(true);
    // The drawer will pick up the role from context
  };

  const handleEdit = (userId: string) => {
    setEditUserId(userId);
    setDrawerOpen(true);
  };

  const handleDrawerClose = () => {
    setDrawerOpen(false);
    setEditUserId(undefined);
    refetch();
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-5 xl:gap-0 xl:flex-row items-start justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">User Management</h2>
          <p className="text-muted-foreground mt-1">
            Manage users, roles, permissions, and access control
          </p>
        </div>
        <div className="flex flex-col gap-2 md:flex-row md:flex-wrap w-full">
          <div className="flex flex-col sm:flex-row gap-2 flex-1 min-w-0">
            <Button className="w-full sm:flex-1 sm:min-w-[140px]" variant="outline" size="sm" onClick={() => handleQuickAdd('DEVELOPER')}>
              <UserPlus className="h-4 w-4 mr-2 shrink-0" />
              <span className="whitespace-nowrap">Quick Add Developer</span>
            </Button>
            <Button className="w-full sm:flex-1 sm:min-w-[140px]" variant="outline" size="sm" onClick={() => handleQuickAdd('AGENT')}>
              <UserPlus className="h-4 w-4 mr-2 shrink-0" />
              <span className="whitespace-nowrap">Quick Add Agent</span>
            </Button>
          </div>
          <div className="flex flex-col sm:flex-row gap-2 flex-1 min-w-0">
            <Button className="w-full sm:flex-1 sm:min-w-[140px]" variant="outline" size="sm" onClick={() => handleQuickAdd('CUSTOMER')}>
              <UserPlus className="h-4 w-4 mr-2 shrink-0" />
              <span className="whitespace-nowrap">Quick Add Customer</span>
            </Button>
            <Button className="w-full sm:flex-1 sm:min-w-[100px]" onClick={handleCreateNew}>
              <UsersIcon className="h-4 w-4 mr-2 shrink-0" />
              <span className="whitespace-nowrap">New User</span>
            </Button>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col gap-4 md:flex-row">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            placeholder="Search users..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="pl-10"
          />
        </div>
        
        <div className="flex flex-col sm:flex-row sm:flex-wrap gap-4">
          <Select value={roleFilter} onValueChange={(value) => setRoleFilter(value as UserRole | 'all')}>
            <SelectTrigger className="w-full sm:min-w-[200px] sm:flex-1">
              <SelectValue placeholder="Filter by role" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Roles</SelectItem>
              <SelectItem value="DEVELOPER">Developer</SelectItem>
              <SelectItem value="AGENT">Agent</SelectItem>
              <SelectItem value="CUSTOMER">Customer</SelectItem>
              <SelectItem value="CONSTRUCTION_SUPERVISOR">Construction Supervisor</SelectItem>
              <SelectItem value="FINANCE_CFO">Finance/CFO</SelectItem>
              <SelectItem value="MARKETING_MANAGER">Marketing Manager</SelectItem>
              <SelectItem value="ADMIN">Admin</SelectItem>
            </SelectContent>
          </Select>

          <Select value={statusFilter} onValueChange={setStatusFilter}>
            <SelectTrigger className="w-full sm:min-w-[180px] sm:flex-1">
              <SelectValue placeholder="Filter by status" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All Statuses</SelectItem>
              <SelectItem value="ACTIVE">Active</SelectItem>
              <SelectItem value="INVITED">Invited</SelectItem>
              <SelectItem value="DISABLED">Disabled</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      {/* Users Table */}
      <UsersTable
        users={users}
        isLoading={isLoading}
        onEdit={handleEdit}
        onRefresh={refetch}
      />

      {/* User Drawer */}
      <UserDrawer
        open={drawerOpen}
        onClose={handleDrawerClose}
        userId={editUserId}
      />
    </div>
  );
}
