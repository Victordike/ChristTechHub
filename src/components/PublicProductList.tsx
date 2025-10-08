import React, { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Search, Star, ExternalLink, Filter } from "lucide-react";

interface Product {
  id: string;
  title: string;
  price: string;
  image: string;
  description: string;
  category: string;
  rating: number;
  amazonUrl: string;
}

const PublicProductList = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [sortBy, setSortBy] = useState("newest");

  // Mock products data - in a real app, this would come from your backend
  const products: Product[] = [
    {
      id: "1",
      title: "Wireless Bluetooth Earbuds",
      price: "$49.99",
      image:
        "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&q=80",
      description:
        "High-quality wireless earbuds with noise cancellation and long battery life.",
      category: "Audio",
      rating: 4.5,
      amazonUrl: "https://amazon.com/product/123",
    },
    {
      id: "2",
      title: "Mechanical Gaming Keyboard",
      price: "$89.99",
      image:
        "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80",
      description:
        "RGB backlit mechanical keyboard with customizable keys for gaming enthusiasts.",
      category: "Gaming",
      rating: 4.8,
      amazonUrl: "https://amazon.com/product/456",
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
      rating: 4.6,
      amazonUrl: "https://amazon.com/product/789",
    },
    {
      id: "4",
      title: "Wireless Gaming Mouse",
      price: "$59.99",
      image:
        "https://images.unsplash.com/photo-1615663245857-ac93bb7c39e7?w=400&q=80",
      description:
        "Ergonomic wireless gaming mouse with adjustable DPI and programmable buttons.",
      category: "Gaming",
      rating: 4.4,
      amazonUrl: "https://amazon.com/product/101",
    },
    {
      id: "5",
      title: "USB-C Hub",
      price: "$39.99",
      image:
        "https://images.unsplash.com/photo-1625842268584-8f3296236761?w=400&q=80",
      description:
        "Multi-port USB-C hub with HDMI, USB 3.0, and power delivery support.",
      category: "Accessories",
      rating: 4.3,
      amazonUrl: "https://amazon.com/product/202",
    },
    {
      id: "6",
      title: "Wireless Charger",
      price: "$24.99",
      image:
        "https://images.unsplash.com/photo-1586953208448-b95a79798f07?w=400&q=80",
      description:
        "Fast wireless charging pad compatible with all Qi-enabled devices.",
      category: "Accessories",
      rating: 4.2,
      amazonUrl: "https://amazon.com/product/303",
    },
  ];

  const categories = [
    "all",
    ...Array.from(new Set(products.map((p) => p.category))),
  ];

  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      product.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      product.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const sortedProducts = [...filteredProducts].sort((a, b) => {
    switch (sortBy) {
      case "price-low":
        return (
          parseFloat(a.price.replace("$", "")) -
          parseFloat(b.price.replace("$", ""))
        );
      case "price-high":
        return (
          parseFloat(b.price.replace("$", "")) -
          parseFloat(a.price.replace("$", ""))
        );
      case "rating":
        return b.rating - a.rating;
      case "name":
        return a.title.localeCompare(b.title);
      default:
        return 0;
    }
  });

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Header */}
      <div className="mb-8">
        <h1 className="text-3xl md:text-4xl font-bold text-[#031163] mb-4">
          Our Products
        </h1>
        <p className="text-xl text-gray-600 max-w-2xl">
          Discover our curated selection of the best digital gadgets and
          computer accessories from Amazon.
        </p>
      </div>

      {/* Filters */}
      <div className="bg-white p-6 rounded-lg shadow-sm border mb-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="relative">
            <Search className="absolute left-3 top-3 h-4 w-4 text-gray-400" />
            <Input
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10"
            />
          </div>

          <Select value={selectedCategory} onValueChange={setSelectedCategory}>
            <SelectTrigger>
              <SelectValue placeholder="Category" />
            </SelectTrigger>
            <SelectContent>
              {categories.map((category) => (
                <SelectItem key={category} value={category}>
                  {category === "all" ? "All Categories" : category}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>

          <Select value={sortBy} onValueChange={setSortBy}>
            <SelectTrigger>
              <SelectValue placeholder="Sort by" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="newest">Newest</SelectItem>
              <SelectItem value="name">Name A-Z</SelectItem>
              <SelectItem value="price-low">Price: Low to High</SelectItem>
              <SelectItem value="price-high">Price: High to Low</SelectItem>
              <SelectItem value="rating">Highest Rated</SelectItem>
            </SelectContent>
          </Select>

          <div className="flex items-center text-sm text-gray-600">
            <Filter className="h-4 w-4 mr-2" />
            {sortedProducts.length} products found
          </div>
        </div>
      </div>

      {/* Products Grid */}
      {sortedProducts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {sortedProducts.map((product) => (
            <Card
              key={product.id}
              className="overflow-hidden hover:shadow-lg transition-shadow bg-white"
            >
              <div className="aspect-square overflow-hidden">
                <img
                  src={product.image}
                  alt={product.title}
                  className="w-full h-full object-cover hover:scale-105 transition-transform duration-300"
                />
              </div>
              <CardHeader>
                <div className="flex justify-between items-start mb-2">
                  <Badge className="bg-[#1fbfb8]">{product.category}</Badge>
                  <span className="text-lg font-bold text-[#1978a5]">
                    {product.price}
                  </span>
                </div>
                <CardTitle className="text-lg text-[#031163] line-clamp-2">
                  {product.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-gray-600 text-sm mb-4 line-clamp-3">
                  {product.description}
                </p>

                <div className="flex items-center mb-4">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <Star
                        key={i}
                        className={`w-4 h-4 ${i < Math.floor(product.rating) ? "text-yellow-400 fill-current" : "text-gray-300"}`}
                      />
                    ))}
                  </div>
                  <span className="ml-2 text-sm text-gray-600">
                    {product.rating.toFixed(1)}
                  </span>
                </div>

                <Button
                  className="w-full bg-[#05716c] hover:bg-[#031163]"
                  onClick={() => window.open(product.amazonUrl, "_blank")}
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  View on Amazon
                </Button>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="text-center py-12">
          <div className="text-gray-400 mb-4">
            <Search className="h-16 w-16 mx-auto" />
          </div>
          <h3 className="text-xl font-semibold text-gray-600 mb-2">
            No products found
          </h3>
          <p className="text-gray-500">
            Try adjusting your search criteria or browse all categories.
          </p>
        </div>
      )}
    </div>
  );
};

export default PublicProductList;
