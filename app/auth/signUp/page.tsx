

"use client";
import React, { useState } from "react";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import { authRegistration } from "@/redux/slice/authSlice";
import { useRouter } from "next/navigation";
import styles from "../signUp/signup.module.css"
import Link from "next/link";

const schema = yup.object().shape({
  name: yup
    .string()
    .required("Name is required"),
  address: yup
    .string()
    .required("address is required"),

  email: yup.string().email("Invalid Email").required("Email is required"),
  password: yup
    .string()
    .min(6, "Password must be at least 6 characters")
    .max(20, "password cannot exceed 20 characters")
    .required("Password is required"),
  confirmPassword: yup
    .string()
    .min(6, "Confirm Password must be at least 6 characters")
    .max(20, "Confirm password cannot exceed 20 characters")
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Password is required"),
  profileImage: yup
    .mixed()
    .required("Image is required")
    .test(
      "fileExist",
      "Please select an image",
      (value) => value && value.length > 0,
    )
    .test("fileType", "Unsupported file format", (value) =>
      value && value.length > 0
        ? ["image/jpeg", "image/jpg", "image/gif"].includes(value[0].type)
        : false,
    ),
});
export default function Register() {
  const router = useRouter();
  const [img, setImg] = useState();
  console.log("img", img);

  const dispatch = useDispatch();

  const {
    register,
    handleSubmit,
    setValue,
    clearErrors,
    watch,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const imageChange = (e) => {
    const file = e.target.files[0];

    console.log(file, "file");

    if (file && file.type.startsWith("image/")) {
      setImg(file);

      clearErrors("profileImage", file);
    } else {
      alert("please upload your img file");
    }
  };
  const handleClick = async (data) => {
    const formData = new FormData();
    formData.append("name", data.name);
    formData.append("address", data.address);
    formData.append("email", data.email);
    formData.append("password", data.password);
    formData.append("confirmPassword", data.confirmPassword);
    formData.append("profileImage", img);

    const response = await dispatch(authRegistration(formData));

    if (response.payload?.status === true) {
      localStorage.setItem("email", data.email);
      localStorage.setItem("Id", response.payload.user.id);

      router.push("/auth/otp");
    }
       else{
        alert(response.payload?.message)
       }
  };

 
  return (
  <div className={styles.pageWrapper}>
  <div className={styles.formWrapper}>
    <h1 className={styles.title}>Register</h1>

    <form onSubmit={handleSubmit(handleClick)} className={styles.form}>
      <label className={styles.label}>First Name:</label>
      <input
        {...register("name")}
        className={styles.input}
        placeholder="Enter your name"
      />
      {errors.name && (
        <span className={styles.error}>{errors.name.message}</span>
      )}

      <label className={styles.label}>Address:</label>
      <input
        {...register("address")}
        className={styles.input}
        placeholder="Enter your address"
      />
      {errors.address && (
        <span className={styles.error}>{errors.address.message}</span>
      )}

      <label className={styles.label}>Email:</label>
      <input
        {...register("email")}
        className={styles.input}
        placeholder="Enter your Email"
      />
      {errors.email && (
        <span className={styles.error}>{errors.email.message}</span>
      )}

      <label className={styles.label}>Password:</label>
      <input
        {...register("password")}
        className={styles.input}
        placeholder="Enter your Password"
      />
      {errors.password && (
        <span className={styles.error}>{errors.password.message}</span>
      )}

      <label className={styles.label}>Confirm Password:</label>
      <input
        {...register("confirmPassword")}
        className={styles.input}
        placeholder="Confirm Password"
      />
      {errors.confirmPassword && (
        <span className={styles.error}>
          {errors.confirmPassword.message}
        </span>
      )}

      <label className={styles.label}>Profile Image</label>
      <input
        type="file"
        {...register("profileImage")}
        onChange={imageChange}
      />

      <div className={styles.imagePreview}>
        {img && (
          <img
            src={URL.createObjectURL(img)}
            alt="Preview"
            style={{
              width: 150,
              height: 150,
              objectFit: "cover",
              borderRadius: 10,
            }}
          />
        )}
      </div>

      {errors.profileImage && (
        <span className={styles.error}>
          {errors.profileImage.message}
        </span>
      )}

      <button type="submit" className={styles.button}>
        Register
      </button>
      <div className={styles.linkText}>
        <p>Already have an account?</p>
        <button
          type="button"
          onClick={() => router.push("/auth/signIn")}
          className={styles.button}
        >
          Log in
        </button>
      </div>
      
    </form>
  </div>
  </div>
);
}









// "use client";

// import React, { useState } from "react";
// import {
//   Container,
//   Box,
//   TextField,
//   Button,
//   Typography,
//   Avatar,
//   Paper,
// } from "@mui/material";
// import PhotoCamera from "@mui/icons-material/PhotoCamera";
// import { yupResolver } from "@hookform/resolvers/yup";
// import * as yup from "yup";
// import { useForm } from "react-hook-form";
// import { useDispatch } from "react-redux";
// import { authRegistration } from "@/redux/slice/authSlice";
// import { useRouter } from "next/navigation";

// const schema = yup.object().shape({
//   name: yup.string().required("Name is required"),
//   address: yup.string().required("Address is required"),
//   email: yup.string().email("Invalid Email").required("Email is required"),
//   password: yup
//     .string()
//     .min(6, "Password must be at least 6 characters")
//     .max(20, "Password cannot exceed 20 characters")
//     .required("Password is required"),
//   confirmPassword: yup
//     .string()
//     .oneOf([yup.ref("password")], "Passwords must match")
//     .required("Confirm Password is required"),
//   profileImage: yup.mixed().required("Image is required"),
// });

// export default function Register() {
//   const router = useRouter();
//   const dispatch = useDispatch();
//   const [img, setImg] = useState(null);

//   const {
//     register,
//     handleSubmit,
//     setValue,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//   });

//   const imageChange = (e) => {
//     const file = e.target.files[0];
//     if (file && file.type.startsWith("image/")) {
//       setImg(file);
//       setValue("profileImage", file);
//     }
//   };

//   const handleClick = async (data) => {
//     const formData = new FormData();

//     Object.keys(data).forEach((key) => {
//       if (key === "profileImage") {
//         formData.append("profileImage", img);
//       } else {
//         formData.append(key, data[key]);
//       }
//     });

//     const response = await dispatch(authRegistration(formData));

//     if (response.payload?.status === true) {
//       localStorage.setItem("email", data.email);
//       localStorage.setItem("Id", response.payload.user.id);
//       router.push("/auth/otp");
//     }
//   };

//   return (
//     <Container maxWidth="sm">
//       <Paper elevation={6} sx={{ p: 4, mt: 6, borderRadius: 3 }}>
//         <Typography variant="h4" align="center" gutterBottom>
//           Register
//         </Typography>

//         <Box
//           component="form"
//           onSubmit={handleSubmit(handleClick)}
//           sx={{
//             display: "flex",
//             flexDirection: "column",
//             gap: 3, // spacing between fields
//           }}
//           noValidate
//         >
//           <TextField
//             fullWidth
//             label="Name"
//             {...register("name")}
//             error={!!errors.name}
//             helperText={errors.name?.message}
//           />

//           <TextField
//             fullWidth
//             label="Address"
//             {...register("address")}
//             error={!!errors.address}
//             helperText={errors.address?.message}
//           />

//           <TextField
//             fullWidth
//             label="Email"
//             {...register("email")}
//             error={!!errors.email}
//             helperText={errors.email?.message}
//           />

//           <TextField
//             fullWidth
//             type="password"
//             label="Password"
//             {...register("password")}
//             error={!!errors.password}
//             helperText={errors.password?.message}
//           />

//           <TextField
//             fullWidth
//             type="password"
//             label="Confirm Password"
//             {...register("confirmPassword")}
//             error={!!errors.confirmPassword}
//             helperText={errors.confirmPassword?.message}
//           />

//           <Button
//             variant="contained"
//             component="label"
//             startIcon={<PhotoCamera />}
//           >
//             Upload Profile Image
//             <input
//               hidden
//               type="file"
//               accept="image/*"
//               onChange={imageChange}
//             />
//           </Button>

//           {img && (
//             <Avatar
//               src={URL.createObjectURL(img)}
//               sx={{ width: 120, height: 120, mx: "auto" }}
//             />
//           )}

//           {errors.profileImage && (
//             <Typography color="error" align="center">
//               {errors.profileImage.message}
//             </Typography>
//           )}

//           <Button
//             fullWidth
//             variant="contained"
//             size="large"
//             type="submit"
//           >
//             Sign up
//           </Button>
//           <Button
//             fullWidth
//             variant="contained"
//             size="large"
//             type="submit"
//             onClick={()=>router.push("/auth/signIn")}
//           >
//             Sign In 
//           </Button>
//         </Box>
//       </Paper>
//     </Container>
//   );
// }









 // return (
  //   <>
  //     <h1>Register</h1>
  //     <form
  //       onSubmit={handleSubmit(handleClick)}
  //       // style={{ display: "flex", flexDirection: "column" }}
  //     >
  //       <label htmlFor="name">First Name:</label>
  //       <input
  //         {...register("name", { required: true })}
  //         style={{ marginBottom: "10px", marginLeft: "10px" }}
  //         placeholder="Enter your name"
  //       />
  //       {errors.name && (
  //         <span
  //           style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
  //         >
  //           {errors.name.message}
  //         </span>
  //       )}
  //       <br />

  //       <label htmlFor="address">Address:</label>
  //       <input
  //         {...register("address")}
  //         style={{ marginBottom: "10px", marginLeft: "10px" }}
  //         placeholder="Enter your address"
  //       />
  //       {errors.address && (
  //         <span
  //           style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
  //         >
  //           {errors.address.message}
  //         </span>
  //       )}
  //       <br />

  //       <label htmlFor="email">Email:</label>
  //       <input
  //         {...register("email", { required: true })}
  //         style={{ marginBottom: "10px", marginLeft: "10px" }}
  //         placeholder="Enter your Email"
  //       />
  //       {errors.email && (
  //         <span
  //           style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
  //         >
  //           {errors.email.message}
  //         </span>
  //       )}
  //       <br />

  //       <label htmlFor="password">Password:</label>
  //       <input
  //         {...register("password", { required: true })}
  //         style={{ marginBottom: "10px", marginLeft: "10px" }}
  //         placeholder="Enter your Password"
  //       />
  //       {errors.password && (
  //         <span
  //           style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
  //         >
  //           {errors.password.message}
  //         </span>
  //       )}
  //       <br />

  //       <label htmlFor="confirmPassword">Confirm Password:</label>
  //       <input
  //         {...register("confirmPassword", { required: true })}
  //         style={{ marginBottom: "10px", marginLeft: "10px" }}
  //         placeholder="Enter your Confirm Password"
  //       />
  //       {errors.confirmPassword && (
  //         <span
  //           style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
  //         >
  //           {errors.confirmPassword.message}
  //         </span>
  //       )}
  //       <br />
  //       <label>File</label>
  //       <input
  //         type="file"
  //         placeholder="please select a file to upload"
  //         {...register("profileImage")}
  //         onChange={imageChange}
  //       />
  //       <div>
  //         {img && (
  //           <div className="mb-2">
  //             <img
  //               src={URL.createObjectURL(img)}
  //               alt="Preview"
  //               style={{
  //                 width: 200,
  //                 height: 200,
  //                 objectFit: "cover",
  //                 borderRadius: 8,
  //               }}
  //               className="shadow-md"
  //             />
  //           </div>
  //         )}
  //         {errors.profileImage && (
  //           <span style={{ color: "red" }}>{errors.profileImage.message}</span>
  //         )}
  //       </div>

  //       <input type="submit" />
  //       <br />
  //     </form>
  //   </>
  // );
