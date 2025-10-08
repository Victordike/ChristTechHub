import React, { useState } from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  Facebook,
  Twitter,
  Instagram,
  Linkedin,
  Youtube,
  Check,
  X,
  RefreshCw,
} from "lucide-react";

interface SocialMediaAccount {
  id: string;
  platform: string;
  username: string;
  connected: boolean;
  autoShare: boolean;
  lastShared?: string;
}

interface SharingHistory {
  id: string;
  productName: string;
  platform: string;
  date: string;
  status: "success" | "failed";
}

const SocialMediaIntegration = () => {
  const [activeTab, setActiveTab] = useState("connections");

  // Default social media accounts
  const [accounts, setAccounts] = useState<SocialMediaAccount[]>([
    {
      id: "1",
      platform: "Facebook",
      username: "amazonaffiliatestore",
      connected: true,
      autoShare: true,
      lastShared: "2023-06-15",
    },
    {
      id: "2",
      platform: "Twitter",
      username: "amazondeals",
      connected: true,
      autoShare: true,
      lastShared: "2023-06-14",
    },
    {
      id: "3",
      platform: "Instagram",
      username: "techgadgets",
      connected: false,
      autoShare: false,
    },
    {
      id: "4",
      platform: "LinkedIn",
      username: "gadgetaffiliate",
      connected: true,
      autoShare: false,
      lastShared: "2023-06-10",
    },
    {
      id: "5",
      platform: "YouTube",
      username: "techreviews",
      connected: false,
      autoShare: false,
    },
  ]);

  // Default sharing history
  const [sharingHistory, setSharingHistory] = useState<SharingHistory[]>([
    {
      id: "1",
      productName: "Wireless Earbuds",
      platform: "Facebook",
      date: "2023-06-15",
      status: "success",
    },
    {
      id: "2",
      productName: "Mechanical Keyboard",
      platform: "Twitter",
      date: "2023-06-14",
      status: "success",
    },
    {
      id: "3",
      productName: "Gaming Mouse",
      platform: "LinkedIn",
      date: "2023-06-10",
      status: "success",
    },
    {
      id: "4",
      productName: "USB-C Hub",
      platform: "Facebook",
      date: "2023-06-08",
      status: "failed",
    },
    {
      id: "5",
      productName: "Wireless Charger",
      platform: "Twitter",
      date: "2023-06-05",
      status: "success",
    },
  ]);

  const toggleConnection = (id: string) => {
    setAccounts(
      accounts.map((account) =>
        account.id === id
          ? { ...account, connected: !account.connected }
          : account,
      ),
    );
  };

  const toggleAutoShare = (id: string) => {
    setAccounts(
      accounts.map((account) =>
        account.id === id
          ? { ...account, autoShare: !account.autoShare }
          : account,
      ),
    );
  };

  const getPlatformIcon = (platform: string) => {
    switch (platform.toLowerCase()) {
      case "facebook":
        return <Facebook className="h-5 w-5 text-blue-600" />;
      case "twitter":
        return <Twitter className="h-5 w-5 text-sky-500" />;
      case "instagram":
        return <Instagram className="h-5 w-5 text-pink-600" />;
      case "linkedin":
        return <Linkedin className="h-5 w-5 text-blue-700" />;
      case "youtube":
        return <Youtube className="h-5 w-5 text-red-600" />;
      default:
        return null;
    }
  };

  return (
    <div className="w-full bg-white p-6 rounded-xl">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-[#05716c]">
          Social Media Integration
        </h1>
        <p className="text-gray-600">
          Manage your social media connections and automated sharing settings
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
        <TabsList className="grid w-full grid-cols-3 mb-8">
          <TabsTrigger value="connections">Connections</TabsTrigger>
          <TabsTrigger value="settings">Auto-Share Settings</TabsTrigger>
          <TabsTrigger value="history">Sharing History</TabsTrigger>
        </TabsList>

        <TabsContent value="connections" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Connect Social Media Accounts</CardTitle>
              <CardDescription>
                Link your social media accounts to enable automatic sharing of
                your Amazon affiliate products.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {accounts.map((account) => (
                <div
                  key={account.id}
                  className="flex items-center justify-between p-4 border rounded-lg"
                >
                  <div className="flex items-center space-x-4">
                    {getPlatformIcon(account.platform)}
                    <div>
                      <h3 className="font-medium">{account.platform}</h3>
                      <p className="text-sm text-gray-500">
                        {account.username}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-4">
                    <Badge
                      variant={account.connected ? "default" : "outline"}
                      className={account.connected ? "bg-[#1fbfb8]" : ""}
                    >
                      {account.connected ? "Connected" : "Disconnected"}
                    </Badge>
                    <Button
                      variant={account.connected ? "destructive" : "default"}
                      size="sm"
                      onClick={() => toggleConnection(account.id)}
                      className={
                        !account.connected
                          ? "bg-[#1978a5] hover:bg-[#05716c]"
                          : ""
                      }
                    >
                      {account.connected ? "Disconnect" : "Connect"}
                    </Button>
                  </div>
                </div>
              ))}
            </CardContent>
            <CardFooter>
              <Button className="bg-[#1978a5] hover:bg-[#05716c]">
                <RefreshCw className="mr-2 h-4 w-4" /> Refresh Connections
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="settings" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Auto-Sharing Preferences</CardTitle>
              <CardDescription>
                Configure which platforms should automatically share new
                products when they are added.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {accounts.map((account) => (
                  <div
                    key={account.id}
                    className="flex items-center justify-between p-4 border rounded-lg"
                  >
                    <div className="flex items-center space-x-4">
                      {getPlatformIcon(account.platform)}
                      <div>
                        <h3 className="font-medium">{account.platform}</h3>
                        <p className="text-sm text-gray-500">
                          {account.connected
                            ? `Last shared: ${account.lastShared || "Never"}`
                            : "Not connected"}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-2">
                      <Label
                        htmlFor={`auto-share-${account.id}`}
                        className="mr-2"
                      >
                        Auto-share new products
                      </Label>
                      <Switch
                        id={`auto-share-${account.id}`}
                        checked={account.autoShare}
                        onCheckedChange={() => toggleAutoShare(account.id)}
                        disabled={!account.connected}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
            <CardFooter className="flex justify-between">
              <div>
                <Label htmlFor="default-message" className="mb-2 block">
                  Default Share Message
                </Label>
                <Input
                  id="default-message"
                  placeholder="Check out this amazing product from my Amazon store!"
                  className="w-[400px]"
                />
              </div>
              <Button className="bg-[#1978a5] hover:bg-[#05716c]">
                Save Preferences
              </Button>
            </CardFooter>
          </Card>
        </TabsContent>

        <TabsContent value="history" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Sharing History</CardTitle>
              <CardDescription>
                View the history of products shared to your social media
                platforms.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Product</TableHead>
                    <TableHead>Platform</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Status</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {sharingHistory.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">
                        {item.productName}
                      </TableCell>
                      <TableCell>
                        <div className="flex items-center space-x-2">
                          {getPlatformIcon(item.platform)}
                          <span>{item.platform}</span>
                        </div>
                      </TableCell>
                      <TableCell>{item.date}</TableCell>
                      <TableCell>
                        {item.status === "success" ? (
                          <Badge className="bg-green-500">
                            <Check className="mr-1 h-3 w-3" /> Success
                          </Badge>
                        ) : (
                          <Badge variant="destructive">
                            <X className="mr-1 h-3 w-3" /> Failed
                          </Badge>
                        )}
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
            <CardFooter>
              <Button variant="outline">Export History</Button>
            </CardFooter>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default SocialMediaIntegration;
