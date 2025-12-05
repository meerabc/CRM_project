import { useEffect, useRef } from 'react';
import { MoreHorizontal, Mail, Ban, CheckCircle } from 'lucide-react';
import { User } from '@/types/users';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Card, CardContent } from '@/components/ui/card';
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
  const dropdownRefs = useRef<HTMLDivElement[]>([]);

  // Hide all dropdowns on window resize
  useEffect(() => {
    const handleResize = () => {
      dropdownRefs.current.forEach((el) => {
        if (el) el.classList.add('hidden');
      });
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  const handleDisableToggle = async (userId: string) => {
    try {
      await disableUser(userId);
      toast.success('User status updated');
      onRefresh();
    } catch {
      toast.error('Failed to update user status');
    }
  };

  const handleResendInvite = async (userId: string) => {
    try {
      await sendInvite(userId);
      toast.success('Invitation sent successfully');
      onRefresh();
    } catch {
      toast.error('Failed to send invitation');
    }
  };

  const getInitials = (user: User) =>
    `${user.firstName[0]}${user.lastName[0]}`.toUpperCase();

  const getRoleBadgeVariant = (role: User['role']) => {
    switch (role) {
      case 'DEVELOPER':
        return 'default';
      case 'AGENT':
        return 'secondary';
      case 'CUSTOMER':
        return 'outline';
    }
  };

  const getStatusBadgeVariant = (status: User['status']) => {
    switch (status) {
      case 'ACTIVE':
        return 'default';
      case 'INVITED':
        return 'secondary';
      case 'DISABLED':
        return 'outline';
    }
  };

  const renderUserActions = (user: User, isMobile: boolean) => (
    <div className={isMobile ? 'md:hidden' : 'hidden md:block'}>
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon">
            <MoreHorizontal className="h-4 w-4" />
          </Button>
        </DropdownMenuTrigger>

        <DropdownMenuContent
          align="end"
          ref={(el) => {
            if (el && !dropdownRefs.current.includes(el)) {
              dropdownRefs.current.push(el);
            }
          }}
        >
          <DropdownMenuItem onClick={() => onEdit(user.id)}>Edit</DropdownMenuItem>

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
    </div>
  );

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[...Array(5)].map((_, i) => (
          <Skeleton key={i} className="h-16 w-full" />
        ))}
      </div>
    );
  }

  if (users.length === 0) {
    return (
      <div className="rounded-lg border bg-card p-8 text-center text-muted-foreground">
        No users found
      </div>
    );
  }

  return (
    <>
      {/* Mobile Card View- visible on screens < 768px * */}
      <div className="block md:hidden space-y-3">
        {users.map((user) => (
          <Card key={user.id} className="overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <Avatar>
                    <AvatarFallback className="bg-secondary text-secondary-foreground">
                      {getInitials(user)}
                    </AvatarFallback>
                  </Avatar>
                  <div className="flex-1 min-w-0">
                    <div className="font-medium truncate">
                      {user.firstName} {user.lastName}
                    </div>
                    <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                  </div>
                </div>

                {renderUserActions(user, true)}
              </div>

              <div className="mt-4 flex flex-wrap gap-2 items-center">
                <Badge variant={getRoleBadgeVariant(user.role)} className="text-xs">
                  {user.role}
                </Badge>
                <Badge variant={getStatusBadgeVariant(user.status)} className="text-xs">
                  {user.status}
                </Badge>
              </div>

              <div className="mt-3 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-muted-foreground">Assigned:</span>
                  <span className="font-medium">
                    {user.assignedProjectIds?.length || 0} projects,{' '}
                    {user.assignedUnitIds?.length || 0} units
                  </span>
                </div>

                <div className="flex justify-between">
                  <span className="text-muted-foreground">Last Login:</span>
                  <span>
                    {user.lastLoginAt
                      ? new Date(user.lastLoginAt).toLocaleDateString()
                      : user.invitedAt
                      ? `Invited ${new Date(user.invitedAt).toLocaleDateString()}`
                      : '—'}
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Desktop Table View */}
      <div className="hidden md:block rounded-lg border bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[25%]">User</TableHead>
              <TableHead className="w-[15%]">Role</TableHead>
              <TableHead className="w-[12%]">Status</TableHead>
              <TableHead className="w-[18%]">Assigned</TableHead>
              <TableHead className="w-[15%]">Last Login</TableHead>
              <TableHead className="w-[15%] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>

          <TableBody>
            {users.map((user) => (
              <TableRow key={user.id}>
                <TableCell>
                  <div className="flex items-center gap-2 sm:gap-3 min-w-0">
                    <Avatar className="shrink-0">
                      <AvatarFallback className="bg-secondary text-secondary-foreground">
                        {getInitials(user)}
                      </AvatarFallback>
                    </Avatar>

                    <div className="min-w-0 flex-1">
                      <div className="font-medium truncate">
                        {user.firstName} {user.lastName}
                      </div>
                      <div className="text-xs text-muted-foreground truncate">{user.email}</div>
                    </div>
                  </div>
                </TableCell>

                <TableCell>
                  <Badge variant={getRoleBadgeVariant(user.role)} className="text-xs whitespace-nowrap">
                    {user.role}
                  </Badge>
                </TableCell>

                <TableCell>
                  <Badge variant={getStatusBadgeVariant(user.status)} className="text-xs whitespace-nowrap">
                    {user.status}
                  </Badge>
                </TableCell>

                <TableCell>
                  <div className="text-sm break-words">
                    {user.assignedProjectIds?.length || 0} projects,{' '}
                    {user.assignedUnitIds?.length || 0} units
                  </div>
                </TableCell>

                <TableCell>
                  <div className="text-sm text-muted-foreground break-words">
                    {user.lastLoginAt
                      ? new Date(user.lastLoginAt).toLocaleDateString()
                      : user.invitedAt
                      ? `Invited ${new Date(user.invitedAt).toLocaleDateString()}`
                      : '—'}
                  </div>
                </TableCell>

                <TableCell className="text-right">
                  {renderUserActions(user, false)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </>
  );
}
