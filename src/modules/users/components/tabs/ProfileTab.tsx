import { User, UserRole, ROLE_DESCRIPTIONS } from '@/types/users';
import { Label } from '@/components/ui/label';
import { Input } from '@/components/ui/input';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Badge } from '@/components/ui/badge';

interface ProfileTabProps {
  formData: Partial<User>;
  onChange: (data: Partial<User>) => void;
  onRoleChange: (role: UserRole) => void;
}

export default function ProfileTab({ formData, onChange, onRoleChange }: ProfileTabProps) {
  const handleInputChange = (field: keyof User, value: string) => {
    onChange({ ...formData, [field]: value });
  };

  const handleRoleSelect = (role: UserRole) => {
    onRoleChange(role);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="firstName">First Name *</Label>
          <Input
            id="firstName"
            value={formData.firstName || ''}
            onChange={(e) => handleInputChange('firstName', e.target.value)}
            placeholder="John"
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="lastName">Last Name *</Label>
          <Input
            id="lastName"
            value={formData.lastName || ''}
            onChange={(e) => handleInputChange('lastName', e.target.value)}
            placeholder="Doe"
          />
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="email">Email *</Label>
        <Input
          id="email"
          type="email"
          value={formData.email || ''}
          onChange={(e) => handleInputChange('email', e.target.value)}
          placeholder="john.doe@example.com"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="phone">Phone (optional)</Label>
        <Input
          id="phone"
          type="tel"
          value={formData.phone || ''}
          onChange={(e) => handleInputChange('phone', e.target.value)}
          placeholder="+39 333 1234567"
        />
      </div>

      <div className="space-y-2">
        <Label htmlFor="role">Role *</Label>
        <Select value={formData.role} onValueChange={handleRoleSelect}>
          <SelectTrigger id="role">
            <SelectValue placeholder="Select role" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="DEVELOPER">Developer</SelectItem>
            <SelectItem value="AGENT">Agent</SelectItem>
            <SelectItem value="CUSTOMER">Customer</SelectItem>
          </SelectContent>
        </Select>
        {formData.role && (
          <p className="text-xs text-muted-foreground mt-2">
            {ROLE_DESCRIPTIONS[formData.role]}
          </p>
        )}
      </div>

      {formData.status && (
        <div className="space-y-2">
          <Label>Status</Label>
          <div>
            <Badge variant={formData.status === 'ACTIVE' ? 'default' : 'secondary'}>
              {formData.status}
            </Badge>
          </div>
        </div>
      )}
    </div>
  );
}
