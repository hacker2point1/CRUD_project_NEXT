"use client";

import { yupResolver } from "@hookform/resolvers/yup";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import * as yup from "yup";
import { endpoints } from "@/api/endpoints/endpoints";
import AxiosInstance from "@/api/axios/axios";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import styles from "./updatePassword.module.css";

const schema = yup.object().shape({
  oldPassword: yup.string().required("Current password is required"),
  newPassword: yup
    .string()
    .required("Enter your new password")
    .min(6, "Password must be at least 6 characters"),
});

export default function ResetPassword() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data: any) => {
    const passwordData = {
      oldPassword: data.oldPassword,
      newPassword: data.newPassword,
    };

    try {
      setLoading(true);

      const response = await AxiosInstance.put(
        endpoints.auth.updatePassword,
        passwordData
      );

      if (response?.data?.status === true) {
        toast.success(response.data.message);
        reset();
        router.push("/auth/signIn");
      } else {
        toast.error(response.data.message || "Failed to update password");
      }
    } catch (err: any) {
      toast.error("Failed to update password");
      console.log("error-update-password", err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>Update Password</h1>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className={styles.form}
        >
          <label className={styles.label}>Old Password</label>
          <input
            type="password"
            placeholder="Old password"
            {...register("oldPassword")}
            className={styles.input}
          />
          {errors.oldPassword && (
            <span className={styles.error}>
              {errors.oldPassword.message}
            </span>
          )}

          <label className={styles.label}>New Password</label>
          <input
            type="password"
            placeholder="New password"
            {...register("newPassword")}
            className={styles.input}
          />
          {errors.newPassword && (
            <span className={styles.error}>
              {errors.newPassword.message}
            </span>
          )}

          <button
            type="submit"
            className={styles.primaryBtn}
            disabled={loading}
          >
            {loading ? (
              <span className={styles.loader}></span>
            ) : (
              "Update Password"
            )}
          </button>
        </form>
      </div>
    </div>
  );
}




// "use client"
// import { yupResolver } from '@hookform/resolvers/yup'
// import React from 'react'
// import { useForm } from 'react-hook-form'
// import * as yup from 'yup'
// import { endpoints } from '@/api/endpoints/endpoints'
// import AxiosInstance from '@/api/axios/axios'
// import { useRouter } from 'next/navigation'


// const  schema = yup.object().shape({
//     oldPassword : yup.string().required("current password is required"),
//     newPassword :  yup.string().required("enter  your new password")
//     .min(6, "Password must be at least 6 charecters")
// })

// export default function ResetPassword() {

//     const router = useRouter()
// const{
//     register,
//     handleSubmit,
//     reset,
//     formState:{errors},

// }= useForm({
//     resolver:yupResolver(schema)
// })

// const onSubmit =async(data)=>{
// const passwordData =  {
//     oldPassword : data.oldPassword,
//     newPassword : data.newPassword
// }
// try{
//     const response = await AxiosInstance.put(
//         endpoints.auth.updatePassword,
//         passwordData
//     )

//     if(response?.data?.status === true){
//     //    toast.success("password updated succesfully")
//     alert(response.data.message)
//         router.push("/auth/login")

//     }
//     else{
//         // toast.error(response.data.message)
//         alert("hi updated succesfully")
//     }

// }
// catch(err){
//     console.log("error-update-password",err)
// }
// }


//   return (
//     <>
//       <h1>Update Password</h1>
//       <form onSubmit={handleSubmit(onSubmit)}
//       style={{
//           display:"flex" ,
//           justifyContent : "center",
//           alignItems : "center",
//           flexDirection : "column",
//           gap : "10px"
         
//         }}
//       >
//     <label style={{color:'#000000'}} >Old Password</label>
//     <input placeholder='Old password'{...register("oldPassword")} />
//     {
//         errors.oldPassword &&  <span style={{color:"red"}}>{errors.oldPassword.message}</span>
//     }
//     <label style={{color:'#000000'}}>New Password</label>
//     <input placeholder='New password'{...register("newPassword")} />
//     {
//         errors.newPassword && <span style={{color:"red"}}>{errors.newPassword.message}</span>
//     }

// <input type="submit" value={"Update"}/>
//       </form>
//     </>
//   )
// }
