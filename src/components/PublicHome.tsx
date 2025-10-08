import React from "react";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowRight,
  Star,
  ShoppingBag,
  Zap,
  Shield,
  Headphones,
} from "lucide-react";

const PublicHome = () => {
  const featuredProducts = [
    {
      id: "1",
      title: "Wireless Bluetooth Earbuds",
      price: "$49.99",
      image:
        "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&q=80",
      rating: 4.5,
      category: "Audio",
    },
    {
      id: "2",
      title: "Mechanical Gaming Keyboard",
      price: "$89.99",
      image:
        "https://images.unsplash.com/photo-1618384887929-16ec33fab9ef?w=400&q=80",
      rating: 4.8,
      category: "Gaming",
    },
    {
      id: "3",
      title: "Ultra-Wide Monitor",
      price: "$299.99",
      image:
        "https://images.unsplash.com/photo-1616763355548-1b606f439f86?w=400&q=80",
      rating: 4.6,
      category: "Monitors",
    },
  ];

  const features = [
    {
      icon: <Zap className="h-8 w-8 text-[#1fbfb8]" />,
      title: "Latest Tech",
      description:
        "Discover the newest digital gadgets and computer accessories",
    },
    {
      icon: <Shield className="h-8 w-8 text-[#1fbfb8]" />,
      title: "Trusted Reviews",
      description: "Honest reviews and ratings from real customers",
    },
    {
      icon: <ShoppingBag className="h-8 w-8 text-[#1fbfb8]" />,
      title: "Best Deals",
      description: "Curated selection of the best deals on Amazon",
    },
    {
      icon: <Headphones className="h-8 w-8 text-[#1fbfb8]" />,
      title: "24/7 Support",
      description: "Get help whenever you need it with our support team",
    },
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-[#05716c] to-[#031163] text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              Discover Amazing
              <span className="text-[#1fbfb8]"> Digital Gadgets</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-gray-200 max-w-3xl mx-auto">
              Your one-stop destination for the latest tech gadgets and computer
              accessories. Find the perfect products with our curated Amazon
              selections.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/products">
                <Button
                  size="lg"
                  className="bg-[#1fbfb8] hover:bg-[#1978a5] text-white px-8 py-3"
                >
                  Browse Products
                  <ArrowRight className="ml-2 h-5 w-5" />
                </Button>
              </Link>
              <Link to="/about">
                <Button
                  size="lg"
                  variant="outline"
                  className="border-white text-white hover:bg-white hover:text-[#05716c] px-8 py-3"
                >
                  Learn More
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#031163] mb-4">
              Why Choose AffiliGadget?
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We make it easy to find and purchase the best digital gadgets with
              confidence.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <Card
                key={index}
                className="text-center border-0 shadow-lg hover:shadow-xl transition-shadow"
              >
                <CardHeader>
                  <div className="mx-auto mb-4 p-3 bg-[#1fbfb8]/10 rounded-full w-fit">
                    {feature.icon}
                  </div>
                  <CardTitle className="text-[#031163]">
                    {feature.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <CardDescription className="text-gray-600">
                    {feature.description}
                  </CardDescription>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-[#031163] mb-4">
              Featured Products
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Check out our handpicked selection of the most popular gadgets.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((product) => (
              <Card
                key={product.id}
                className="overflow-hidden hover:shadow-lg transition-shadow"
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
                      {product.rating}
                    </span>
                  </div>
                  <Button className="w-full bg-[#05716c] hover:bg-[#031163]">
                    View Details
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link to="/products">
              <Button
                size="lg"
                variant="outline"
                className="border-[#05716c] text-[#05716c] hover:bg-[#05716c] hover:text-white"
              >
                View All Products
                <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-[#05716c] text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            Ready to Find Your Perfect Gadget?
          </h2>
          <p className="text-xl mb-8 text-gray-200 max-w-2xl mx-auto">
            Browse our extensive collection of digital gadgets and computer
            accessories. Find exactly what you need with our expert
            recommendations.
          </p>
          <Link to="/products">
            <Button
              size="lg"
              className="bg-[#1fbfb8] hover:bg-[#1978a5] px-8 py-3"
            >
              Start Shopping
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
          </Link>
        </div>
      </section>
    </div>
  );
};

export default PublicHome;
