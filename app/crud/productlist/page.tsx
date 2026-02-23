"use client";

import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Autocomplete, TextField } from "@mui/material";
import styles from "../productlist/productList.module.css"
import { deleteProduct, getProductList, searchData } from "@/redux/slice/productSlice";
import { toast } from "sonner";
import Swal from "sweetalert2";

export default function ProductListPage() {
  const dispatch = useDispatch();
  const router = useRouter();

  const { productList, search } = useSelector(
    (state) => state.product
  );
    const handleDelete = (id) => {
  Swal.fire({
    title: "Are you sure?",
    text: "This product will be deleted parmanently!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#d33",
    cancelButtonColor: "#3085d6",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      dispatch(deleteProduct(id));
      toast.success("Product deleted successfully");
    }
  });
};

  useEffect(() => {
    dispatch(getProductList());
  }, [dispatch]);

  const filteredList = productList.filter((item) =>
    item.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
  <div className={styles.pageWrapper}>
    <div className={styles.container}>
      <h1 className={styles.title}>Product List</h1>

      <div className={styles.searchWrapper}>
        <Autocomplete
          options={productList}
          sx={{ width: 300 }}
          getOptionLabel={(option) => option.title}
          renderInput={(params) => (
            <TextField {...params} label="Search Product" />
          )}
          onInputChange={(event, value) => {
            dispatch(searchData(value));
          }}
        />
      </div>

      <div className={styles.tableCard}>
        <table className={styles.table}>
          <thead>
            <tr>
              <th>Title</th>
              <th>Subtitle</th>
              <th>Content</th>
              <th>Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredList.map((item) => (
              <tr key={item._id}>
                <td>{item.title}</td>
                <td>{item.subtitle}</td>
                <td>{item.content}</td>
                <td>
                  <div className={styles.actions}>
                    <Link
                      href={`/crud/updateProduct/${item._id}`}
                      className={styles.updateBtn}
                    >
                      Update
                    </Link>

                    <button
                      className={styles.deleteBtn}
                      onClick={() => handleDelete(item._id)}
                    >
                      Delete
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <button
        onClick={() => router.push("/crud/createproduct")}
        className={styles.addBtn}
      >
        Add More Products
      </button>
    </div>
  </div>
);
}


// "use client";

// import { useEffect, useState } from "react";
// // import { useDispatch, useSelector } from "react-redux";
// import Link from "next/link";
// import { getProductList, searchData } from "@/redux/slice/productSlice";
// import { useRouter } from "next/navigation";
// import { Autocomplete, TextField } from "@mui/material";
// import { useDispatch, useSelector } from "react-redux";





// export default function ProductListPage() {
//   const dispatch = useDispatch();
//   const { productList } = useSelector((state) => state.product);

//   const [deleteId, setDeleteId] = useState(null);
//   const [toggle, setToggle] = useState(false);

//   const {products, loading , search} = useSelector((state)=>state.products)
//   const filteredList = products.filter((item)=>{
//     return item.title.toLowerCase().includes(search.toLowerCase())
//   })

//   useEffect(() => {
//     dispatch(getProductList());
//   }, [dispatch]);
//   const router = useRouter()

//   // const handleDelete = async () => {
//   //   await dispatch(deleteProduct(deleteId));
//   //   setToggle(false);
//   // };

//   return (
//     <div style={{ padding: "20px" }}>
//       <h1>Product List</h1>
//       <Autocomplete
//   disablePortal
//   options={products}
//   sx={{ width: 300 }}
//   getOptionLabel={(option)=>option.title}
//   renderInput={(params) => <TextField {...params} label="Movie" />}
//   onInputChange={(event,value,reason)=>{
//     dispatch(searchData(value))
//   }}
// />

//       <table >
//         <thead>
//           <tr >
//             <th >Title</th>
//             <th >Subtitle</th>
//             <th >Content</th>
//             <th >Actions</th>
//           </tr>
//         </thead>

//         <tbody>
//           {productList.map((item, index) => (
//             <tr
//               key={item._id}
//               style={{
//                 background: index % 2 === 0 ? "#E3F2FD" : "#FFF9C4",
//               }}
//             >
//               <td >{item.title}</td>
//               <td >{item.subtitle}</td>
//               <td >{item.content}</td>
//               <td >
//                 <Link href={`/api/post/updateData/${item._id}`}>
//                   Update
//                 </Link>
//                 &nbsp;|&nbsp;
//                 <button
//                   onClick={() => {
//                     setDeleteId(item._id);
//                     setToggle(true);
//                   }}
//                 >
//                   Delete
//                 </button>
//               </td>
//             </tr>
//           ))}
//         </tbody>
//       </table>
//  <button type="button" onClick={()=>router.push("/crud/createproduct")}>
// add more products
//  </button>
 
//       {/* {toggle && <HandleDelete handleDelete={handleDelete} />} */}
//     </div>
//   );
// }



