"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useRouter, useParams } from "next/navigation";
// import { resetPassword } from "@/redux/slice/authSlice";
import Link from "next/link";
import styles from "../../../signUp/signup.module.css";
import { resetPassword } from "@/redux/slice/authSlice";

const schema = yup.object().shape({
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .required("Password is required"),

  confirm_password: yup
    .string()
    .min(6, "Confirm password must be at least 6 characters")
    .required("Confirm password is required"),
});

export default function ResetLink() {
  const dispatch = useDispatch();
  const router = useRouter();
  const params = useParams();

  const { loading } = useSelector((state) => state.auth);

  const userId = params.userId;
  const token = params.token;

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleUpdate = async (data) => {
    try {
      const response = await dispatch(
        resetPassword({
          userId,
          token,
          password: data.password,
          confirm_password: data.confirm_password,
        })
      ).unwrap();

      if (response.status === true) {
        router.push("/auth/signIn");
      }
    } catch (error) {
      console.log("error", error);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.formWrapper}>
        <h1 className={styles.title}>Change Password</h1>

        <form onSubmit={handleSubmit(handleUpdate)} className={styles.form}>
          
          <label className={styles.label}>New Password</label>
          <input
            type="password"
            placeholder="Enter your new password"
            className={styles.input}
            {...register("password")}
          />
          {errors.password && (
            <span className={styles.error}>
              {errors.password.message}
            </span>
          )}

          <label className={styles.label}>Confirm Password</label>
          <input
            type="password"
            placeholder="Confirm your new password"
            className={styles.input}
            {...register("confirm_password")}
          />
          {errors.confirm_password && (
            <span className={styles.error}>
              {errors.confirm_password.message}
            </span>
          )}

          <button
            type="submit"
            className={styles.button}
            disabled={loading}
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "Updating..." : "Change Password"}
          </button>

          <div className={styles.linkText}>
            <Link href="/auth/signIn" className={styles.link}>
              Back to Login
            </Link>
          </div>

        </form>
      </div>
    </div>
  );
}