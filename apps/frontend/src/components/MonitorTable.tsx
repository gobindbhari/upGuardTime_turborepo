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
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Loader2,
  LoaderIcon,
  SquareArrowOutUpRight,
  XCircle,
} from "lucide-react";
// import axios from "axios";
import axiosInstance from "@/lib/axiosInstance";
import { BACKEND_URL } from "@/lib/constants";
import { useRouter } from "next/navigation";
import { toast } from "react-toastify";

// const websites = [
//   { id: "1", url: "https://example.com", responseTime: "120ms", status: "Up", time: "2025-07-24 10:00" },
//   { id: "2", url: "https://testsite.com", responseTime: "-", status: "Checking", time: "2025-07-24 10:05" },
//   { id: "3", url: "https://downsite.com", responseTime: "-", status: "Down", time: "2025-07-24 09:50" },
// ];

interface WebsitesType {
  id: string;
  url: string;
  responseTime: string;
  status: string;
  last_time_checked: string;
  rawDate: Date;
}
interface FormType { url: string, duration: string}

export default function MonitorTable() {
  const { register, handleSubmit, reset, formState: {isSubmitting} } = useForm<FormType>();
  const [websites, setWebsites] = useState<WebsitesType[]>([]);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const router = useRouter();

  const fetchWebsites = async () => {
    setWebsites([]);
    try {
      const res = await axiosInstance.get(`${BACKEND_URL}/all-user-website`);
      const data = res.data.data;
      console.log("data--------", data);
      if(res.status === 200 || res.status === 201 ){
        const setData: WebsitesType[] = data.map(
        (e: {
          url: string;
          id: string;
          website_ticks: {
            response_time_ms: number;
            status: string;
            createdAt: Date;
          }[];
        }) => {
          const tick = e.website_ticks[0];
          const date = new Date(tick.createdAt);

          const formattedDate = `${String(date.getDate()).padStart(2, "0")}-${String(date.getMonth() + 1).padStart(2, "0")}-${date.getFullYear()} ${String(date.getHours()).padStart(2, "0")}:${String(date.getMinutes()).padStart(2, "0")}:${String(date.getSeconds()).padStart(2, "0")}`;

          return {
            url: e.url,
            id: e.id,
            responseTime: e.website_ticks[0].response_time_ms,
            status: e.website_ticks[0].status,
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
    }
    } catch (error) {
      console.error("Failed to fetch websites:", error);
    }
  };

  useEffect(() => {
    fetchWebsites();
  }, []);

  
  const onSubmit = async (data: FormType) => {
    console.log("Submitted Website:", data);
    try {
      const res = await axiosInstance.post(`${BACKEND_URL}/create-website`, data)
      if (res.status === 200) {
        toast.success(res.data.data.message || "Successfully created website")
        reset();
        return
      }else{
        toast.error(res.data.message || 'Something went wrong')
        return
      }
    } catch (error) {
      toast.error('Something went wrong')
      return
    }
  };

  const renderStatus = (status: string) => {
    if (status === "up") {
      return <CheckCircle2 className="text-green-400 w-5 h-5" />;
    } else if (status === "down") {
      return <XCircle className="text-red-500 w-5 h-5" />;
    } else {
      return <Loader2 className="text-yellow-400 w-5 h-5 animate-spin" />;
    }
  };

const refreshfc = async () => {
  setIsRefreshing(true);
  await fetchWebsites();
  setIsRefreshing(false);
  console.log("refresh btn clicked");
};


  return (
    <div className="min-h-screen bg-black text-white p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Dashboard</h1>
        <div className="flex items-center gap-4">
          <Button onClick={() => refreshfc()} variant="outline" disabled={isRefreshing} >
            {isRefreshing ? <LoaderIcon className="animate-spin" /> : "Refresh"}
          </Button>
          <Dialog>
            <DialogTrigger asChild>
              <Button variant="outline">Add Website</Button>
            </DialogTrigger>
            <DialogContent className="bg-zinc-900 border-zinc-700">
              <DialogHeader>
                <DialogTitle className="text-white">Add Website</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
                <Input
                  className="bg-zinc-800 border-zinc-600 text-white"
                  placeholder="Website URL"
                  {...register("url", { required: true })}
                />
                <Input
                  className="bg-zinc-800 border-zinc-600 text-white"
                  placeholder="Duration (e.g. 3m, 5m)"
                  {...register("duration", { required: true })}
                />
                <Button type="submit" disabled={isSubmitting} className="w-full">
                   
                  {isSubmitting ? <LoaderIcon className="animate-spin"/> : "Add"}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      <Card className="bg-zinc-900 border-zinc-700">
        <CardContent className="py-1 pl-3  overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className=" bg-gray-800 rounded-lg">
                <TableHead className="text-white">Website URL</TableHead>
                <TableHead className="text-white">Response Time</TableHead>
                <TableHead className="text-white">Status</TableHead>
                <TableHead className="text-white">Last Checked</TableHead>
                <TableHead className="text-white">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {websites.map((site) => (
                <motion.tr
                  key={site.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.3 }}
                  className="border-b border-zinc-700"
                >
                  <TableCell className="text-white">{site.url}</TableCell>
                  <TableCell className="text-white">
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
                  <TableCell className="text-white">
                    {site.last_time_checked}
                  </TableCell>
                  <TableCell className="flex justify-center">
                    <Button
                      variant="secondary"
                      className="text-gray-100"
                      onClick={() => router.push(`website/${site.id}`)}
                    >
                      View
                      <SquareArrowOutUpRight />
                    </Button>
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
