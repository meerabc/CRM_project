import { Label } from '@/components/ui/label';
import { Switch } from '@/components/ui/switch';

interface NotificationsTabProps {
  notifications: { [key: string]: boolean };
  onChange: (notifications: { [key: string]: boolean }) => void;
}

const notificationOptions = [
  {
    key: 'opportunityUpdates',
    label: 'Opportunity Updates',
    description: 'Receive notifications when opportunities are created, updated, or moved'
  },
  {
    key: 'activityReminders',
    label: 'Activity Reminders',
    description: 'Get reminders about upcoming activities and follow-ups'
  },
  {
    key: 'documentRequests',
    label: 'Document Requests',
    description: 'Be notified when documents are requested or uploaded'
  }
];

export default function NotificationsTab({ notifications, onChange }: NotificationsTabProps) {
  const handleToggle = (key: string, value: boolean) => {
    onChange({ ...notifications, [key]: value });
  };

  return (
    <div className="space-y-6">
      <div className="p-4 bg-muted rounded-lg">
        <p className="text-sm text-muted-foreground">
          Configure email notification preferences for this user
        </p>
      </div>

      <div className="space-y-4">
        {notificationOptions.map(option => (
          <div key={option.key} className="flex items-start justify-between gap-4">
            <div className="flex-1">
              <Label htmlFor={option.key} className="text-base">
                {option.label}
              </Label>
              <p className="text-sm text-muted-foreground mt-1">
                {option.description}
              </p>
            </div>
            <Switch
              id={option.key}
              checked={notifications[option.key] || false}
              onCheckedChange={(checked) => handleToggle(option.key, checked)}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
