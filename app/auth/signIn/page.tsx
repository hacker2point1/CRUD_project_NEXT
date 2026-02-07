"use client";

import React, { useRef } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { authLogin } from "@/redux/slice/authSlice";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Cookies } from "react-cookie";
import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

const schema = yup.object({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(20, "Password cannot exceed 20 characters")
    .required("Password is required"),
});

export default function Login() {
  const dispatch = useDispatch();
  const router = useRouter();
  let cookies = new Cookies();
  //show pop up to log in first
  const toastShown = useRef(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    const message = searchParams.get("message");

    if (message && !toastShown.current) {
      toast.error("Please Login first");
      toastShown.current = true;
    }
  }, []);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    const response = await dispatch(authLogin(data));

    if (response.payload?.status === true) {
      // sessionStorage.setItem("token", response.payload.token);
      cookies.set("token", response.payload.token, { path: "/" });
      toast.success(response.payload.message || "Login successful");
      router.push("/crud/createproduct");
    } else {
      toast.error(response.payload?.message || "Login failed");
    }
  };

  return (
    <>
      <h1 className="header">Login</h1>

      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: "10px",
        }}
      >
        <label>Email</label>
        <input placeholder="Enter registered email" {...register("email")} />
        {errors.email && (
          <span style={{ color: "red" }}>{errors.email.message}</span>
        )}

        <label>Password</label>
        <input
          type="password"
          placeholder="Enter your password"
          {...register("password")}
        />
        {errors.password && (
          <span style={{ color: "red" }}>{errors.password.message}</span>
        )}

        <button type="submit">Login</button>

        <Link href="/auth/update-password" className="navigate-text-link">
          Update Password?
        </Link>

        <button
          type="button"
          onClick={() => router.push("/auth/reset-password")}
        >
          Forget Password
        </button>

        <button type="button" onClick={() => router.push("/auth/signUp")}>
          Register
        </button>
      </form>
    </>
  );
}





