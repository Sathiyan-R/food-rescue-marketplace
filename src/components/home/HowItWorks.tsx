import { Search, MapPin, Heart, TrendingUp } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Link } from "react-router-dom";

const HowItWorks = () => {
  const steps = [
    {
      icon: Search,
      title: "Discover Food",
      description: "Browse available meals, fresh produce, and pantry items in your neighborhood.",
      color: "text-primary",
      bgColor: "bg-primary-light",
    },
    {
      icon: MapPin,
      title: "Find Nearby",
      description: "Use our map to locate food sources close to you, from homes to restaurants.",
      color: "text-secondary",
      bgColor: "bg-secondary-light",
    },
    {
      icon: Heart,
      title: "Connect & Share",
      description: "Meet your neighbors, build community, and share the joy of giving and receiving.",
      color: "text-accent",
      bgColor: "bg-accent-light",
    },
    {
      icon: TrendingUp,
      title: "Track Impact",
      description: "See how your actions contribute to reducing waste and helping the environment.",
      color: "text-success",
      bgColor: "bg-success-light",
    },
  ];

  return (
    <section className="py-16 lg:py-24">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            How <span className="gradient-text">FoodRescue</span> Works
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Join our community in four simple steps and start making a difference today
          </p>
        </div>

        {/* Desktop view - horizontal flow */}
        <div className="hidden lg:block">
          <div className="relative">
            {/* Connection line */}
            <div className="absolute top-16 left-1/2 transform -translate-x-1/2 w-full max-w-4xl h-0.5 bg-gradient-primary" />
            
            <div className="grid grid-cols-4 gap-8 relative">
              {steps.map((step, index) => (
                <div key={index} className="text-center">
                  <div className="relative mb-6">
                    <div className={`inline-flex items-center justify-center w-16 h-16 rounded-full ${step.bgColor} shadow-soft hover:shadow-medium transition-shadow duration-300`}>
                      <step.icon className={`h-8 w-8 ${step.color}`} />
                    </div>
                    <div className="absolute -top-2 -right-2 w-6 h-6 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-sm font-bold">
                      {index + 1}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{step.title}</h3>
                  <p className="text-muted-foreground">{step.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile view - vertical flow */}
        <div className="lg:hidden space-y-8">
          {steps.map((step, index) => (
            <div key={index} className="flex gap-4">
              <div className="flex-shrink-0">
                <div className="relative">
                  <div className={`flex items-center justify-center w-12 h-12 rounded-full ${step.bgColor}`}>
                    <step.icon className={`h-6 w-6 ${step.color}`} />
                  </div>
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-primary text-primary-foreground rounded-full flex items-center justify-center text-xs font-bold">
                    {index + 1}
                  </div>
                </div>
                {index < steps.length - 1 && (
                  <div className="w-0.5 h-12 bg-border mx-auto mt-4" />
                )}
              </div>
              <div className="flex-1 pt-1">
                <h3 className="text-lg font-semibold mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Call to action */}
        <div className="text-center mt-16">
          <div className="glass-card p-8 rounded-2xl max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold mb-4">Ready to Get Started?</h3>
            <p className="text-muted-foreground mb-6">
              Join thousands of people making a difference in their communities
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:opacity-90"
                asChild
              >
                <Link to="/browse">
                  Start Browsing Food
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary/20 hover:bg-primary-light/20"
                asChild
              >
                <Link to="/add-food">
                  Share Your Food
                </Link>
              </Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HowItWorks;