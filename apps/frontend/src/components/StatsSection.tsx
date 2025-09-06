import { TrendingUp, Users, Globe, Clock } from "lucide-react";

const stats = [
  {
    icon: TrendingUp,
    value: "99.99%",
    label: "Average Uptime",
    description: "Across all monitored websites",
  },
  {
    icon: Users,
    value: "50K+",
    label: "Happy Customers",
    description: "Trust us with their monitoring",
  },
  {
    icon: Globe,
    value: "12",
    label: "Global Locations",
    description: "Monitoring from around the world",
  },
  {
    icon: Clock,
    value: "< 30s",
    label: "Alert Speed",
    description: "Get notified instantly",
  },
];

export function StatsSection() {
  return (
    <section className="py-20 bg-muted/50">
      <div className="container mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Trusted by thousands of companies worldwide
          </h2>
          <p className="mt-4 text-lg text-muted-foreground">
            Join the companies that rely on us to keep their websites online
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <div key={index} className="text-center group">
              <div className="mb-4 inline-flex h-16 w-16 items-center justify-center rounded-full bg-primary/10 group-hover:bg-primary/20 transition-colors duration-300">
                <stat.icon className="h-8 w-8 text-primary" />
              </div>
              <div className="text-4xl font-bold text-primary mb-2">
                {stat.value}
              </div>
              <div className="text-xl font-semibold mb-1">{stat.label}</div>
              <div className="text-sm text-muted-foreground">
                {stat.description}
              </div>
            </div>
          ))}
        </div>

        {/* Company logos */}
        <div className="mt-20">
          <p className="text-center text-sm text-muted-foreground mb-8">
            Trusted by industry leaders
          </p>
          <div className="flex justify-center items-center space-x-12 opacity-60">
            {["Shopify", "GitHub", "Stripe", "Vercel", "Notion", "Linear"].map(
              (company, index) => (
                <div
                  key={index}
                  className="text-xl font-bold text-muted-foreground hover:text-foreground transition-colors"
                >
                  {company}
                </div>
              ),
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
