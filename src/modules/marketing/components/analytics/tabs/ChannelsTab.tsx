import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";

const channelCards = [
  {
    channel: "Google Ads",
    spend: "€42,580",
    leads: 485,
    cpl: "€87.80",
    ctr: "3.2%",
    conversion: "24.8%",
    appointments: 120,
    dropOff: "12.4%",
  },
  {
    channel: "Meta Ads",
    spend: "€35,240",
    leads: 392,
    cpl: "€89.90",
    ctr: "2.8%",
    conversion: "22.1%",
    appointments: 87,
    dropOff: "15.2%",
  },
  {
    channel: "LinkedIn Ads",
    spend: "€18,560",
    leads: 148,
    cpl: "€125.40",
    ctr: "1.9%",
    conversion: "28.4%",
    appointments: 42,
    dropOff: "9.8%",
  },
  {
    channel: "Organic Search",
    spend: "€0",
    leads: 267,
    cpl: "€0",
    ctr: "4.5%",
    conversion: "18.2%",
    appointments: 49,
    dropOff: "18.7%",
  },
];

const campaignBreakdown = [
  {
    campaign: "Spring Launch - Residenza Verde",
    channel: "Google Ads",
    spend: "€12,450",
    leads: 142,
    cpl: "€87.68",
    ctr: "3.8%",
    conversion: "28.4%",
    project: "Residenza Verde",
  },
  {
    campaign: "Torre Marina - Property Showcase",
    channel: "Meta Ads",
    spend: "€10,000",
    leads: 118,
    cpl: "€87.12",
    ctr: "3.2%",
    conversion: "24.6%",
    project: "Torre Marina",
  },
  {
    campaign: "Vista Lago - Lakefront Living",
    channel: "Google Ads",
    spend: "€9,840",
    leads: 95,
    cpl: "€103.58",
    ctr: "2.9%",
    conversion: "22.1%",
    project: "Vista Lago",
  },
  {
    campaign: "LinkedIn Professional - Parco Città",
    channel: "LinkedIn Ads",
    spend: "€8,920",
    leads: 71,
    cpl: "€125.63",
    ctr: "2.1%",
    conversion: "31.2%",
    project: "Parco Città",
  },
  {
    campaign: "Retargeting - Multi-Project",
    channel: "Meta Ads",
    spend: "€7,650",
    leads: 89,
    cpl: "€85.96",
    ctr: "4.5%",
    conversion: "26.8%",
    project: "Multiple",
  },
];

export default function ChannelsTab() {
  return (
    <div className="space-y-6">
      {/* Per-Channel Analytics Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {channelCards.map((channel) => (
          <Card key={channel.channel}>
            <CardHeader>
              <CardTitle className="flex items-center justify-between">
                {channel.channel}
                <Badge variant={channel.dropOff < "15%" ? "default" : "destructive"}>
                  {channel.dropOff} drop-off
                </Badge>
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <p className="text-sm text-muted-foreground">Spend</p>
                  <p className="text-2xl font-bold">{channel.spend}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Leads</p>
                  <p className="text-2xl font-bold">{channel.leads}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">CPL</p>
                  <p className="text-xl font-semibold">{channel.cpl}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">CTR</p>
                  <p className="text-xl font-semibold">{channel.ctr}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Conversion</p>
                  <p className="text-xl font-semibold">{channel.conversion}</p>
                </div>
                <div>
                  <p className="text-sm text-muted-foreground">Appointments</p>
                  <p className="text-xl font-semibold">{channel.appointments}</p>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Detailed Breakdown Table */}
      <Card>
        <CardHeader>
          <CardTitle>Campaign Breakdown by Channel</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Campaign Name</TableHead>
                <TableHead>Channel</TableHead>
                <TableHead>Spend</TableHead>
                <TableHead>Leads</TableHead>
                <TableHead>CPL</TableHead>
                <TableHead>CTR</TableHead>
                <TableHead>Conversion %</TableHead>
                <TableHead>Project</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {campaignBreakdown.map((campaign) => (
                <TableRow key={campaign.campaign}>
                  <TableCell className="font-medium">{campaign.campaign}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{campaign.channel}</Badge>
                  </TableCell>
                  <TableCell>{campaign.spend}</TableCell>
                  <TableCell>{campaign.leads}</TableCell>
                  <TableCell>{campaign.cpl}</TableCell>
                  <TableCell>{campaign.ctr}</TableCell>
                  <TableCell>{campaign.conversion}</TableCell>
                  <TableCell className="text-muted-foreground">{campaign.project}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
