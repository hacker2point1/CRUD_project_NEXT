"use client";

import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { getProfile, checkToken } from "@/redux/slice/authSlice";
import { useRouter } from "next/navigation";
import styles from "./profile.module.css";

export default function ProfilePage() {
  const dispatch = useDispatch();
  const { user, loading, isloggedIn } = useSelector((state) => state.auth);
  const router = useRouter();
  const [authChecked, setAuthChecked] = useState(false);

  useEffect(() => {
    dispatch(checkToken());
    setAuthChecked(true);
  }, [dispatch]);

  useEffect(() => {
    if (authChecked && !isloggedIn) {
      router.push("/auth/signIn");
    } else if (authChecked && isloggedIn) {
      dispatch(getProfile());
    }
  }, [authChecked, isloggedIn, dispatch, router]);

  if (!authChecked || loading) {
    return <div className={styles.loader}>Loading...</div>;
  }

  return (
    <div className={styles.container}>
      <div className={styles.card}>
        <h1 className={styles.title}>My Profile</h1>

        {user && (
          <>
            {/* Profile Image */}
            <div className={styles.imageWrapper}>
              {/* <img
                src={
                  user.profileImage
                    ? `http://localhost:4000${user.profileImage}`
                    : "/default-avatar.png"
                }
                alt="Profile"
                className={styles.profileImage}
              /> */}
              <img src="http://localhost:4000/uploads/123456.png" alt="product" />
            </div>

            {/* User Info */}
            <div className={styles.info}>
              <div className={styles.row}>
                <span>Name</span>
                <p>{user.name}</p>
              </div>

              <div className={styles.row}>
                <span>Email</span>
                <p>{user.email}</p>
              </div>

              <div className={styles.row}>
                <span>Address</span>
                <p>{user.address}</p>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}