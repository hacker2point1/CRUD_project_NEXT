"use client";

import { useEffect, useState } from "react";
import styles from "../welcomePage/welcome.module.css"
import { useRouter } from "next/navigation";

export default function WelcomePage() {
  // const [welcomeEmail, setWelcomeEmail] = useState<string | null>(null);

  const router = useRouter();

  // useEffect(() => {
  //   const email = localStorage.getItem("email");
  //   setWelcomeEmail(email);
  // }, []);

  return (
    <div className={styles.pageWrapper}>
      {/* Background Video */}
      <video
        autoPlay
        muted
        loop
        playsInline
        className={styles.videoBg}
      >
        <source src="./video/banner_video.mp4" type="video/mp4" />
      </video>
     

      {/* Dark Overlay */}
      <div className={styles.overlay}></div>

      {/* Content */}
      <div className={styles.content}>
        {/* <h1 className={styles.title}>
          {welcomeEmail
            ? `Welcome, ${welcomeEmail}`
            : "Loading..."}
        </h1> */}
        <h1 className={styles.title}>Welcome User</h1>

        <p className={styles.subtitle}>
          Manage your products professionally.
        </p>

<div className={styles.buttonContainer}>
        <button
          className={styles.button}
          onClick={() => router.push("/crud/productlist")}
        >
          Product List
        </button>
        <button
          className={styles.button}
          onClick={() => router.push("/auth/signIn")}
        >
          Sign In
        </button>
        </div>
      </div>
    </div>
  );
}