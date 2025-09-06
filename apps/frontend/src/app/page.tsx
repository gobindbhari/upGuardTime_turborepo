"use client";

// import { useState } from "react";
// import { motion } from "framer-motion";
// import { Button } from "@/components/ui/button";
// import { Card, CardContent } from "@/components/ui/card";
// import { Input } from "@/components/ui/input";
// import { Label } from "@/components/ui/label";
// import { useForm } from "react-hook-form";
import { HeroSection } from "@/components/HeroSection";
import { FeaturesSection } from "@/components/FeaturesSection";
import { StatsSection } from "@/components/StatsSection";
import { PricingSection } from "@/components/PricingSection";
import { TestimonialsSection } from "@/components/TestimonialsSection";
import { CTASection } from "@/components/CTASection";

export default function Home() {
  // const [authMode, setAuthMode] = useState<"signin" | "signup">("signin");
  // const {
  //   register,
  //   handleSubmit,
  //   formState: { errors },
  // } = useForm();

  // const onSubmit = (data: any) => {
  //   console.log(`${authMode} form data`, data);
  // };

  return (
    <>
      <main className="mx-auto">
        <HeroSection />
        <FeaturesSection />
        <StatsSection />
        <PricingSection />
        <TestimonialsSection />
        <CTASection />
      </main>

      {/* <div className="min-h-screen bg-white text-gray-900">
      <header className="py-6 border-b border-gray-200">
        <div className="container mx-auto flex justify-between items-center px-4">
          <h1 className="text-2xl font-bold text-indigo-600">BetterUptime</h1>
          <div className="space-x-4">
            <Button onClick={() => setAuthMode("signin")}>Sign In</Button>
            <Button variant="outline" onClick={() => setAuthMode("signup")}>Sign Up</Button>
          </div>
        </div>
      </header>

      <main>
        <section className="py-24 bg-gradient-to-br from-indigo-50 to-white">
          <div className="container mx-auto text-center px-4">
            <motion.h2
              className="text-5xl font-extrabold mb-6"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
            >
              Uptime Monitoring for Modern Teams
            </motion.h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto mb-6">
              Get alerted when your website goes down, integrate with your favorite tools,
              and ensure your team stays informed.
            </p>
            <Button className="text-lg px-6 py-3">Get Started Free</Button>
          </div>
        </section>

        <section className="py-24 bg-white">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-3 gap-12">
              <div>
                <h3 className="text-xl font-semibold mb-2">Real-Time Alerts</h3>
                <p className="text-gray-600">Get notified instantly via email, SMS, phone, or Slack when your site is down.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Incident Management</h3>
                <p className="text-gray-600">Automatically create incidents, assign team members, and communicate with stakeholders.</p>
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Status Pages</h3>
                <p className="text-gray-600">Share real-time uptime data with your users using customizable public status pages.</p>
              </div>
            </div>
          </div>
        </section>
        <section className="py-24 bg-gray-50">
          <div className="container mx-auto px-4 flex justify-center">
            <Card className="w-full max-w-md">
              <CardContent className="p-6">
                <h3 className="text-xl font-semibold text-center mb-4">
                  {authMode === "signin" ? "Sign In" : "Create Account"}
                </h3>
                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                  <div>
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      {...register("email", { required: true })}
                    />
                    {errors.email && (
                      <span className="text-sm text-red-500">Email is required</span>
                    )}
                  </div>
                  <div>
                    <Label htmlFor="password">Password</Label>
                    <Input
                      id="password"
                      type="password"
                      {...register("password", { required: true })}
                    />
                    {errors.password && (
                      <span className="text-sm text-red-500">Password is required</span>
                    )}
                  </div>
                  <Button type="submit" className="w-full">
                    {authMode === "signin" ? "Sign In" : "Sign Up"}
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </section>

        <footer className="py-12 border-t border-gray-200">
          <div className="container mx-auto text-center text-sm text-gray-500">
            © {new Date().getFullYear()} BetterUptime Clone. Built with Next.js and Tailwind CSS.
          </div>
        </footer>
      </main>
    </div> */}
    </>
  );
}
