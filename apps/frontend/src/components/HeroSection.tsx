import {
  ArrowRight,
  Play,
  CheckCircle,
  Globe,
  Clock,
  Shield,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export function HeroSection() {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-blue-50 via-white to-purple-50 dark:from-gray-900 dark:via-gray-900 dark:to-gray-800">
      {/* Background decoration */}
      <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] dark:bg-grid-slate-700/25 dark:[mask-image:linear-gradient(0deg,rgba(255,255,255,0.1),rgba(255,255,255,0.5))]" />

      <div className="container relative mx-auto">
        <div className="flex flex-col items-center text-center py-20 lg:py-32">
          <Badge variant="secondary" className="mb-8">
            <CheckCircle className="mr-2 h-4 w-4 text-green-500" />
            99.9% uptime guaranteed
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight sm:text-6xl lg:text-7xl">
            Monitor your website&apos;s
            <span className="bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
              {" "}
              uptime
            </span>
          </h1>

          <p className="mt-6 max-w-3xl text-lg leading-8 text-muted-foreground sm:text-xl">
            Get instant alerts when your website goes down. Monitor from 12
            locations worldwide with 1-minute checks. Set up in 30 seconds, no
            credit card required.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <Button size="lg" className="text-lg px-8 py-6">
              Start Free Trial
              <ArrowRight className="ml-2 h-5 w-5" />
            </Button>
            <Button variant="outline" size="lg" className="text-lg px-8 py-6">
              <Play className="mr-2 h-5 w-5" />
              Watch Demo
            </Button>
          </div>

          <div className="mt-12 flex flex-wrap justify-center gap-8 text-sm text-muted-foreground">
            <div className="flex items-center">
              <Globe className="mr-2 h-4 w-4 text-blue-500" />
              12 global locations
            </div>
            <div className="flex items-center">
              <Clock className="mr-2 h-4 w-4 text-green-500" />
              1-minute monitoring
            </div>
            <div className="flex items-center">
              <Shield className="mr-2 h-4 w-4 text-purple-500" />
              SSL monitoring
            </div>
          </div>

          {/* Dashboard preview */}
          <div className="mt-16 w-full max-w-5xl">
            <div className="rounded-xl border bg-white/50 p-4 shadow-xl backdrop-blur dark:bg-gray-900/50">
              <div className="rounded-lg bg-gradient-to-br from-gray-50 to-gray-100 p-8 dark:from-gray-800 dark:to-gray-900">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">Uptime</p>
                        <p className="text-2xl font-bold text-green-600">
                          99.99%
                        </p>
                      </div>
                      <div className="h-12 w-12 rounded-full bg-green-100 dark:bg-green-900/20 flex items-center justify-center">
                        <CheckCircle className="h-6 w-6 text-green-600" />
                      </div>
                    </div>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Response Time
                        </p>
                        <p className="text-2xl font-bold">245ms</p>
                      </div>
                      <div className="h-12 w-12 rounded-full bg-blue-100 dark:bg-blue-900/20 flex items-center justify-center">
                        <Clock className="h-6 w-6 text-blue-600" />
                      </div>
                    </div>
                  </div>
                  <div className="bg-white dark:bg-gray-800 rounded-lg p-4 shadow-sm">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-muted-foreground">
                          Incidents
                        </p>
                        <p className="text-2xl font-bold text-green-600">0</p>
                      </div>
                      <div className="h-12 w-12 rounded-full bg-purple-100 dark:bg-purple-900/20 flex items-center justify-center">
                        <Shield className="h-6 w-6 text-purple-600" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Status indicators */}
                <div className="flex justify-center space-x-1">
                  {Array.from({ length: 90 }).map((_, i) => (
                    <div
                      key={i}
                      className={`h-8 w-1 rounded-sm ${
                        Math.random() > 0.05 ? "bg-green-500" : "bg-red-500"
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
