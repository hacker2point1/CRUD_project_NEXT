// "use client";
// import { createProduct, updateProduct } from "@/redux/slice/productSlice";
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
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//   });
//   const handleClick = async (data) => {
//     let updateData = {
//       title: data.title,
//       subtitle: data.subtitle,
//       content: data.content,
//     };
//     await dispatch(updateProduct(updateData)).unwrap();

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
//         <h1>Updat Product</h1>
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

import * as yup from "yup";
import { yupResolver } from "@hookform/resolvers/yup";
import { useForm } from "react-hook-form";
import { useRouter, useParams } from "next/navigation";
import { useDispatch } from "react-redux";
import { updateProduct } from "@/redux/slice/productSlice";

const schema = yup.object({
    title: yup.string().required("Title is required"),
    subtitle: yup.string().required("Subtitle is required"),
    content: yup.string().required("Content is required"),
});

export default function UpdateProduct() {
    const router = useRouter();
    const params = useParams();
    const dispatch = useDispatch();

    const productId = params.id;

    const { 
      register, 
      handleSubmit,
      reset, 
      formState: { errors } } = useForm({
      resolver: yupResolver(schema),
    });

    const handleClick = async (data: any) => {
        try {
            const res = await dispatch(updateProduct({ id: productId, data })).unwrap();

            if (res.status) {
                // router.push("/crud/productList");
                reset()
                console.log("update succesfull")
            }
        } catch (err) {
            console.log("Update failed", err);
        }
    };

    return (
        <>
            <h1>Update Product</h1>

            <form onSubmit={handleSubmit(handleClick)}
            style={{display:"flex",
              justifyContent:"center",
              alignItems:"center",
              flexDirection:"column"  
            }}>
              <label htmlFor="title">Title</label>
                <input {...register("title")} placeholder="Title" />
                {errors.title && <p>{errors.title.message}</p>}

                <label htmlFor="subtitle">Subtitle</label>
                <input {...register("subtitle")} placeholder="Subtitle" />
                {errors.subtitle && <p>{errors.subtitle.message}</p>}
                <label htmlFor="content">Content</label>
                <input {...register("content")} placeholder="Content" />
                {errors.content && <p>{errors.content.message}</p>}

                <button type="submit">Update</button>
                <button type='button' onClick={()=>router.push("/crud/productlist")} >View All Products</button>
            </form>
        </>
    );
}