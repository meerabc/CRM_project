import { MoreHorizontal, Mail, Ban, CheckCircle } from 'lucide-react';
import { User } from '@/types/users';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Skeleton } from '@/components/ui/skeleton';
import { disableUser, sendInvite } from '@/services/usersService';
import { toast } from 'sonner';

interface UsersTableProps {
  users: User[];
  isLoading: boolean;
  onEdit: (userId: string) => void;
  onRefresh: () => void;
}

export default function UsersTable({ users, isLoading, onEdit, onRefresh }: UsersTableProps) {
  const handleDisableToggle = async (userId: string) => {
    try {
      await disableUser(userId);
      toast.success('User status updated');
      onRefresh();
    } catch (error) {
      toast.error('Failed to update user status');
    }
  };

  const handleResendInvite = async (userId: string) => {
    try {
      await sendInvite(userId);
      toast.success('Invitation sent successfully');
      onRefresh();
    } catch (error) {
      toast.error('Failed to send invitation');
    }
  };

  const getInitials = (user: User) => {
    return `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();
  };

  const getRoleBadgeVariant = (role: User['role']) => {
    switch (role) {
      case 'DEVELOPER': return 'default';
      case 'AGENT': return 'secondary';
      case 'CUSTOMER': return 'outline';
    }
  };

  const getStatusBadgeVariant = (status: User['status']) => {
    switch (status) {
      case 'ACTIVE': return 'default';
      case 'INVITED': return 'secondary';
      case 'DISABLED': return 'outline';
    }
  };

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  return (
    <div className="rounded-lg border bg-card">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead>User</TableHead>
            <TableHead>Role</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Assigned</TableHead>
            <TableHead>Last Login</TableHead>
            <TableHead className="text-right">Actions</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {users.length === 0 ? (
            <TableRow>
              <TableCell colSpan={6} className="text-center text-muted-foreground py-8">
                No users found
              </TableCell>
            </TableRow>
          ) : (
            users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-3">
                    <Avatar>
                      <AvatarFallback className="bg-secondary text-secondary-foreground">
                        {getInitials(user)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <div className="font-medium">
                        {user.firstName} {user.lastName}
                      </div>
                      <div className="text-xs text-muted-foreground">{user.email}</div>
                    </div>
                  </div>
                </TableCell>
                <TableCell>
                  <Badge variant={getRoleBadgeVariant(user.role)}>
                    {user.role}
                  </Badge>
                </TableCell>
                <TableCell>
                  <Badge variant={getStatusBadgeVariant(user.status)}>
                    {user.status}
                  </Badge>
                </TableCell>
                <TableCell>
                  <div className="text-sm">
                    {user.assignedProjectIds?.length || 0} projects,{' '}
                    {user.assignedUnitIds?.length || 0} units
                  </div>
                </TableCell>
                <TableCell>
                  <div className="text-sm text-muted-foreground">
                    {user.lastLoginAt
                      ? new Date(user.lastLoginAt).toLocaleDateString()
                      : user.invitedAt
                      ? `Invited ${new Date(user.invitedAt).toLocaleDateString()}`
                      : '—'}
                  </div>
                </TableCell>
                <TableCell className="text-right">
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem onClick={() => onEdit(user.id)}>
                        Edit
                      </DropdownMenuItem>
                      {user.status === 'INVITED' && (
                        <DropdownMenuItem onClick={() => handleResendInvite(user.id)}>
                          <Mail className="h-4 w-4 mr-2" />
                          Resend Invite
                        </DropdownMenuItem>
                      )}
                      <DropdownMenuItem onClick={() => handleDisableToggle(user.id)}>
                        {user.status === 'DISABLED' ? (
                          <>
                            <CheckCircle className="h-4 w-4 mr-2" />
                            Enable
                          </>
                        ) : (
                          <>
                            <Ban className="h-4 w-4 mr-2" />
                            Disable
                          </>
                        )}
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </TableCell>
              </TableRow>
            ))
          )}
        </TableBody>
      </Table>
    </div>
  );
}
