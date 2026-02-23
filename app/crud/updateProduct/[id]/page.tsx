"use client";

import React, { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useParams, useRouter } from "next/navigation";
import styles from "../updateProduct.module.css";
import {
  updateProduct,
  getProductList,
} from "@/redux/slice/productSlice";

export default function UpdateProductPage() {
  const { id } = useParams();
  const dispatch = useDispatch();
  const router = useRouter();

  const { productList, loading } = useSelector(
    (state) => state.product
  );

  useEffect(() => {
    if (!productList.length) {
      dispatch(getProductList());
    }
  }, [dispatch, productList.length]);

  const product = productList.find(
    (item) => item._id === id
  );

  const [formData, setFormData] = useState({
    title: "",
    subtitle: "",
    content: "",
  });

  useEffect(() => {
    if (product) {
      setFormData({
        title: product.title || "",
        subtitle: product.subtitle || "",
        content: product.content || "",
      });
    }
  }, [product]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    dispatch(updateProduct({ id, data: formData }))
      .unwrap()
      .then(() => {
        router.push("/crud/productlist");
      })
      .catch((err) => {
        console.log("Update failed:", err);
      });
  };

  if (!product) {
    return (
      <div className={styles.pageWrapper}>
        <div className={styles.formWrapper}>
          <h2 className={styles.title}>Loading product...</h2>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.pageWrapper}>
      <div className={styles.formWrapper}>
        <h2 className={styles.title}>Update Product</h2>

        <form onSubmit={handleSubmit} className={styles.form}>
          <label className={styles.label}>Title</label>
          <input
            name="title"
            value={formData.title}
            onChange={handleChange}
            className={styles.input}
            required
          />

          <label className={styles.label}>Subtitle</label>
          <input
            name="subtitle"
            value={formData.subtitle}
            onChange={handleChange}
            className={styles.input}
            required
          />

          <label className={styles.label}>Content</label>
          <textarea
            name="content"
            value={formData.content}
            onChange={handleChange}
            className={styles.textarea}
          />

          <button
            type="submit"
            className={styles.button}
            disabled={loading}
            style={{ opacity: loading ? 0.7 : 1 }}
          >
            {loading ? "Updating..." : "Update Product"}
          </button>

          <div className={styles.linkText}>
            <button
              type="button"
              onClick={() => router.push("/crud/productlist")}
              className={styles.cancelBtn}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

// "use client";

// import * as yup from "yup";
// import { yupResolver } from "@hookform/resolvers/yup";
// import { useForm } from "react-hook-form";
// import { useRouter, useParams } from "next/navigation";
// import { useDispatch, useSelector } from "react-redux";
// import { updateProduct, getSingleProduct } from "@/redux/slice/productSlice";
// import { toast } from "sonner";
// import { useEffect, useState } from "react";
// import styles from "../updateProduct.module.css";

// const schema = yup.object({
//   title: yup.string().required("Title is required"),
//   subtitle: yup.string().required("Subtitle is required"),
//   content: yup.string().required("Content is required"),
// });

// export default function UpdateProduct() {
//   const router = useRouter();
//   const params = useParams();
//   const dispatch = useDispatch();

//   const productId = params.id;

//   const { singleProduct, loadingSingle } = useSelector(
//     (state: any) => state.product
//   );

//   const [loadingBtn, setLoadingBtn] = useState(false);

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors },
//   } = useForm({
//     resolver: yupResolver(schema),
//   });

//   /* Fetch Product */
//   useEffect(() => {
//     if (productId) {
//       dispatch(getSingleProduct(productId));
//     }
//   }, [dispatch, productId]);

//   /* Prefill Form */
//   useEffect(() => {
//     if (singleProduct) {
//       reset({
//         title: singleProduct.title,
//         subtitle: singleProduct.subtitle,
//         content: singleProduct.content,
//       });
//     }
//   }, [singleProduct, reset]);

//   const handleClick = async (data: any) => {
//     try {
//       setLoadingBtn(true);

//       const res = await dispatch(
//         updateProduct({ id: productId, data })
//       ).unwrap();

//       toast.success(res.message);
//       router.push("/crud/productlist");
//     } catch (err: any) {
//       toast.error(err.message || "Update failed");
//     } finally {
//       setLoadingBtn(false);
//     }
//   };

//   return (
//     <div className={styles.pageWrapper}>
//       <div className={styles.card}>
//         <h1 className={styles.title}>Update Product</h1>

//         {loadingSingle ? (
//           <>
//             <div className={styles.skeleton}></div>
//             <div className={styles.skeleton}></div>
//             <div className={styles.skeleton}></div>
//           </>
//         ) : (
//           <form
//             onSubmit={handleSubmit(handleClick)}
//             className={styles.form}
//           >
//             <label className={styles.label}>Title</label>
//             <input
//               {...register("title")}
//               className={styles.input}
//             />
//             {errors.title && (
//               <span className={styles.error}>
//                 {errors.title.message}
//               </span>
//             )}

//             <label className={styles.label}>Subtitle</label>
//             <input
//               {...register("subtitle")}
//               className={styles.input}
//             />
//             {errors.subtitle && (
//               <span className={styles.error}>
//                 {errors.subtitle.message}
//               </span>
//             )}

//             <label className={styles.label}>Content</label>
//             <textarea
//               {...register("content")}
//               rows={4}
//               className={styles.input}
//             />
//             {errors.content && (
//               <span className={styles.error}>
//                 {errors.content.message}
//               </span>
//             )}

//             <button
//               type="submit"
//               className={styles.primaryBtn}
//               disabled={loadingBtn}
//             >
//               {loadingBtn ? (
//                 <span className={styles.loader}></span>
//               ) : (
//                 "Update Product"
//               )}
//             </button>

//             <button
//               type="button"
//               onClick={() => router.push("/crud/productlist")}
//               className={styles.secondaryBtn}
//             >
//               View All Products
//             </button>
//           </form>
//         )}
//       </div>
//     </div>
//   );
// }




