import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  BarChart,
  LineChart,
  PieChart,
  Activity,
  TrendingUp,
  Users,
  DollarSign,
} from "lucide-react";

interface AnalyticsDashboardProps {
  data?: {
    clicks: number;
    conversions: number;
    sales: number;
    revenue: number;
    clicksByPlatform: { platform: string; count: number }[];
    conversionsByPlatform: { platform: string; count: number }[];
    salesByPlatform: { platform: string; amount: number }[];
    recentClicks: { date: string; product: string; platform: string }[];
    performanceByDay: {
      date: string;
      clicks: number;
      conversions: number;
      sales: number;
    }[];
  };
}

const AnalyticsDashboard: React.FC<AnalyticsDashboardProps> = ({
  data = {
    clicks: 1245,
    conversions: 287,
    sales: 156,
    revenue: 8432.56,
    clicksByPlatform: [
      { platform: "Facebook", count: 523 },
      { platform: "Twitter", count: 389 },
      { platform: "Instagram", count: 267 },
      { platform: "Pinterest", count: 66 },
    ],
    conversionsByPlatform: [
      { platform: "Facebook", count: 124 },
      { platform: "Twitter", count: 87 },
      { platform: "Instagram", count: 65 },
      { platform: "Pinterest", count: 11 },
    ],
    salesByPlatform: [
      { platform: "Facebook", amount: 3567.89 },
      { platform: "Twitter", amount: 2876.45 },
      { platform: "Instagram", amount: 1654.32 },
      { platform: "Pinterest", amount: 333.9 },
    ],
    recentClicks: [
      { date: "2023-06-15", product: "Wireless Earbuds", platform: "Facebook" },
      {
        date: "2023-06-15",
        product: "Mechanical Keyboard",
        platform: "Twitter",
      },
      { date: "2023-06-14", product: "Gaming Mouse", platform: "Instagram" },
      { date: "2023-06-14", product: "USB-C Hub", platform: "Facebook" },
      { date: "2023-06-13", product: "External SSD", platform: "Pinterest" },
    ],
    performanceByDay: [
      { date: "2023-06-10", clicks: 145, conversions: 32, sales: 18 },
      { date: "2023-06-11", clicks: 156, conversions: 36, sales: 21 },
      { date: "2023-06-12", clicks: 132, conversions: 28, sales: 15 },
      { date: "2023-06-13", clicks: 165, conversions: 38, sales: 22 },
      { date: "2023-06-14", clicks: 187, conversions: 45, sales: 26 },
      { date: "2023-06-15", clicks: 198, conversions: 49, sales: 29 },
      { date: "2023-06-16", clicks: 262, conversions: 59, sales: 25 },
    ],
  },
}) => {
  return (
    <div className="bg-background p-6 rounded-lg shadow-sm w-full">
      <div className="flex flex-col space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-foreground">
            Analytics Dashboard
          </h1>
          <div className="flex items-center space-x-4">
            <Select defaultValue="7days">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select time period" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="today">Today</SelectItem>
                <SelectItem value="yesterday">Yesterday</SelectItem>
                <SelectItem value="7days">Last 7 days</SelectItem>
                <SelectItem value="30days">Last 30 days</SelectItem>
                <SelectItem value="90days">Last 90 days</SelectItem>
                <SelectItem value="custom">Custom range</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        {/* Key Metrics */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="bg-white">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Total Clicks
                </p>
                <h3 className="text-2xl font-bold mt-1">{data.clicks}</h3>
                <p className="text-xs text-green-500 mt-1">
                  +12.5% from last period
                </p>
              </div>
              <div className="p-3 bg-blue-100 rounded-full">
                <Activity size={24} className="text-blue-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Conversions
                </p>
                <h3 className="text-2xl font-bold mt-1">{data.conversions}</h3>
                <p className="text-xs text-green-500 mt-1">
                  +8.2% from last period
                </p>
              </div>
              <div className="p-3 bg-green-100 rounded-full">
                <TrendingUp size={24} className="text-green-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Sales
                </p>
                <h3 className="text-2xl font-bold mt-1">{data.sales}</h3>
                <p className="text-xs text-green-500 mt-1">
                  +5.3% from last period
                </p>
              </div>
              <div className="p-3 bg-teal-100 rounded-full">
                <Users size={24} className="text-teal-600" />
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardContent className="p-6 flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">
                  Revenue
                </p>
                <h3 className="text-2xl font-bold mt-1">
                  ${data.revenue.toFixed(2)}
                </h3>
                <p className="text-xs text-green-500 mt-1">
                  +7.8% from last period
                </p>
              </div>
              <div className="p-3 bg-purple-100 rounded-full">
                <DollarSign size={24} className="text-purple-600" />
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Charts */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Performance Over Time</CardTitle>
              <CardDescription>
                Daily clicks, conversions, and sales
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <LineChart className="h-16 w-16 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mt-2">
                    Chart visualization would appear here
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Platform Distribution</CardTitle>
              <CardDescription>
                Performance metrics by social media platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Tabs defaultValue="clicks">
                <TabsList className="mb-4">
                  <TabsTrigger value="clicks">Clicks</TabsTrigger>
                  <TabsTrigger value="conversions">Conversions</TabsTrigger>
                  <TabsTrigger value="sales">Sales</TabsTrigger>
                </TabsList>
                <TabsContent value="clicks">
                  <div className="h-[250px] flex items-center justify-center">
                    <div className="flex flex-col items-center">
                      <PieChart className="h-16 w-16 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mt-2">
                        Platform clicks distribution chart
                      </p>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="conversions">
                  <div className="h-[250px] flex items-center justify-center">
                    <div className="flex flex-col items-center">
                      <PieChart className="h-16 w-16 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mt-2">
                        Platform conversions distribution chart
                      </p>
                    </div>
                  </div>
                </TabsContent>
                <TabsContent value="sales">
                  <div className="h-[250px] flex items-center justify-center">
                    <div className="flex flex-col items-center">
                      <PieChart className="h-16 w-16 text-muted-foreground" />
                      <p className="text-sm text-muted-foreground mt-2">
                        Platform sales distribution chart
                      </p>
                    </div>
                  </div>
                </TabsContent>
              </Tabs>
            </CardContent>
          </Card>
        </div>

        {/* Recent Activity & Platform Breakdown */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Recent Clicks</CardTitle>
              <CardDescription>
                Latest product clicks from social media
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {data.recentClicks.map((click, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between border-b pb-2 last:border-0"
                  >
                    <div>
                      <p className="font-medium">{click.product}</p>
                      <p className="text-sm text-muted-foreground">
                        {click.platform}
                      </p>
                    </div>
                    <p className="text-sm text-muted-foreground">
                      {click.date}
                    </p>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="bg-white">
            <CardHeader>
              <CardTitle>Platform Breakdown</CardTitle>
              <CardDescription>
                Performance by social media platform
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[300px] flex items-center justify-center">
                <div className="flex flex-col items-center">
                  <BarChart className="h-16 w-16 text-muted-foreground" />
                  <p className="text-sm text-muted-foreground mt-2">
                    Platform comparison chart
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};

export default AnalyticsDashboard;
