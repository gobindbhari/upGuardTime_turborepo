import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import MainHeader from "@/components/MainHeader";
import { Footer } from "@/components/Footer";
import { ToastContainer } from "react-toastify";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  title: "UptimeGuard - Website Monitoring & Uptime Tracking",
  description:
    "Monitor your website uptime with instant alerts. 99.9% uptime guaranteed with 1-minute checks from 12 global locations.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`antialiased  ${inter.className} w-full`}>
        <ThemeProvider
          // attribute="class"
          defaultTheme="dark"
          // enableSystem
          // disableTransitionOnChange={false}
        >
          <ToastContainer />
          <MainHeader />
          {children}
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
