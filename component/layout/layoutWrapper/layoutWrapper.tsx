"use client";

import { usePathname } from "next/navigation";
import Navbar from "../navbar/navbar";


export default function LayoutWrapper({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  const hideRoutes = ["/", "/auth/signUp", "/auth/signIn" , "/auth/resetEmail", "/auth/otp"];
  const shouldHide = hideRoutes.includes(pathname);



//dynamic hide navbar based on route
  // const hideRoutes = ["/auth/signUp", "/auth/signIn" , "/auth/resetEmail","/reset-password/[userId]/[token]"];
  // const normalizedPath = pathname || "";
  // const hideList = [
  //   "/auth/signUp",
  //   "/auth/signIn",
  //   "/auth/resetEmail",
  //   "/auth/reset-password",
  // ];

  // const shouldHide = hideList.some((route) =>
  //   normalizedPath.startsWith(route)
  // );







  return (
    <>
      {!shouldHide && <Navbar />}
      {children}
    </>
  );
}