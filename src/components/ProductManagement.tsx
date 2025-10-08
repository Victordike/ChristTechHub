import React, { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Textarea } from "@/components/ui/textarea";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  PlusCircle,
  Search,
  RefreshCw,
  Share2,
  Edit,
  Trash2,
  ExternalLink,
} from "lucide-react";
import ProductCard from "./ProductCard";

interface Product {
  id: string;
  title: string;
  price: string;
  image: string;
  description: string;
  category: string;
  url: string;
  dateAdded: string;
  clicks: number;
  conversions: number;
  shared: boolean;
}

const ProductManagement = () => {
  const [amazonUrl, setAmazonUrl] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [previewProduct, setPreviewProduct] = useState<Product | null>(null);
  const [autoShare, setAutoShare] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [dialogOpen, setDialogOpen] = useState<boolean>(true);

  // Mock products data
  const [products, setProducts] = useState<Product[]>([
    {
      id: "1",
      title: "Wireless Bluetooth Earbuds",
      price: "$49.99",
      image:
        "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&q=80",
      description:
        "High-quality wireless earbuds with noise cancellation and long battery life.",
      category: "Audio",
      url: "https://amazon.com/product/123",
      dateAdded: "2023-06-15",
      clicks: 245,
      conversions: 18,
      shared: true,
    },
    {
      id: "2",
      title: "Mechanical Gaming Keyboard",
      price: "$89.99",
      image:
        "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80",
      description:
        "RGB backlit mechanical keyboard with customizable keys for gaming enthusiasts.",
      category: "Computer Accessories",
      url: "https://amazon.com/product/456",
      dateAdded: "2023-07-02",
      clicks: 189,
      conversions: 12,
      shared: true,
    },
    {
      id: "3",
      title: "Portable SSD 1TB",
      price: "$129.99",
      image:
        "https://images.unsplash.com/photo-1597740985671-2a8a3b80502e?w=400&q=80",
      description:
        "Ultra-fast portable SSD with 1TB storage capacity and USB-C connectivity.",
      category: "Storage",
      url: "https://amazon.com/product/789",
      dateAdded: "2023-07-18",
      clicks: 132,
      conversions: 9,
      shared: false,
    },
  ]);

  const handleFetchProductDetails = () => {
    if (!amazonUrl) {
      setError("Please enter an Amazon product URL");
      return;
    }

    setIsLoading(true);
    setError(null);

    // Simulate API call to fetch product details
    setTimeout(() => {
      // Mock response
      const mockProduct: Product = {
        id: `${Date.now()}`,
        title: "New Wireless Gaming Mouse",
        price: "$59.99",
        image:
          "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&q=80",
        description:
          "Ergonomic wireless gaming mouse with adjustable DPI and programmable buttons.",
        category: "Computer Accessories",
        url: amazonUrl,
        dateAdded: new Date().toISOString().split("T")[0],
        clicks: 0,
        conversions: 0,
        shared: false,
      };

      setPreviewProduct(mockProduct);
      setIsLoading(false);
    }, 1500);
  };

  const handleAddProduct = () => {
    if (previewProduct) {
      setProducts([previewProduct, ...products]);
      setPreviewProduct(null);
      setAmazonUrl("");

      // Show success message or notification
      alert("Product added successfully!");
    }
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter((product) => product.id !== id));
  };

  const filteredProducts = products.filter(
    (product) =>
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.category.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="bg-white p-6 rounded-lg shadow-sm w-full">
      <h2 className="text-2xl font-bold text-[#05716c] mb-6">
        Product Management
      </h2>

      <Tabs defaultValue="add" className="w-full">
        <TabsList className="mb-4">
          <TabsTrigger value="add">Add New Product</TabsTrigger>
          <TabsTrigger value="manage">Manage Products</TabsTrigger>
        </TabsList>

        <TabsContent value="add" className="space-y-6">
          <Card>
            <CardHeader>
              <CardTitle>Add Amazon Product</CardTitle>
              <CardDescription>
                Enter an Amazon product URL to automatically fetch product
                details.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex flex-col space-y-4">
                <div className="flex space-x-2">
                  <Input
                    placeholder="Enter Amazon product URL"
                    value={amazonUrl}
                    onChange={(e) => setAmazonUrl(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    onClick={handleFetchProductDetails}
                    disabled={isLoading}
                    className="bg-[#1978a5] hover:bg-[#05716c]"
                  >
                    {isLoading ? (
                      <>
                        <RefreshCw className="mr-2 h-4 w-4 animate-spin" />
                        Fetching...
                      </>
                    ) : (
                      "Fetch Details"
                    )}
                  </Button>
                </div>

                {error && (
                  <Alert variant="destructive">
                    <AlertDescription>{error}</AlertDescription>
                  </Alert>
                )}

                <div className="flex items-center space-x-2">
                  <Switch
                    id="auto-share"
                    checked={autoShare}
                    onCheckedChange={setAutoShare}
                  />
                  <Label htmlFor="auto-share">
                    Automatically share to social media when added
                  </Label>
                </div>
              </div>
            </CardContent>
          </Card>

          {previewProduct && (
            <Card>
              <CardHeader>
                <CardTitle>Product Preview</CardTitle>
                <CardDescription>
                  Review the product details before adding it to your catalog.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <img
                      src={previewProduct.image}
                      alt={previewProduct.title}
                      className="w-full h-64 object-cover rounded-md"
                    />
                  </div>
                  <div className="space-y-4">
                    <div>
                      <h3 className="font-semibold text-lg">
                        {previewProduct.title}
                      </h3>
                      <p className="text-xl font-bold text-[#1978a5]">
                        {previewProduct.price}
                      </p>
                      <Badge className="bg-[#1fbfb8] mt-2">
                        {previewProduct.category}
                      </Badge>
                    </div>
                    <Separator />
                    <div>
                      <h4 className="font-medium mb-1">Description</h4>
                      <p className="text-sm text-gray-600">
                        {previewProduct.description}
                      </p>
                    </div>
                    <div>
                      <h4 className="font-medium mb-1">Amazon URL</h4>
                      <p className="text-sm text-blue-600 truncate">
                        {previewProduct.url}
                      </p>
                    </div>
                  </div>
                </div>
              </CardContent>
              <CardFooter className="flex justify-end space-x-2">
                <Button
                  variant="outline"
                  onClick={() => setPreviewProduct(null)}
                >
                  Cancel
                </Button>
                <Button
                  onClick={handleAddProduct}
                  className="bg-[#05716c] hover:bg-[#031163]"
                >
                  Add Product
                </Button>
              </CardFooter>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="manage">
          <Card>
            <CardHeader>
              <div className="flex justify-between items-center">
                <CardTitle>Your Products</CardTitle>
                <div className="flex space-x-2">
                  <div className="relative">
                    <Search className="absolute left-2 top-2.5 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search products..."
                      className="pl-8"
                      value={searchQuery}
                      onChange={(e) => setSearchQuery(e.target.value)}
                    />
                  </div>
                  <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
                    <DialogTrigger asChild>
                      <Button className="bg-[#1978a5] hover:bg-[#05716c]">
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Add Product
                      </Button>
                    </DialogTrigger>
                    <DialogContent>
                      <DialogHeader>
                        <DialogTitle>Add New Product</DialogTitle>
                        <DialogDescription>
                          Enter product details manually or paste an Amazon URL.
                        </DialogDescription>
                      </DialogHeader>
                      <div className="grid gap-4 py-4">
                        <div className="grid gap-2">
                          <Label htmlFor="product-url">
                            Amazon Product URL
                          </Label>
                          <Input
                            id="product-url"
                            placeholder="https://amazon.com/dp/..."
                          />
                        </div>
                        <Button className="w-full bg-[#1978a5] hover:bg-[#05716c]">
                          Fetch Product Details
                        </Button>
                        <Separator />
                        <div className="grid gap-2">
                          <Label htmlFor="product-title">Product Title</Label>
                          <Input id="product-title" />
                        </div>
                        <div className="grid gap-2">
                          <Label htmlFor="product-description">
                            Description
                          </Label>
                          <Textarea id="product-description" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                          <div className="grid gap-2">
                            <Label htmlFor="product-price">Price</Label>
                            <Input id="product-price" />
                          </div>
                          <div className="grid gap-2">
                            <Label htmlFor="product-category">Category</Label>
                            <Input id="product-category" />
                          </div>
                        </div>
                      </div>
                      <DialogFooter>
                        <Button
                          variant="outline"
                          onClick={() => setDialogOpen(false)}
                        >
                          Cancel
                        </Button>
                        <Button className="bg-[#05716c] hover:bg-[#031163]">
                          Add Product
                        </Button>
                      </DialogFooter>
                    </DialogContent>
                  </Dialog>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {filteredProducts.length > 0 ? (
                <div className="space-y-6">
                  <div className="hidden md:block">
                    <Table>
                      <TableHeader>
                        <TableRow>
                          <TableHead>Product</TableHead>
                          <TableHead>Category</TableHead>
                          <TableHead>Price</TableHead>
                          <TableHead>Date Added</TableHead>
                          <TableHead>Clicks</TableHead>
                          <TableHead>Conversions</TableHead>
                          <TableHead>Shared</TableHead>
                          <TableHead>Actions</TableHead>
                        </TableRow>
                      </TableHeader>
                      <TableBody>
                        {filteredProducts.map((product) => (
                          <TableRow key={product.id}>
                            <TableCell>
                              <div className="flex items-center space-x-3">
                                <img
                                  src={product.image}
                                  alt={product.title}
                                  className="h-10 w-10 rounded object-cover"
                                />
                                <div className="font-medium truncate max-w-[200px]">
                                  {product.title}
                                </div>
                              </div>
                            </TableCell>
                            <TableCell>
                              <Badge variant="outline">
                                {product.category}
                              </Badge>
                            </TableCell>
                            <TableCell>{product.price}</TableCell>
                            <TableCell>{product.dateAdded}</TableCell>
                            <TableCell>{product.clicks}</TableCell>
                            <TableCell>{product.conversions}</TableCell>
                            <TableCell>
                              {product.shared ? (
                                <Badge className="bg-green-500">Yes</Badge>
                              ) : (
                                <Badge variant="outline">No</Badge>
                              )}
                            </TableCell>
                            <TableCell>
                              <div className="flex space-x-2">
                                <Button variant="ghost" size="sm">
                                  <Edit className="h-4 w-4" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <Share2 className="h-4 w-4" />
                                </Button>
                                <Button
                                  variant="ghost"
                                  size="sm"
                                  onClick={() =>
                                    handleDeleteProduct(product.id)
                                  }
                                >
                                  <Trash2 className="h-4 w-4 text-red-500" />
                                </Button>
                                <Button variant="ghost" size="sm">
                                  <ExternalLink className="h-4 w-4" />
                                </Button>
                              </div>
                            </TableCell>
                          </TableRow>
                        ))}
                      </TableBody>
                    </Table>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:hidden">
                    {filteredProducts.map((product) => (
                      <ProductCard
                        key={product.id}
                        id={product.id}
                        title={product.title}
                        price={product.price}
                        description={product.description}
                        imageUrl={product.image}
                        amazonUrl={product.url}
                        category={product.category}
                        rating={4.5}
                        onEdit={(id) => console.log("Edit product:", id)}
                        onShare={(id) => console.log("Share product:", id)}
                        onViewAnalytics={(id) =>
                          console.log("View analytics:", id)
                        }
                      />
                    ))}
                  </div>
                </div>
              ) : (
                <div className="text-center py-10">
                  <p className="text-muted-foreground">
                    No products found. Add your first product or adjust your
                    search.
                  </p>
                </div>
              )}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
};

export default ProductManagement;
