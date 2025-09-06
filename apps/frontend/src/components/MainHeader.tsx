"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { Menu, X, Shield, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { ThemeToggle } from "@/components/theme-toggle";

export default function MainHeader() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [featuresOpen, setFeaturesOpen] = useState(false);
  const [isToken, setIsToken] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("userToken");
    token && setIsToken(true);
  });

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 pl-5">
      <div className=" flex h-16 items-center justify-between max-w-[2000px] mx-auto w-full">
        <div className="flex items-center space-x-8 w-full">
          <Link href="/" className="flex items-center space-x-2">
            <Shield className="h-8 w-8 text-primary" />
            <span className="text-xl font-bold">UptimeGuard</span>
          </Link>

          <nav className="hidden md:flex items-center space-x-6">
            <div className="relative">
              <button
                className="flex items-center space-x-1 text-sm font-medium transition-colors hover:text-primary"
                onClick={() => setFeaturesOpen(!featuresOpen)}
              >
                <span>Features</span>
                <ChevronDown className="h-4 w-4" />
              </button>
              {featuresOpen && (
                <div className="absolute top-full left-0 mt-2 w-[600px] bg-white dark:bg-gray-900 border rounded-lg shadow-lg p-4 z-50">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-gradient-to-b from-muted/50 to-muted p-6 rounded-md">
                      <Shield className="h-6 w-6 mb-4" />
                      <div className="text-lg font-medium mb-2">
                        Website Monitoring
                      </div>
                      <p className="text-sm text-muted-foreground">
                        Monitor your websites and APIs with 1-minute checks from
                        multiple locations worldwide.
                      </p>
                    </div>
                    <div className="space-y-3">
                      <Link
                        href="/docs"
                        className="block p-3 rounded-md hover:bg-accent"
                      >
                        <div className="font-medium">Uptime Monitoring</div>
                        <p className="text-sm text-muted-foreground">
                          Track website availability and performance.
                        </p>
                      </Link>
                      <Link
                        href="/docs/ssl"
                        className="block p-3 rounded-md hover:bg-accent"
                      >
                        <div className="font-medium">SSL Monitoring</div>
                        <p className="text-sm text-muted-foreground">
                          Monitor SSL certificate expiration.
                        </p>
                      </Link>
                      <Link
                        href="/docs/status"
                        className="block p-3 rounded-md hover:bg-accent"
                      >
                        <div className="font-medium">Status Pages</div>
                        <p className="text-sm text-muted-foreground">
                          Beautiful public status pages for your services.
                        </p>
                      </Link>
                    </div>
                  </div>
                </div>
              )}
            </div>
            <Link
              href="#"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Docs
            </Link>
            <Link
              href="#"
              className="text-sm font-medium transition-colors hover:text-primary"
            >
              Pricing
            </Link>
            {isToken && (
              <Link
                href="/dashboard"
                className="text-sm font-medium transition-colors hover:text-primary"
              >
                Dashboard
              </Link>
            )}
          </nav>
        </div>

        <div className="flex items-center space-x-4">
          <ThemeToggle />
          <div className="hidden md:flex md:items-center md:space-x-2">
            {!isToken && (
              <Button link="/sign-in" variant="ghost">
                Sign In
              </Button>
            )}
            {!isToken && <Button link="/sign-up">Start Free Trial</Button>}
            {isToken && <Button>Sign out</Button>}
          </div>

          <Button
            variant="ghost"
            size="icon"
            className="md:hidden"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? (
              <X className="h-5 w-5" />
            ) : (
              <Menu className="h-5 w-5" />
            )}
          </Button>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="space-y-1 px-4 pb-3 pt-2">
            <Button variant="ghost" className="w-full justify-start">
              Features
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              Pricing
            </Button>
            <Button variant="ghost" className="w-full justify-start">
              Docs
            </Button>
            <div className="pt-4 space-y-2">
              {!isToken && (
                <Button link="/sign-in" variant="outline" className="w-full">
                  Sign In
                </Button>
              )}
              {!isToken && (
                <Button link="/sign-up" className="w-full">
                  Start Free Trial
                </Button>
              )}
              {isToken && <Button onClick={()=> localStorage.removeItem('userToken')}>Sign out</Button>}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
