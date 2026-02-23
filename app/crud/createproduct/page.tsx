// "use client";
// import { createProduct } from "@/redux/slice/productSlice";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { useRouter } from "next/navigation";
// import React, { useState } from "react";
// import { useForm } from "react-hook-form";
// import { useDispatch } from "react-redux";
// import * as yup from "yup";

// const schema = yup.object().shape({
//   title: yup.string().required("Title is required"),
//   subtitle: yup.string().required("Subtitle is required"),
//   content: yup.string().required("Please provide a content"),
// });

// export default function ProductCreate() {
//   const dispatch = useDispatch();
//   const router = useRouter();
//   const [loading,setLoading] = useState()
//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//   });
//   const handleClick = async (data) => {
//     let createData = {
//       title: data.title,
//       subtitle: data.subtitle,
//       content: data.content,
//     };

//     await dispatch(createProduct(createData)).unwrap();
//     reset()
//     // console.log("Token:", sessionStorage.getItem("token"));
//   };
//   return (
//     <>
//       <div
//         className="createProcuct-main"
//         style={{
//           display: "flex",
//           justifyContent: "center",
//           alignItems: "center",
//           flexDirection: "column",
//         }}
//       >
//         <h1>Create Product</h1>
//         <form
//           onSubmit={handleSubmit(handleClick)}
//           style={{
//             display: "flex",
//             justifyContent: "center",
//             alignItems: "center",
//             flexDirection: "column",
//           }}
//         >
//           <label htmlFor="title">Title</label>
//           <input
//             type="title"
//             id="title"
//             placeholder="enter title"
//             {...register("title")}
//             style={{ marginBottom: "10px", marginLeft: "10px" }}
//           />
//           {errors.title && (
//             <span
//               style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
//             >
//               {errors.title.message}
//             </span>
//           )}

//           <label htmlFor="subtitle">Subtitle</label>
//           <input
//             type="subtitle"
//             id="subtitle"
//             placeholder="Enter your subtitle"
//             {...register("subtitle")}
//             style={{ marginBottom: "10px", marginLeft: "10px" }}
//           />
//           {errors.subtitle && (
//             <span
//               style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
//             >
//               {errors.subtitle.message}
//             </span>
//           )}

//           <label htmlFor="content">content</label>
//           <input
//             id="content"
//             type="content"
//             placeholder="Enter your content"
//             {...register("content")}
//             style={{ marginBottom: "10px", marginLeft: "10px" }}
//           />
//           {errors.content && (
//             <span
//               style={{ color: "red", marginBottom: "10px", marginLeft: "10px" }}
//             >
//               {errors.content.message}
//             </span>
//           )}

          
//           <input type="submit" value={"Create Product"} />
//           <button type='button' onClick={()=>router.push("/crud/productlist")} >View All Products</button>
         
//         </form>
//       </div>
//     </>
//   );
// }



"use client";

import { createProduct } from "@/redux/slice/productSlice";
import { yupResolver } from "@hookform/resolvers/yup";
import { useRouter } from "next/navigation";
import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { useDispatch } from "react-redux";
import * as yup from "yup";
import styles from "../createproduct/createProduct.module.css";

const schema = yup.object().shape({
  title: yup.string().required("Title is required"),
  subtitle: yup.string().required("Subtitle is required"),
  content: yup.string().required("Please provide content"),
});

export default function ProductCreate() {
  const dispatch = useDispatch();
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

  const handleClick = async (data) => {
    try {
      setLoading(true);

      const createData = {
        title: data.title,
        subtitle: data.subtitle,
        content: data.content,
      };

      await dispatch(createProduct(createData)).unwrap();
      reset();
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.card}>
        <h1 className={styles.title}>Create Product</h1>

        <form
          onSubmit={handleSubmit(handleClick)}
          className={styles.form}
        >
          <label className={styles.label}>Title</label>
          <input
            type="text"
            placeholder="Enter title"
            {...register("title")}
            className={styles.input}
          />
          {errors.title && (
            <span className={styles.error}>
              {errors.title.message}
            </span>
          )}

          <label className={styles.label}>Subtitle</label>
          <input
            type="text"
            placeholder="Enter subtitle"
            {...register("subtitle")}
            className={styles.input}
          />
          {errors.subtitle && (
            <span className={styles.error}>
              {errors.subtitle.message}
            </span>
          )}

          <label className={styles.label}>Content</label>
          <textarea
            placeholder="Enter content"
            {...register("content")}
            className={styles.input}
            rows={4}
          />
          {errors.content && (
            <span className={styles.error}>
              {errors.content.message}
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
              "Create Product"
            )}
          </button>

          <button
            type="button"
            onClick={() => router.push("/crud/productlist")}
            className={styles.secondaryBtn}
          >
            View All Products
          </button>
        </form>
      </div>
    </div>
  );
}