"use client";

import React from "react";
// import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";
import { logout } from "@/redux/slice/authSlice"; // adjust path
import { useDispatch } from "react-redux";
import { useCookies } from "react-cookie";
import { toast } from "sonner";

export default function LogOut() {
  const dispatch = useDispatch();
  const router = useRouter();
  const cookies = useCookies;
  const handleLogout = () => {
    if (typeof window !== "undefined") {
      cookies.remove("token");
    }
    toast.info("Logged out succesfully");
    dispatch(logout());
    router.replace("/auth/signIn");
  };

  return( 
  <button onClick={handleLogout}>Log Out</button>
);
}
