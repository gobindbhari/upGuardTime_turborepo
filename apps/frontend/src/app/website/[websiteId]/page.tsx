"use client";

import React, { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
// import {
//   Dialog,
//   DialogContent,
//   DialogHeader,
//   DialogTitle,
//   DialogTrigger,
// } from "@/components/ui/dialog";
// import { Input } from "@/components/ui/input";
// import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { CheckCircle2, Loader2, XCircle } from "lucide-react";
// import axios from "axios";
import axiosInstance from "@/lib/axiosInstance";
import { BACKEND_URL } from "@/lib/constants";
import { useParams } from "next/navigation";

interface WebsitesType {
  responseTime: string;
  status: string;
  last_time_checked: string;
  rawDate: Date;
}
export default function MonitorTable() {
  const [websites, setWebsites] = useState<WebsitesType[]>([]);
  const [websitesInfo, setWebsitesInfo] = useState<{ url: string }>();
  const params = useParams();

  const fetchWebsites = async () => {
    setWebsites([]);
    try {
      const res = await axiosInstance.get(
        `${BACKEND_URL}/status/${params.websiteId}`,
      );
      const data = res.data.data;
      console.log("data--------", data);
      setWebsitesInfo({
        url: data.url,
      });
      const setData: WebsitesType[] = data.website_ticks.map(
        (e: { response_time_ms: number; status: string; createdAt: Date }) => {
          const tick = e;
          const date = new Date(tick.createdAt);

          const formattedDate = `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;

          return {
            responseTime: e.response_time_ms,
            status: e.status,
            last_time_checked: formattedDate,
            rawDate: tick.createdAt,
          };
        },
      );
      setWebsites(
        setData.sort(
          (a, b) =>
            new Date(b.rawDate).getTime() - new Date(a.rawDate).getTime(),
        ),
      );
      console.log("setData--------", setData);
    } catch (error) {
      console.error("Failed to fetch websites:", error);
    }
  };

  useEffect(() => {
    fetchWebsites();
  }, []);

  const renderStatus = (status: string) => {
    if (status === "up") {
      return <CheckCircle2 className="text-green-400 w-5 h-5" />;
    } else if (status === "down") {
      return <XCircle className="text-red-500 w-5 h-5" />;
    } else {
      return <Loader2 className="text-yellow-400 w-5 h-5 animate-spin" />;
    }
  };

  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">{websitesInfo?.url}</h1>
        <div className="flex items-center gap-4">
          <Button onClick={() => fetchWebsites()} variant="outline">
            Refresh
          </Button>
        </div>
      </div>

      <Card className="bg-zinc-900 border-zinc-700 max-w-xl mx-auto">
        <CardContent className="py-1 pl-3  overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className=" bg-gray-800 rounded-lg">
                <TableHead className="text-white">Response Time</TableHead>
                <TableHead className="text-white">Status</TableHead>
                <TableHead className="text-white">Last Checked</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {websites.map((site, i) => (
                <motion.tr
                  key={i}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-b border-zinc-700"
                >
                  {/* <TableCell className="text-white">{site.url}</TableCell> */}
                  <TableCell className="text-white pl-7">
                    {site.responseTime}
                  </TableCell>
                  <TableCell
                    className={`text-white font-bold flex gap-1 ${
                      site.status === "up"
                        ? "text-green-400"
                        : site.status === "down"
                          ? "text-red-500"
                          : "text-yellow-400"
                    }`}
                  >
                    {renderStatus(site.status)} {site.status}
                  </TableCell>
                  <TableCell className="text-white text-center">
                    {site.last_time_checked}
                  </TableCell>
                </motion.tr>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
