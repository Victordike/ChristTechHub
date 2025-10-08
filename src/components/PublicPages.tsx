import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  Mail,
  Phone,
  MapPin,
  Clock,
  Users,
  Target,
  Award,
  Zap,
} from "lucide-react";

export const AboutPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      {/* Hero Section */}
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#031163] mb-6">
          About AffiliGadget
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We're passionate about helping you discover the best digital gadgets
          and computer accessories. Our mission is to make technology accessible
          and affordable for everyone.
        </p>
      </div>

      {/* Story Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-16">
        <div>
          <h2 className="text-3xl font-bold text-[#031163] mb-6">Our Story</h2>
          <div className="space-y-4 text-gray-600">
            <p>
              Founded in 2023, AffiliGadget started as a simple idea: to help
              people find the best technology products without the overwhelming
              choices and confusing reviews.
            </p>
            <p>
              Our team of tech enthusiasts carefully curates every product in
              our catalog, ensuring that you only see items that meet our high
              standards for quality, value, and innovation.
            </p>
            <p>
              We partner with Amazon to bring you competitive prices and
              reliable shipping, while providing the expert guidance you need to
              make informed decisions.
            </p>
          </div>
        </div>
        <div className="bg-gradient-to-br from-[#05716c] to-[#031163] rounded-lg p-8 text-white">
          <h3 className="text-2xl font-bold mb-6">Why Choose Us?</h3>
          <div className="space-y-4">
            <div className="flex items-start space-x-3">
              <Target className="h-6 w-6 text-[#1fbfb8] mt-1" />
              <div>
                <h4 className="font-semibold">Curated Selection</h4>
                <p className="text-gray-200">
                  Every product is hand-picked by our experts
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Award className="h-6 w-6 text-[#1fbfb8] mt-1" />
              <div>
                <h4 className="font-semibold">Quality Guaranteed</h4>
                <p className="text-gray-200">
                  We only recommend products we'd use ourselves
                </p>
              </div>
            </div>
            <div className="flex items-start space-x-3">
              <Zap className="h-6 w-6 text-[#1fbfb8] mt-1" />
              <div>
                <h4 className="font-semibold">Latest Technology</h4>
                <p className="text-gray-200">
                  Stay ahead with the newest innovations
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      <div className="text-center mb-16">
        <h2 className="text-3xl font-bold text-[#031163] mb-12">
          Meet Our Team
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              name: "Alex Johnson",
              role: "Founder & CEO",
              image: "https://api.dicebear.com/7.x/avataaars/svg?seed=alex",
            },
            {
              name: "Sarah Chen",
              role: "Product Curator",
              image: "https://api.dicebear.com/7.x/avataaars/svg?seed=sarah",
            },
            {
              name: "Mike Rodriguez",
              role: "Tech Specialist",
              image: "https://api.dicebear.com/7.x/avataaars/svg?seed=mike",
            },
          ].map((member, index) => (
            <Card key={index} className="text-center">
              <CardHeader>
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-24 h-24 rounded-full mx-auto mb-4"
                />
                <CardTitle className="text-[#031163]">{member.name}</CardTitle>
                <p className="text-[#05716c]">{member.role}</p>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
};

export const ServicesPage = () => {
  const services = [
    {
      icon: <Target className="h-12 w-12 text-[#1fbfb8]" />,
      title: "Product Curation",
      description:
        "Our experts carefully select and review every product to ensure quality and value.",
    },
    {
      icon: <Users className="h-12 w-12 text-[#1fbfb8]" />,
      title: "Personal Recommendations",
      description:
        "Get personalized product suggestions based on your needs and preferences.",
    },
    {
      icon: <Award className="h-12 w-12 text-[#1fbfb8]" />,
      title: "Expert Reviews",
      description:
        "Read detailed reviews from our tech specialists before making a purchase.",
    },
    {
      icon: <Zap className="h-12 w-12 text-[#1fbfb8]" />,
      title: "Latest Updates",
      description:
        "Stay informed about the newest gadgets and technology trends.",
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#031163] mb-6">
          Our Services
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          We provide comprehensive services to help you find and purchase the
          perfect tech products.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
        {services.map((service, index) => (
          <Card key={index} className="p-6 hover:shadow-lg transition-shadow">
            <CardHeader>
              <div className="mb-4">{service.icon}</div>
              <CardTitle className="text-[#031163] text-xl">
                {service.title}
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="text-gray-600">{service.description}</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* CTA Section */}
      <div className="bg-gradient-to-r from-[#05716c] to-[#031163] rounded-lg p-12 text-center text-white">
        <h2 className="text-3xl font-bold mb-4">Ready to Get Started?</h2>
        <p className="text-xl mb-8 text-gray-200">
          Explore our curated collection of digital gadgets and find your
          perfect match.
        </p>
        <Button size="lg" className="bg-[#1fbfb8] hover:bg-[#1978a5]">
          Browse Products
        </Button>
      </div>
    </div>
  );
};

export const ContactPage = () => {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
      <div className="text-center mb-16">
        <h1 className="text-4xl md:text-5xl font-bold text-[#031163] mb-6">
          Contact Us
        </h1>
        <p className="text-xl text-gray-600 max-w-3xl mx-auto">
          Have questions about our products or need help finding the right
          gadget? We're here to help!
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Contact Form */}
        <Card className="p-6">
          <CardHeader>
            <CardTitle className="text-[#031163]">Send us a Message</CardTitle>
          </CardHeader>
          <CardContent>
            <form className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" placeholder="John" />
                </div>
                <div>
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" placeholder="Doe" />
                </div>
              </div>
              <div>
                <Label htmlFor="email">Email</Label>
                <Input id="email" type="email" placeholder="john@example.com" />
              </div>
              <div>
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" placeholder="How can we help you?" />
              </div>
              <div>
                <Label htmlFor="message">Message</Label>
                <Textarea
                  id="message"
                  placeholder="Tell us more about your inquiry..."
                  rows={5}
                />
              </div>
              <Button className="w-full bg-[#05716c] hover:bg-[#031163]">
                Send Message
              </Button>
            </form>
          </CardContent>
        </Card>

        {/* Contact Information */}
        <div className="space-y-8">
          <Card className="p-6">
            <CardHeader>
              <CardTitle className="text-[#031163]">Get in Touch</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-[#1fbfb8]" />
                <div>
                  <p className="font-medium">Email</p>
                  <p className="text-gray-600">info@affiligadget.com</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-[#1fbfb8]" />
                <div>
                  <p className="font-medium">Phone</p>
                  <p className="text-gray-600">(555) 123-4567</p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-[#1fbfb8]" />
                <div>
                  <p className="font-medium">Address</p>
                  <p className="text-gray-600">
                    123 Tech Street
                    <br />
                    Digital City, DC 12345
                  </p>
                </div>
              </div>
              <div className="flex items-center space-x-3">
                <Clock className="h-5 w-5 text-[#1fbfb8]" />
                <div>
                  <p className="font-medium">Business Hours</p>
                  <p className="text-gray-600">
                    Mon-Fri: 9AM-6PM
                    <br />
                    Sat-Sun: 10AM-4PM
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="p-6 bg-gradient-to-br from-[#05716c] to-[#031163] text-white">
            <CardHeader>
              <CardTitle>Need Quick Help?</CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-4 text-gray-200">
                Check out our FAQ section or browse our product guides for
                instant answers.
              </p>
              <Button
                variant="outline"
                className="border-white text-white hover:bg-white hover:text-[#05716c]"
              >
                View FAQ
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
};
