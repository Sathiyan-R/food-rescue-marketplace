import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Star, Heart } from "lucide-react";
import { Link } from "react-router-dom";

const FeaturedFood = () => {
  const featuredItems = [
    {
      id: 1,
      title: "Fresh Vegetable Box",
      description: "Organic vegetables from our garden - tomatoes, lettuce, carrots, and more!",
      image: "https://images.unsplash.com/photo-1540420773420-3366772f4999?w=400&h=300&fit=crop",
      location: "Downtown, 0.3 miles away",
      time: "Available until 6 PM",
      rating: 4.9,
      reviews: 23,
      price: "Free",
      type: "Produce",
      seller: {
        name: "Sarah's Garden",
        avatar: "https://images.unsplash.com/photo-1494790108755-2616b612b3fd?w=40&h=40&fit=crop&crop=face",
        verified: true,
      }
    },
    {
      id: 2,
      title: "Homemade Pasta Meals",
      description: "Delicious homemade pasta with marinara sauce, enough for 2-3 people.",
      image: "https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=400&h=300&fit=crop",
      location: "Midtown, 0.7 miles away",
      time: "Available until 8 PM",
      rating: 4.8,
      reviews: 15,
      price: "$8",
      type: "Prepared",
      seller: {
        name: "Maria's Kitchen",
        avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face",
        verified: true,
      }
    },
    {
      id: 3,
      title: "Bakery Day-Old Items",
      description: "Fresh bread, pastries, and muffins from yesterday - still delicious!",
      image: "https://images.unsplash.com/photo-1509440159596-0249088772ff?w=400&h=300&fit=crop",
      location: "Main Street, 1.2 miles away",
      time: "Available until 5 PM",
      rating: 4.7,
      reviews: 42,
      price: "$5",
      type: "Bakery",
      seller: {
        name: "Corner Bakery",
        avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face",
        verified: true,
      }
    },
  ];

  const typeColors = {
    Produce: "bg-success-light text-success",
    Prepared: "bg-secondary-light text-secondary",
    Bakery: "bg-accent-light text-accent",
  };

  return (
    <section className="py-16 lg:py-24 bg-muted/20">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            Featured <span className="gradient-text">Food Near You</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Discover amazing food offerings from your neighbors and local businesses
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {featuredItems.map((item) => (
            <div
              key={item.id}
              className="glass-card rounded-2xl overflow-hidden hover-lift group cursor-pointer"
            >
              <div className="relative h-48 overflow-hidden">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />
                <div className="absolute top-3 left-3">
                  <Badge className={typeColors[item.type as keyof typeof typeColors]}>
                    {item.type}
                  </Badge>
                </div>
                <div className="absolute top-3 right-3">
                  <Button
                    variant="secondary"
                    size="sm"
                    className="w-8 h-8 p-0 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30"
                  >
                    <Heart className="h-4 w-4" />
                  </Button>
                </div>
                <div className="absolute bottom-3 right-3">
                  <div className="bg-primary text-primary-foreground px-2 py-1 rounded-lg text-sm font-semibold">
                    {item.price}
                  </div>
                </div>
              </div>

              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">
                    {item.title}
                  </h3>
                  <div className="flex items-center gap-1 text-sm">
                    <Star className="h-4 w-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-medium">{item.rating}</span>
                    <span className="text-muted-foreground">({item.reviews})</span>
                  </div>
                </div>

                <p className="text-muted-foreground text-sm mb-3 line-clamp-2">
                  {item.description}
                </p>

                <div className="space-y-2 mb-4">
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4" />
                    {item.location}
                  </div>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Clock className="h-4 w-4" />
                    {item.time}
                  </div>
                </div>

                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <img
                      src={item.seller.avatar}
                      alt={item.seller.name}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <div>
                      <div className="text-sm font-medium flex items-center gap-1">
                        {item.seller.name}
                        {item.seller.verified && (
                          <div className="w-4 h-4 bg-primary rounded-full flex items-center justify-center">
                            <div className="w-2 h-2 bg-white rounded-full" />
                          </div>
                        )}
                      </div>
                    </div>
                  </div>
                  <Button size="sm" className="bg-gradient-primary hover:opacity-90">
                    View Details
                  </Button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center">
          <Button 
            variant="outline" 
            size="lg" 
            className="border-primary/20 hover:bg-primary-light/20"
            asChild
          >
            <Link to="/browse">
              View All Available Food
            </Link>
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedFood;