import {
  Globe,
  Zap,
  Shield,
  Bell,
  BarChart3,
  Smartphone,
  Clock,
  Users,
} from "lucide-react";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

const features = [
  {
    icon: Globe,
    title: "Global Monitoring",
    description:
      "Monitor from 12 locations worldwide to ensure your site is accessible everywhere.",
    color: "text-blue-500",
  },
  {
    icon: Zap,
    title: "Lightning Fast Alerts",
    description:
      "Get notified within 30 seconds when your website goes down via SMS, email, or Slack.",
    color: "text-yellow-500",
  },
  {
    icon: Shield,
    title: "SSL Certificate Monitoring",
    description:
      "Never let your SSL certificates expire. Get alerts 30, 14, and 7 days before expiration.",
    color: "text-green-500",
  },
  {
    icon: Bell,
    title: "Smart Notifications",
    description:
      "Customize alert rules and escalation policies. Integrate with your favorite tools.",
    color: "text-purple-500",
  },
  {
    icon: BarChart3,
    title: "Detailed Analytics",
    description:
      "View response times, uptime statistics, and performance trends with beautiful charts.",
    color: "text-indigo-500",
  },
  {
    icon: Smartphone,
    title: "Mobile Apps",
    description:
      "Stay connected with native iOS and Android apps. Monitor on the go.",
    color: "text-pink-500",
  },
  {
    icon: Clock,
    title: "1-Minute Checks",
    description:
      "Industry-leading 1-minute monitoring frequency to catch issues before your users do.",
    color: "text-orange-500",
  },
  {
    icon: Users,
    title: "Team Collaboration",
    description:
      "Share monitors with your team, assign incidents, and collaborate on resolutions.",
    color: "text-teal-500",
  },
];

export function FeaturesSection() {
  return (
    <section className="py-20 lg:py-32">
      <div className="container  mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl lg:text-5xl">
            Everything you need to
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              stay online
            </span>
          </h2>
          <p className="mt-4 text-lg text-muted-foreground max-w-3xl mx-auto">
            Comprehensive monitoring tools to keep your websites and APIs
            running smoothly. Get detailed insights and instant alerts when
            something goes wrong.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <Card
              key={index}
              className="group hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
            >
              <CardHeader>
                <div
                  className={`h-12 w-12 rounded-lg bg-gray-100 dark:bg-gray-800 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300`}
                >
                  <feature.icon className={`h-6 w-6 ${feature.color}`} />
                </div>
                <CardTitle className="text-xl">{feature.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <CardDescription className="text-base leading-relaxed">
                  {feature.description}
                </CardDescription>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
