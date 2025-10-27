import { TrendingUp, Users, Leaf, MapPin } from "lucide-react";

const StatsSection = () => {
  const stats = [
    {
      icon: Leaf,
      value: "500K+",
      label: "Pounds of Food Saved",
      description: "Diverted from landfills",
      color: "text-success",
      bgColor: "bg-success-light",
    },
    {
      icon: Users,
      value: "50K+",
      label: "Community Members",
      description: "Making a difference",
      color: "text-primary",
      bgColor: "bg-primary-light",
    },
    {
      icon: TrendingUp,
      value: "85%",
      label: "Waste Reduction",
      description: "In participating areas",
      color: "text-secondary",
      bgColor: "bg-secondary-light",
    },
    {
      icon: MapPin,
      value: "250+",
      label: "Cities Covered",
      description: "And growing every day",
      color: "text-accent",
      bgColor: "bg-accent-light",
    },
  ];

  return (
    <section className="py-16 lg:py-24 bg-muted/30">
      <div className="container">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold tracking-tight mb-4">
            Our <span className="gradient-text">Global Impact</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Together, we're building a more sustainable future by connecting communities 
            and reducing food waste one meal at a time.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="glass-card p-6 rounded-2xl hover-lift group text-center"
            >
              <div className={`inline-flex items-center justify-center w-12 h-12 rounded-lg ${stat.bgColor} mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <stat.icon className={`h-6 w-6 ${stat.color}`} />
              </div>
              <div className="text-3xl font-bold mb-2">{stat.value}</div>
              <div className="font-semibold text-foreground mb-1">{stat.label}</div>
              <div className="text-sm text-muted-foreground">{stat.description}</div>
            </div>
          ))}
        </div>

        {/* Additional impact metrics */}
        <div className="mt-16 grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="glass-card p-6 rounded-2xl hover-lift">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-success flex items-center justify-center">
                <Leaf className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold text-lg">Environmental Impact</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Every rescued meal prevents methane emissions and conserves the resources 
              used in food production.
            </p>
            <div className="text-2xl font-bold text-success">2.3M lbs</div>
            <div className="text-sm text-muted-foreground">CO₂ equivalent saved</div>
          </div>

          <div className="glass-card p-6 rounded-2xl hover-lift">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-gradient-primary flex items-center justify-center">
                <Users className="h-5 w-5 text-white" />
              </div>
              <h3 className="font-semibold text-lg">Community Building</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Connecting neighbors and fostering relationships through the simple 
              act of sharing food.
            </p>
            <div className="text-2xl font-bold text-primary">95%</div>
            <div className="text-sm text-muted-foreground">Report feeling more connected</div>
          </div>

          <div className="glass-card p-6 rounded-2xl hover-lift">
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                <TrendingUp className="h-5 w-5 text-secondary-foreground" />
              </div>
              <h3 className="font-semibold text-lg">Economic Savings</h3>
            </div>
            <p className="text-muted-foreground mb-4">
              Helping families save money while businesses reduce disposal costs 
              and tax liabilities.
            </p>
            <div className="text-2xl font-bold text-secondary">$2.1M</div>
            <div className="text-sm text-muted-foreground">Total savings generated</div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default StatsSection;