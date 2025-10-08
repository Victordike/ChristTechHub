import React from "react";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Share2Icon,
  EditIcon,
  BarChart3Icon,
  ExternalLinkIcon,
} from "lucide-react";
import { AspectRatio } from "@/components/ui/aspect-ratio";

interface ProductCardProps {
  id?: string;
  title?: string;
  price?: string;
  description?: string;
  imageUrl?: string;
  amazonUrl?: string;
  category?: string;
  rating?: number;
  onEdit?: (id: string) => void;
  onShare?: (id: string) => void;
  onViewAnalytics?: (id: string) => void;
}

const ProductCard = ({
  id = "product-1",
  title = "Wireless Bluetooth Earbuds",
  price = "$49.99",
  description = "High-quality wireless earbuds with noise cancellation, touch controls, and long battery life. Perfect for music lovers and professionals on the go.",
  imageUrl = "https://images.unsplash.com/photo-1572569511254-d8f925fe2cbb?w=400&q=80",
  amazonUrl = "https://amazon.com",
  category = "Audio",
  rating = 4.5,
  onEdit = () => {},
  onShare = () => {},
  onViewAnalytics = () => {},
}: ProductCardProps) => {
  return (
    <Card className="w-full max-w-[350px] overflow-hidden bg-white border border-gray-200 hover:shadow-lg transition-shadow duration-300">
      <CardHeader className="p-0">
        <AspectRatio ratio={4 / 3}>
          <img
            src={imageUrl}
            alt={title}
            className="w-full h-full object-cover"
          />
        </AspectRatio>
      </CardHeader>
      <CardContent className="p-4">
        <div className="flex justify-between items-start mb-2">
          <Badge className="bg-[#1fbfb8] hover:bg-[#05716c]">{category}</Badge>
          <span className="text-sm font-medium text-[#1978a5]">{price}</span>
        </div>
        <CardTitle className="text-lg font-bold text-[#031163] line-clamp-2 mb-2">
          {title}
        </CardTitle>
        <CardDescription className="text-sm text-gray-600 line-clamp-3">
          {description}
        </CardDescription>
        <div className="mt-2 flex items-center">
          <div className="flex">
            {[...Array(5)].map((_, i) => (
              <svg
                key={i}
                className={`w-4 h-4 ${i < Math.floor(rating) ? "text-yellow-400" : "text-gray-300"}`}
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            ))}
          </div>
          <span className="ml-1 text-xs text-gray-500">
            {rating.toFixed(1)}
          </span>
        </div>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex justify-between gap-2">
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-[#05716c] border-[#05716c] hover:bg-[#05716c] hover:text-white"
          onClick={() => onEdit(id)}
        >
          <EditIcon className="w-4 h-4 mr-1" /> Edit
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-[#1978a5] border-[#1978a5] hover:bg-[#1978a5] hover:text-white"
          onClick={() => onShare(id)}
        >
          <Share2Icon className="w-4 h-4 mr-1" /> Share
        </Button>
        <Button
          variant="outline"
          size="sm"
          className="flex-1 text-[#031163] border-[#031163] hover:bg-[#031163] hover:text-white"
          onClick={() => onViewAnalytics(id)}
        >
          <BarChart3Icon className="w-4 h-4 mr-1" /> Stats
        </Button>
      </CardFooter>
      <div className="px-4 pb-4">
        <Button
          variant="default"
          className="w-full bg-[#1fbfb8] hover:bg-[#05716c] text-white"
          onClick={() => window.open(amazonUrl, "_blank")}
        >
          <ExternalLinkIcon className="w-4 h-4 mr-2" /> View on Amazon
        </Button>
      </div>
    </Card>
  );
};

export default ProductCard;
