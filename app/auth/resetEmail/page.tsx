"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useDispatch, useSelector } from "react-redux";
import { useRouter } from "next/navigation";
import { resetEmail } from "@/redux/slice/authSlice";
import Link from "next/link";
import styles from "../signUp/signup.module.css";

const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
});

export default function ResetEmail() {
  const dispatch = useDispatch();
  const router = useRouter();

  // ✅ Get loading from Redux (no TypeScript)
  const { loading } = useSelector((state) => state.auth);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const handleClick = async (data) => {
    try {
      const response = await dispatch(
        resetEmail({ email: data.email })
      ).unwrap();

      if (response.status === true) {
        sessionStorage.setItem("token", response.token);
      }
    } catch (error) {
      console.log("error");
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.formWrapper}>
        <h1 className={styles.title}>Reset Password</h1>

        <form
          onSubmit={handleSubmit(handleClick)}
          className={styles.form}
        >
          <label className={styles.label}>Email</label>

          <input
            type="text"
            placeholder="Enter your email"
            className={styles.input}
            {...register("email")}
          />

          {errors.email && (
            <span className={styles.error}>
              {errors.email.message}
            </span>
          )}

          <button
            type="submit"
            className={styles.button}
            disabled={loading}
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "Sending..." : "Send Reset Link"}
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
// "use client";

// import React from "react";
// import { useForm } from "react-hook-form";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import { useDispatch } from "react-redux";
// import { useRouter, useParams } from "next/navigation";
// import { resetLink } from "@/redux/slice/authSlice";


// const schema = yup.object().shape({
//   password: yup
//     .string()
//     .min(6, "Password must be at least 6 characters")
//     .required("Password is required"),

//   confirm_password: yup
//     .string()
//     .min(6, "Confirm password must be at least 6 characters")
//     .required("Confirm password is required"),
// });

// export default function ResetLink() {
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const params = useParams();

//   const userId = params.userId;
//   const token = params.token;

//   const {
//     register,
//     handleSubmit,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//   });

//   const handleUpdate = async (data) => {
//     const newPassword = {
//       password: data.password,
//       confirm_password: data.confirm_password,
//     };

//     try {
//       const response = await dispatch(
//         resetLink({ userId, token, newPassword })
//       ).unwrap();

//       if (response.status === true) {
//         router.push("auth/signIn");
//       } 
//     } catch (error) {
//       console.log("error", error);
//     }
//   };

//   return (
//     <div className="auth-container">
//       <h3>Change Password</h3>

//       <form onSubmit={handleSubmit(handleUpdate)}>
//         <input
//           type="password"
//           placeholder="Enter your new password.."
//           {...register("password")}
//         />
//         {errors.password && (
//           <span style={{ color: "red" }}>
//             {errors.password.message}
//           </span>
//         )}

//         <input
//           type="password"
//           placeholder="Confirm your new password..."
//           {...register("confirm_password")}
//         />
//         {errors.confirm_password && (
//           <span style={{ color: "red" }}>
//             {errors.confirm_password.message}
//           </span>
//         )}

//         <button type="submit">Change Password</button>
//       </form>
//     </div>
//   );
// }