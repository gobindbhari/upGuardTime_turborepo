"use client";

import { AuthForm } from "@/components/AuthForm";
import { useRouter } from "next/navigation";
import React, { useEffect } from "react";

const Page = () => {
  const router = useRouter();
  useEffect(() => {
    const token = localStorage.getItem("userToken");
    token && router.push("/");
  });
  return (
    <div className="flex justify-center items-center py-10">
      <AuthForm mode="signup" />
    </div>
  );
};

export default Page;
