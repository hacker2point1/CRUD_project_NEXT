"use client";

import AxiosInstance from "@/api/axios/axios";
import { endpoints } from "@/api/endpoints/endpoints";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { toast } from "sonner";

const initialState = {
  productList: [],
  search : "",
  loading : false,
  singleProduct : null
};
export const createProduct = createAsyncThunk(
  "createProduct",
  async (payload) => {
    const response = await AxiosInstance.post(
      endpoints.product.createProduct,
      payload
    );
    return response.data;
  }
);

export const getProductList = createAsyncThunk("getProductList", async () => {
  const response = await AxiosInstance.get(endpoints.product.list);
  return response.data;
});

// add single product
export const getSingleProduct = createAsyncThunk(
  "getSingleProduct",
  async(id)=>{
    const response = await AxiosInstance.get(`/api/product/${id}`)
    return response.data
  }
)
export const deleteProduct = createAsyncThunk(
  "deleteProduct",
  async ( id ) => {
    try{
      const response = await AxiosInstance.delete(`${endpoints.product.delete}/${id}`);
      if(response.data.status === true){
        // 1.
        // return id; 
        // 2. 
        return {id}
          //i have to send the id as a object, if i write return id, then i have to write in .addcase-->filter --> only payload not payload.id
      }

    }catch(error){
      console.log("error", error);
    }
  }
)
export const updateProduct = createAsyncThunk(
  "updateProduct",
  async ({ id, data }: any, { rejectWithValue }) => {
    try {
      const response = await AxiosInstance.put(
        `${endpoints.product.update}/${id}`,
        data
      );
      return response.data;
    } catch (error: any) {
      return rejectWithValue(error.response?.data || "Update product failed");
    }
  }
);




const productSlice = createSlice({
  name: "productSlice",
  initialState,
  reducers: {
    searchData : (state,{payload})=>{
      state.search = payload
    }
  },
  extraReducers: (builder) => {
    builder
    // createProduct
      .addCase(createProduct.pending, (state, { payload }) => {})
      .addCase(createProduct.fulfilled, (state, { payload }) => {
        if (payload.status === true) {
          toast.success(payload.message);
        } else {
          toast.error(payload.message);
        }
      })
      .addCase(createProduct.rejected, (state, { payload }) => {})


      //getProductList
     .addCase(getProductList.pending, (state , {payload}) => {
       
      })
      .addCase(getProductList.fulfilled, (state, { payload }) => {
        
        if (payload.status) {
          state.productList = payload.data;
        }
      })
      .addCase(getProductList.rejected, (state,  {payload}) => {
       
        toast.error("Failed to fetch products");
      })

      // add single product
      .addCase(getSingleProduct.pending,(state,{payload})=>{
        state.loading = true
      })
      .addCase(getSingleProduct.fulfilled,(state,{payload})=>{
        state.loading = false
        state.singleProduct = payload.data
      })
      .addCase(getSingleProduct.rejected,(state,{payload})=>{
        state.loading = true
      })

      //delete product
      .addCase(deleteProduct.pending,(state, {payload})=>{

      })
      // 1.
      // .addCase(deleteProduct.fulfilled,(state, {payload})=>{
      //   state.productList = state.productList.filter((item)=>item._id !== payload)
      // })

      //2. alternate way to write delete product fulfilled
      .addCase(deleteProduct.fulfilled,(state, {payload})=>{
        state.productList = state.productList.filter((item)=>item._id !== payload.id)
      })
      .addCase(deleteProduct.rejected,(state, {payload})=>{
        
      })
      // update product
        .addCase(updateProduct.pending,(state, {payload})=>{

      })
      .addCase(updateProduct.fulfilled,(state, {payload})=>{
          if (payload.status === true) {
          const index = state.productList.findIndex(
            (p) => p._id === payload.data._id,
            toast.success(payload.message)
          );
          if (index !== -1) state.productList[index] = payload.data;
        }
      })
      .addCase(updateProduct.rejected,(state,  {payload})=>{
        toast.error(payload.message)
      })
  },
});

export const {searchData}  =productSlice.actions
export default productSlice;
