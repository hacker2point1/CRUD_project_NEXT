"use client";

import { useDispatch } from "react-redux";
import { useRouter } from "next/navigation";

import { useRef } from "react";
import { verifyOtp } from "@/redux/slice/authSlice";
import { toast } from "sonner";
import styles from "../otp/otp.module.css"

export default function OtpVerify() {
    const dispatch = useDispatch();
    const router = useRouter();

    const inputsRef = useRef([]);

    const userId = localStorage.getItem("Id");
    const email = localStorage.getItem("email");

    const handleChange = (e, index) => {
        const value = e.target.value.replace(/\D/g, "").slice(-1);
        e.target.value = value;

        if (value && inputsRef.current[index + 1]) {
            inputsRef.current[index + 1].focus();
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();

        const otp = inputsRef.current.map((input) => input.value).join("");

        if (otp.length !== 6) {
            alert("Please enter complete OTP");
            return;
        }

        const payload = {
            userId,
            otp,
        };

        const result = await dispatch(verifyOtp(payload));

        if (result.payload?.status === true) {
            toast.success(result.payload?.message)
            router.push("/auth/signIn");

        } else {
            alert(result.payload?.message || "OTP verification failed");
        }
    };

    
    return (
  <div className={styles.pageWrapper}>
    <div className={styles.card}>
      <h2 className={styles.title}>OTP Verification</h2>

      <p className={styles.subtitle}>
        OTP sent to <span className={styles.email}>{email}</span>
      </p>

      <p className={styles.helperText}>Enter your OTP below</p>

      <form onSubmit={handleSubmit}>
        <div className={styles.otpContainer}>
          {Array.from({ length: 6 }).map((_, index) => (
            <input
              key={index}
              ref={(el) => (inputsRef.current[index] = el)}
              type="text"
              maxLength="1"
              onChange={(e) => handleChange(e, index)}
              className={styles.otpInput}
            />
          ))}
        </div>

        <button type="submit" className={styles.button}>
          Verify OTP
        </button>
      </form>
    </div>
  </div>
);
}





// return (
    //     <div style={{ textAlign: "center", marginTop: "40px" }}>
    //         <h2>OTP Verification</h2>

    //         <p>
    //             OTP sent to <strong>{email}</strong>
    //         </p>

    //         <h6 style={{ color: "green" }}>Enter your OTP below</h6>

    //         <form onSubmit={handleSubmit}>
    //             <div
    //                 style={{
    //                     display: "flex",
    //                     justifyContent: "center",
    //                     gap: "10px",
    //                 }}
    //             >
    //                 {Array.from({ length: 6 }).map((_, index) => (
    //                     <input
    //                         key={index}
    //                         ref={(el) => (inputsRef.current[index] = el)}
    //                         type="text"
    //                         maxLength="1"
    //                         onChange={(e) => handleChange(e, index)}
    //                         style={{
    //                             width: "40px",
    //                             height: "40px",
    //                             textAlign: "center",
    //                             fontSize: "20px",
    //                         }}
    //                     />
    //                 ))}
    //             </div>

    //             <br />

    //             <button type="submit" style={{ padding: "10px 20px" }}>
    //                 Verify OTP
    //             </button>
    //         </form>
    //     </div>
    // );
