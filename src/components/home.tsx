import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Bell,
  ChevronDown,
  Home,
  LineChart,
  Package,
  Settings,
  Share2,
  User,
  LogOut,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { useAuth } from "@/contexts/AuthContext";
import ProductManagement from "./ProductManagement";
import AnalyticsDashboard from "./AnalyticsDashboard";
import SocialMediaIntegration from "./SocialMediaIntegration";
import ProductCard from "./ProductCard";

const AdminHome = () => {
  const [activeTab, setActiveTab] = useState("dashboard");
  const { user, logout } = useAuth();

  // Mock data for dashboard
  const recentProducts = [
    {
      id: "1",
      title: "Wireless Bluetooth Earbuds",
      image:
        "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f37?w=300&q=80",
      price: 49.99,
      description:
        "High-quality wireless earbuds with noise cancellation and long battery life.",
      clicks: 124,
      conversions: 8,
    },
    {
      id: "2",
      title: "Mechanical Gaming Keyboard",
      image:
        "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=300&q=80",
      price: 89.99,
      description:
        "RGB backlit mechanical keyboard with customizable keys for gaming enthusiasts.",
      clicks: 87,
      conversions: 5,
    },
    {
      id: "3",
      title: "Ultra-Wide Monitor",
      image:
        "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=300&q=80",
      price: 299.99,
      description:
        "34-inch curved ultra-wide monitor perfect for productivity and gaming.",
      clicks: 156,
      conversions: 12,
    },
  ];

  const analyticsData = {
    totalClicks: 1245,
    totalConversions: 78,
    totalRevenue: 1876.5,
    conversionRate: 6.3,
    topSources: [
      { name: "Facebook", percentage: 45 },
      { name: "Twitter", percentage: 25 },
      { name: "Instagram", percentage: 20 },
      { name: "Pinterest", percentage: 10 },
    ],
  };

  return (
    <div className="flex h-screen bg-background">
      {/* Sidebar */}
      <div className="w-64 bg-[#05716c] text-white p-4 flex flex-col">
        <div className="mb-8">
          <h1 className="text-2xl font-bold">AffiliGadget</h1>
          <p className="text-sm opacity-70">Amazon Affiliate Platform</p>
        </div>

        <nav className="flex-1">
          <ul className="space-y-2">
            <li>
              <Button
                variant="ghost"
                className={`w-full justify-start text-white hover:bg-[#1fbfb8] ${activeTab === "dashboard" ? "bg-[#1fbfb8]" : ""}`}
                onClick={() => setActiveTab("dashboard")}
              >
                <Home className="mr-2 h-4 w-4" />
                Dashboard
              </Button>
            </li>
            <li>
              <Button
                variant="ghost"
                className={`w-full justify-start text-white hover:bg-[#1fbfb8] ${activeTab === "products" ? "bg-[#1fbfb8]" : ""}`}
                onClick={() => setActiveTab("products")}
              >
                <Package className="mr-2 h-4 w-4" />
                Products
              </Button>
            </li>
            <li>
              <Button
                variant="ghost"
                className={`w-full justify-start text-white hover:bg-[#1fbfb8] ${activeTab === "analytics" ? "bg-[#1fbfb8]" : ""}`}
                onClick={() => setActiveTab("analytics")}
              >
                <LineChart className="mr-2 h-4 w-4" />
                Analytics
              </Button>
            </li>
            <li>
              <Button
                variant="ghost"
                className={`w-full justify-start text-white hover:bg-[#1fbfb8] ${activeTab === "social" ? "bg-[#1fbfb8]" : ""}`}
                onClick={() => setActiveTab("social")}
              >
                <Share2 className="mr-2 h-4 w-4" />
                Social Media
              </Button>
            </li>
            <li>
              <Button
                variant="ghost"
                className={`w-full justify-start text-white hover:bg-[#1fbfb8] ${activeTab === "settings" ? "bg-[#1fbfb8]" : ""}`}
                onClick={() => setActiveTab("settings")}
              >
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </Button>
            </li>
          </ul>
        </nav>

        <div className="mt-auto pt-4 border-t border-[#1fbfb8]">
          <div className="flex items-center justify-between">
            <div className="flex items-center">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" />
                <AvatarFallback>
                  {user?.username?.charAt(0).toUpperCase() || "A"}
                </AvatarFallback>
              </Avatar>
              <div className="ml-2">
                <p className="text-sm font-medium">
                  {user?.username || "Admin"}
                </p>
                <p className="text-xs opacity-70">
                  {user?.role || "Administrator"}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={logout}
              className="text-white hover:bg-[#1fbfb8] p-1"
              title="Logout"
            >
              <LogOut className="h-4 w-4" />
            </Button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Header */}
        <header className="h-16 border-b flex items-center justify-between px-6 bg-white">
          <h2 className="text-xl font-semibold text-[#031163]">
            {activeTab === "dashboard" && "Dashboard"}
            {activeTab === "products" && "Product Management"}
            {activeTab === "analytics" && "Analytics Dashboard"}
            {activeTab === "social" && "Social Media Integration"}
            {activeTab === "settings" && "Settings"}
          </h2>

          <div className="flex items-center space-x-4">
            <Button variant="outline" size="icon">
              <Bell className="h-4 w-4" />
            </Button>
            <div className="flex items-center">
              <Avatar className="h-8 w-8">
                <AvatarImage src="https://api.dicebear.com/7.x/avataaars/svg?seed=admin" />
                <AvatarFallback>
                  {user?.username?.charAt(0).toUpperCase() || "A"}
                </AvatarFallback>
              </Avatar>
              <Button variant="ghost" size="sm" className="ml-1">
                <span className="mr-1">{user?.username || "Admin"}</span>
                <ChevronDown className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </header>

        {/* Content Area */}
        <main className="flex-1 overflow-y-auto p-6 bg-gray-50">
          {activeTab === "dashboard" && (
            <div className="space-y-6">
              {/* Overview Cards */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Total Clicks
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {analyticsData.totalClicks}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      +12% from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Conversions
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {analyticsData.totalConversions}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      +5% from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Revenue
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      ${analyticsData.totalRevenue.toFixed(2)}
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      +8% from last month
                    </p>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader className="pb-2">
                    <CardTitle className="text-sm font-medium text-muted-foreground">
                      Conversion Rate
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <div className="text-2xl font-bold">
                      {analyticsData.conversionRate}%
                    </div>
                    <p className="text-xs text-muted-foreground mt-1">
                      +2% from last month
                    </p>
                  </CardContent>
                </Card>
              </div>

              {/* Traffic Sources */}
              <Card>
                <CardHeader>
                  <CardTitle>Traffic Sources</CardTitle>
                  <CardDescription>
                    Where your affiliate clicks are coming from
                  </CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {analyticsData.topSources.map((source, index) => (
                      <div key={index} className="space-y-2">
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-medium">
                            {source.name}
                          </span>
                          <span className="text-sm text-muted-foreground">
                            {source.percentage}%
                          </span>
                        </div>
                        <Progress value={source.percentage} className="h-2" />
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              {/* Recent Products */}
              <div>
                <h3 className="text-lg font-medium mb-4">
                  Recently Added Products
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {recentProducts.map((product) => (
                    <ProductCard
                      key={product.id}
                      id={product.id}
                      title={product.title}
                      price={`${product.price}`}
                      description={product.description}
                      imageUrl={product.image}
                      category="Electronics"
                      rating={4.5}
                    />
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === "products" && <ProductManagement />}
          {activeTab === "analytics" && <AnalyticsDashboard />}
          {activeTab === "social" && <SocialMediaIntegration />}
          {activeTab === "settings" && (
            <Card>
              <CardHeader>
                <CardTitle>Settings</CardTitle>
                <CardDescription>
                  Manage your account settings and preferences
                </CardDescription>
              </CardHeader>
              <CardContent>
                <p>Settings content will be implemented here.</p>
              </CardContent>
            </Card>
          )}
        </main>
      </div>
    </div>
  );
};

export default AdminHome;
