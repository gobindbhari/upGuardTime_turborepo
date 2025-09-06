// import { unstable_noStore as noStore } from 'next/cache';


// noStore(); // Opt into dynamic rendering
export const BACKEND_URL = process.env.NEXT_PUBLIC_BACKEND_URL || "http://localhost/api";

if (!BACKEND_URL) {
  throw new Error("BACKEND URL not provided");
}
if (!process.env.NEXT_PUBLIC_BACKEND_URL) {
  throw new Error("process.env.NEXT_PUBLIC_BACKEND_URL not provided");
}