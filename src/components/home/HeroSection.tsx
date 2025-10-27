import { Button } from "@/components/ui/button";
import { ArrowRight, Users, Leaf, Heart } from "lucide-react";
import { Link } from "react-router-dom";
import heroImage from "@/assets/hero-food-rescue.jpg";

const HeroSection = () => {
  return (
    <div className="relative overflow-hidden">
      {/* Background with image and gradient overlay */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${heroImage})`,
        }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-background/95 via-background/80 to-background/60" />
      </div>
      
      {/* Floating elements */}
      <div className="absolute top-20 left-10 w-16 h-16 bg-primary/20 rounded-full animate-float" />
      <div className="absolute top-40 right-20 w-12 h-12 bg-secondary/20 rounded-full animate-float delay-1000" />
      <div className="absolute bottom-20 left-1/4 w-20 h-20 bg-accent/20 rounded-full animate-float delay-2000" />

      <div className="relative container px-4 sm:px-6 lg:px-8 py-12 sm:py-16 lg:py-32">
        <div className="grid gap-8 lg:grid-cols-2 lg:gap-12 items-center">
          <div className="flex flex-col justify-center space-y-6 sm:space-y-8">
            <div className="space-y-4">
              <div className="inline-flex items-center rounded-full border border-primary/20 bg-primary-light/50 px-3 py-1 text-sm text-primary">
                <Leaf className="mr-2 h-4 w-4" />
                Reducing Food Waste Together
              </div>
              <h1 className="text-3xl font-bold tracking-tight sm:text-4xl md:text-5xl xl:text-6xl">
                Share Food,{" "}
                <span className="gradient-text">Save the Planet</span>
              </h1>
              <p className="max-w-xl text-base sm:text-lg md:text-xl text-muted-foreground leading-relaxed">
                Join thousands of people reducing food waste by sharing surplus meals, 
                fresh produce, and pantry items with your local community.
              </p>
            </div>

            <div className="flex flex-col gap-4 min-[400px]:flex-row">
              <Button 
                size="lg" 
                className="bg-gradient-primary hover:opacity-90 transition-all duration-300 shadow-lg hover:shadow-xl group"
                asChild
              >
                <Link to="/auth">
                  Sign Up Now
                  <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                className="border-primary/20 hover:bg-primary-light/20 transition-all duration-300"
                asChild
              >
                <Link to="/browse">
                  Browse Food
                </Link>
              </Button>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-3 sm:gap-6 pt-6 sm:pt-8">
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-1 sm:mb-2">
                  <Users className="h-4 w-4 sm:h-5 sm:w-5 text-primary mr-1 sm:mr-2" />
                  <div className="text-lg sm:text-2xl font-bold text-primary">50K+</div>
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">Active Users</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-1 sm:mb-2">
                  <Leaf className="h-4 w-4 sm:h-5 sm:w-5 text-success mr-1 sm:mr-2" />
                  <div className="text-lg sm:text-2xl font-bold text-success">200K</div>
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">Meals Saved</div>
              </div>
              <div className="text-center lg:text-left">
                <div className="flex items-center justify-center lg:justify-start mb-1 sm:mb-2">
                  <Heart className="h-4 w-4 sm:h-5 sm:w-5 text-secondary mr-1 sm:mr-2" />
                  <div className="text-lg sm:text-2xl font-bold text-secondary">85%</div>
                </div>
                <div className="text-xs sm:text-sm text-muted-foreground">Satisfaction</div>
              </div>
            </div>
          </div>

          {/* Right side - could be additional image or animation */}
          <div className="relative lg:block hidden">
            <div className="glass-card p-8 rounded-2xl hover-lift">
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                    <Leaf className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold">Start Your Impact Today</h3>
                    <p className="text-sm text-muted-foreground">Every meal shared matters</p>
                  </div>
                </div>
                <div className="space-y-3 text-sm">
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-primary" />
                    <span>Browse available food in your area</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-secondary" />
                    <span>Connect with neighbors and local businesses</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span>Track your environmental impact</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default HeroSection;