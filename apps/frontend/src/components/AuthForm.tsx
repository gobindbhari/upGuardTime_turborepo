"use client";

import { useForm } from "react-hook-form";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useState } from "react";
import { Eye, EyeClosed } from "lucide-react";
import axios, { AxiosError } from "axios";
import { BACKEND_URL } from "@/lib/constants";
import { toast } from "react-toastify";
import { useRouter } from "next/navigation";

interface AuthFormProps {
  mode: "signin" | "signup";
}

interface InputTypes {
  user_name?: string;
  password: string;
  email: string;
}

export function AuthForm({ mode }: AuthFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<InputTypes>();
  const [isShow, setIsShow] = useState(false);
  const router = useRouter();

  const onSubmit = async (data: InputTypes) => {
    // console.log(`${mode} form submitted`, data);
    console.log("BACKEND_URL--------", BACKEND_URL);
    try {
      const url = mode === "signup" ?  "create-user" :  "log-in-user";
      const res = await axios.post(`${BACKEND_URL}/${url}`, data);
      // const res =  await axios.post(`http://api-server:5000/${url}`,data);
      if (res.status === 200 || res.status === 201) {
        console.log("sucessfully created");
        console.log("res", res.data);
        toast.success(res.data.message);
        if (mode === "signin") {
          localStorage.setItem("userToken", res.data.data.token);
          router.push("/");
        } else {
          router.push("/sign-in");
        }
        return;
      }
      toast.error("Unexpected response from server.");
    } catch (error) {
      const err = error as AxiosError<{ message: string }>;
      console.error(err);
      if (err.response?.data?.message) {
        toast.error(err.response.data.message);
      } else {
        toast.error("Something went wrong.");
      }
      return;
    }
  };

  return (
    <Card className="w-full max-w-md shadow-lg dark:bg-zinc-900">
      <CardContent className="p-6">
        <h2 className="text-2xl font-bold text-center mb-6 dark:text-white">
          {mode === "signin" ? "Sign In" : "Sign Up"}
        </h2>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          {mode === "signup" && (
            <div>
              <Label htmlFor="email" className="dark:text-white mb-2 ml-1">
                User Name
              </Label>
              <Input
                id="userName"
                type="text"
                placeholder="UserName"
                {...register("user_name", { required: true })}
                className="dark:bg-zinc-800 dark:text-white"
              />
              {errors.user_name && (
                <p className="text-sm text-red-500 mt-1">
                  UserName is required
                </p>
              )}
            </div>
          )}
          <div>
            <Label htmlFor="email" className="dark:text-white mb-2 ml-1">
              Email
            </Label>
            <Input
              id="email"
              type="email"
              placeholder="you@example.com"
              {...register("email", { required: true })}
              className="dark:bg-zinc-800 dark:text-white"
            />
            {errors.email && (
              <p className="text-sm text-red-500 mt-1">Email is required</p>
            )}
          </div>
          <div className="relative">
            <Label htmlFor="password" className="dark:text-white mb-2 ml-1">
              Password
            </Label>
            <Input
              id="password"
              type={isShow ? "text" : "password"}
              placeholder="********"
              {...register("password", { required: true })}
              className="dark:bg-zinc-800 dark:text-white relative"
            />
            <button
              type="button"
              onClick={() => setIsShow(!isShow)}
              className="absolute top-5 right-1 p-2"
            >
              {isShow ? <Eye /> : <EyeClosed />}
            </button>
            {errors.password && (
              <p className="text-sm text-red-500 mt-1">Password is required</p>
            )}
          </div>
          <Button type="submit" className="w-full">
            {mode === "signin" ? "Sign In" : "Sign Up"}
          </Button>
        </form>
      </CardContent>
    </Card>
  );
}

export default function AuthPage() {
  const [mode, setMode] = useState<"signin" | "signup">("signin");

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-zinc-100 dark:bg-zinc-950 p-4">
      <div className="mb-6 space-x-4">
        <Button
          onClick={() => setMode("signin")}
          variant={mode === "signin" ? "default" : "outline"}
        >
          Sign In
        </Button>
        <Button
          onClick={() => setMode("signup")}
          variant={mode === "signup" ? "default" : "outline"}
        >
          Sign Up
        </Button>
      </div>
      <AuthForm mode={mode} />
    </div>
  );
}
