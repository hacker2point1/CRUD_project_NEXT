"use client";

import React, { useRef, useEffect } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { authLogin } from "@/redux/slice/authSlice";
import { useRouter, useSearchParams } from "next/navigation";
import Link from "next/link";
import { toast } from "sonner";
import { Cookies } from "react-cookie";
import styles from "../signUp/signup.module.css";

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
  const cookies = new Cookies();
  const toastShown = useRef(false);
  const searchParams = useSearchParams();

  useEffect(() => {
    const message = searchParams.get("message");

    if (message && !toastShown.current) {
      toast.error("Please Login first");
      toastShown.current = true;
    }
  }, [searchParams]);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: any) => {
    const response: any = await dispatch(authLogin(data));

    if (response.payload?.status === true) {
      cookies.set("token", response.payload.token, { path: "/" });
      toast.success(response.payload.message || "Login successful");
      router.push("/crud/createproduct");
    } else {
      toast.error(response.payload?.message || "Login failed");
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.formWrapper}>
        <h1 className={styles.title}>Login</h1>

        <form onSubmit={handleSubmit(onSubmit)} className={styles.form}>
          
          <label className={styles.label}>Email</label>
          <input
            className={styles.input}
            placeholder="Enter registered email"
            {...register("email")}
          />
          {errors.email && (
            <span className={styles.error}>{errors.email.message}</span>
          )}

          <label className={styles.label}>Password</label>
          <input
            type="password"
            className={styles.input}
            placeholder="Enter your password"
            {...register("password")}
          />
          {errors.password && (
            <span className={styles.error}>{errors.password.message}</span>
          )}

          <button type="submit" className={styles.button}>
            Login
          </button>

          {/* <div className={styles.linkText}>
            <Link href="/auth/updatePassword" className={styles.link}>
              Update Password?
            </Link>
          </div> */}

          <div className={styles.linkText}>
            <Link href="/auth/resetEmail" className={styles.link}>
              Reset Password
            </Link>
          </div>

          <div className={styles.linkText}>
            <span>Don't have an account? </span>
            <Link href="/auth/signUp" className={styles.link}>
              Register
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}









  // return (
  //   <>
  //     <h1 className="header" style={{display:"flex", justifyContent:"center" , alignItems:"center"}}>Login</h1>

  //     <form
  //       onSubmit={handleSubmit(onSubmit)}
  //       style={{
  //         display: "flex",
  //         justifyContent: "center",
  //         alignItems: "center",
  //         flexDirection: "column",
  //         gap: "10px",
  //       }}
  //     >
  //       <label>Email</label>
  //       <input placeholder="Enter registered email" {...register("email")} />
  //       {errors.email && (
  //         <span style={{ color: "red" }}>{errors.email.message}</span>
  //       )}

  //       <label>Password</label>
  //       <input
  //         type="password"
  //         placeholder="Enter your password"
  //         {...register("password")}
  //       />
  //       {errors.password && (
  //         <span style={{ color: "red" }}>{errors.password.message}</span>
  //       )}

  //       <button type="submit">Login</button>

  //       <Link href="/auth/updatePassword" className="navigate-text-link">
  //         Update Password?
  //       </Link>
  //       <Link href="/auth/resetPassword" className="navigate-text-link">
  //         Reset Password
  //       </Link>

  //       {/* <button
  //         type="button"
  //         onClick={() => router.push("/auth/forgetPassword")}
  //       >
  //         Forget Password
  //       </button> */}
  //       <p>Don't have an account</p>
  //       <button type="button" onClick={() => router.push("/auth/signUp")}>
  //         Register
  //       </button>
  //     </form>
  //   </>
  // );

