"use client"
import Image from "next/image";


export default function Home() {
   
  const welcomeEmail = localStorage.getItem("email");
  return (
    <>
    <h1 >Welcome {welcomeEmail}</h1>
    </>
  );
}
