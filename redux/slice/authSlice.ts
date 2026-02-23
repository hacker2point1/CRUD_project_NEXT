
"use client"
import { extractEtag } from "next/dist/server/image-optimizer";
import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import { create } from "domain";
import axiosInstance from "@/api/axios/axios";
import { toast } from "sonner";

import { Cookies } from "react-cookie";
import { endpoints } from "@/api/endpoints/endpoints";
import AxiosInstance from "@/api/axios/axios";

const initialState = {
  userId: null,
  email: null,
  token: null,
  isloggedIn: false,
  loading: false
};

let cookie = new Cookies()
// /signUp/
export const authRegistration = createAsyncThunk(
  "authRegistration",
  async (payload) => {
    const response = await axiosInstance.post(endpoints.auth.signUp, payload);

    return response.data;
  }
);

// /SignIn/
export const authLogin = createAsyncThunk(
  "authLogin",
  async (payload) => {
    const response = await axiosInstance.post(
      endpoints.auth.signIn,
      payload
    );
    return response.data;
  }
);

// /verifyOtp/
export const verifyOtp = createAsyncThunk(
  "verifyOtp",
  async (payload) => {
    const response = await axiosInstance.post(
      endpoints.auth.verifyOtp,
      payload
    );
    return response.data;
  }
);

// /reset email/
export const resetEmail = createAsyncThunk(
  "resetEmail",
  async (payload) => {
    const response = await axiosInstance.post(
      endpoints.auth.resetEmail, 
      payload
    );
    return response.data;
  }
);
//  /reset link/
export const resetLink = createAsyncThunk(
  "resetLink",
  async ({ userId, token, newPassword }) => {
    const response = await axiosInstance.post(
      `${endpoints.auth.resetLink}/${userId}/${token}`,
      newPassword
    );
    return response.data;
  }
);
// /update password/
export const updatePassword = createAsyncThunk(
  "updatePassword",
  async (payload) => {
    const response = await axiosInstance.put(
      endpoints.auth.updatePassword,
      payload 
    );
    return response.data;
  } 
);

export const resetPassword = createAsyncThunk(
  "auth/resetPassword",
  async (
    {
      userId,
      token,
      password,
      confirm_password,
    }: {
      userId: string;
      token: string;
      password: string;
      confirm_password: string;
    },
    thunkAPI
  ) => {
    try {
      const response = await axiosInstance.post(
        `${endpoints.auth.resetLink}/${userId}/${token}`,
        { password, confirm_password }
      );
      return response.data;
    } catch (error: any) {
      return thunkAPI.rejectWithValue(
        error.response?.data?.message || "Reset password failed"
      );
    }
  }
);

const authSlice = createSlice({
  name: "authSlice",
  initialState,
  reducers: {
    logout: (state, action) => {
      state.userId = null
      state.email = null
      state.token = null
      toast("Logout sucessfull")
      state.isloggedIn=false

    },

    checkToken: (state, action) => {
      let token = cookie.get("token")
      if (token !== null && token !== undefined) {
        state.isloggedIn = true
       
      }
    }
  },

  extraReducers: (builder) => {
    builder
      // /register/
      .addCase(authRegistration.pending, (state, { payload }) => { })

      .addCase(authRegistration.fulfilled, (state, { payload }) => {
        if (payload.status == true) {
          localStorage.setItem("Id", payload.user.id)
          localStorage.setItem("email", payload.user.email)
          // state.email=payload.user.email
          toast.success(payload.message)
        }
      })

      .addCase(authRegistration.rejected, (state, { payload }) => { })

      // /login/
      .addCase(authLogin.pending, () => { })
      .addCase(authLogin.fulfilled, (state, { payload }) => {
        if (payload.status == true) {
          state.isloggedIn = true
        }
      })
      .addCase(authLogin.rejected, () => { })

      // /verifyOtp/
      .addCase(verifyOtp.pending, () => { })
      .addCase(verifyOtp.fulfilled, () => {
        toast.success("OTP verified successfully")
       })
      .addCase(verifyOtp.rejected, () => { 
        toast.error("OTP verification failed")
      })

      // /reset email/
     
      .addCase(resetEmail.pending, (state) => { state.loading = true; })
      .addCase(resetEmail.fulfilled, (state, { payload }) => {
        state.loading = false;
        toast.success("Reset link sent to your email")
       })
      .addCase(resetEmail.rejected, (state) => { 
        state.loading = false;
        toast.error("Failed to send reset link")
      })

      // /reset link/
    
      .addCase(resetLink.pending, () => { })
      .addCase(resetLink.fulfilled, () => {
        toast.success("Password reset successful")
       })
      .addCase(resetLink.rejected, () => { 
        toast.error("Password reset failed")
      })
      // /update password/
     
      .addCase(updatePassword.pending, () => { })
      .addCase(updatePassword.fulfilled, () => {
        toast.success("Password updated successfully")
       })
      .addCase(updatePassword.rejected, () => { 
        toast.error("Failed to update password")
      })

      .addCase(resetPassword.fulfilled, (state, action) => {
        if (action.payload.status) {
          toast.success(action.payload.message);
        }
      })
      .addCase(resetPassword.rejected, (state, action: any) => {
        toast.error(action.payload);
      });

  },
});

export default authSlice.reducer;
export const { logout, checkToken } = authSlice.actions









// "use client"
// import { extractEtag } from "next/dist/server/image-optimizer";
// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";

// import axiosInstance from "@/api/axios/axios";

// import { toast } from "sonner";
// import { endpoints } from "@/api/endpoints/endpoints";

// import { useCookies } from "react-cookie";

// const initialState = {
//   // email:""
//   token:null,
//   email:null,
//   userId:null
// };

// /*signUp*/
// export const authRegistration = createAsyncThunk(
//   "authRegistration",
//   async (payload) => {
//     const response = await axiosInstance.post(endpoints.auth.signUp, payload);

//     return response.data;
//   }
// );

// /*SignIn*/
// export const authLogin = createAsyncThunk(
//   "authLogin",
//   async (payload) => {
//     const response = await axiosInstance.post(
//       endpoints.auth.signIn,
//       payload
//     );
//     return response.data;
//   }
// );

// /*verifyOtp*/
// export const verifyOtp = createAsyncThunk(
//   "auth/verifyOtp",
//   async (payload) => {
//     const response = await axiosInstance.post(
//       endpoints.auth.otp,
//       payload
//     );
//     return response.data;
//   }
// );


// /*updatePassword*/
// export const updatePassword = createAsyncThunk(
//   "updatePassword",
//   async (payload) => {
//     const response = await axiosInstance.post(
//       endpoints.auth.updatePassword,
//       payload
     
//     );
//     // console.log(response)
//     return response.data;
//   }
// );


// const authSlice = createSlice({
//   name: "authSlice",
//   initialState,
//   reducers: {
//     logout:(state,action)=>{
//      state.userId = null;
//      state.email = null;
//      state.token = null
//     }
//   },

//   extraReducers: (builder) => {
//     builder
//       /*register*/
//       .addCase(authRegistration.pending, (state, { payload }) => { })

//       .addCase(authRegistration.fulfilled, (state, { payload }) => {
//         if (payload.status === true) {
//           localStorage.setItem("Id", payload.user.id)
//           // state.email=payload.user.email
//           toast.success(payload.message)
//         }
//       })

//       .addCase(authRegistration.rejected, (state, { payload }) => { })

//       /*login*/
//       .addCase(authLogin.pending, () => { })
//       .addCase(authLogin.fulfilled, () => { })
//       .addCase(authLogin.rejected, () => { })

//       /*verifyOtp*/
//       .addCase(verifyOtp.pending, () => { })
//       .addCase(verifyOtp.fulfilled, () => { })
//       .addCase(verifyOtp.rejected, () => { }) 
      
      
//       /*updatePassword*/
//       .addCase(updatePassword.pending, (state,{payload}) => { })
//       .addCase(updatePassword.fulfilled, (state,{payload}) => { 
//         if(payload.status === true){
//           toast.success(payload.success)
//         }
//       })
//       .addCase(updatePassword.rejected, (state,{payload}) => { });

     

//   },
// });

// export default authSlice.reducer;
// export const {logout} = authSlice.actions


// import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
// import { toast } from "sonner";
// import { endpoints } from "@/api/endpoints/endpoints";
// import AxiosInstance from "@/api/axios/axios";

// interface AuthState {
//   token: string | null;
//   email: string | null;
//   userId: string | null;
//   loading: boolean;
//   error: string | null;
// }

// const initialState: AuthState = {
//   token: null,
//   email: null,
//   userId: null,
//   loading: false,
//   error: null,
// };

// /* ========================= REGISTER ========================= */

// export const authRegistration = createAsyncThunk(
//   "auth/register",
//   async (payload: any, thunkAPI) => {
//     try {
//       const response = await AxiosInstance.post(
//         endpoints.auth.signUp,
//         payload
//       );
//       return response.data;
//     } catch (error: any) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data?.message || "Registration failed"
//       );
//     }
//   }
// );

// /* ========================= LOGIN ========================= */

// export const authLogin = createAsyncThunk(
//   "auth/login",
//   async (payload: any, thunkAPI) => {
//     try {
//       const response = await AxiosInstance.post(
//         endpoints.auth.signIn,
//         payload
//       );
//       return response.data;
//     } catch (error: any) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data?.message || "Login failed"
//       );
//     }
//   }
// );

// /* ========================= VERIFY OTP ========================= */

// export const verifyOtp = createAsyncThunk(
//   "auth/verifyOtp",
//   async (payload: any, thunkAPI) => {
//     try {
//       const response = await AxiosInstance.post(
//         endpoints.auth.otp,
//         payload
//       );
//       return response.data;
//     } catch (error: any) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data?.message || "OTP failed"
//       );
//     }
//   }
// );

// /* ========================= UPDATE PASSWORD ========================= */

// export const updatePassword = createAsyncThunk(
//   "auth/updatePassword",
//   async (payload: any, thunkAPI) => {
//     try {
//       const response = await AxiosInstance.post(
//         endpoints.auth.updatePassword,
//         payload
//       );
//       return response.data;
//     } catch (error: any) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data?.message || "Password update failed"
//       );
//     }
//   }
// );

// /* ========================= RESET EMAIL (SEND LINK) ========================= */

// export const resetEmail = createAsyncThunk(
//   "auth/resetEmail",
//   async ({ email }: { email: string }, thunkAPI) => {
//     try {
//       const response = await AxiosInstance.post(
//         endpoints.auth.resetEmail,
//         { email }
//       );
//       return response.data;
//     } catch (error: any) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data?.message || "Reset email failed"
//       );
//     }
//   }
// );

// /* ========================= RESET PASSWORD (FROM LINK) ========================= */

// export const resetPassword = createAsyncThunk(
//   "auth/resetPassword",
//   async (
//     {
//       userId,
//       token,
//       password,
//       confirm_password,
//     }: {
//       userId: string;
//       token: string;
//       password: string;
//       confirm_password: string;
//     },
//     thunkAPI
//   ) => {
//     try {
//       const response = await AxiosInstance.post(
//         `${endpoints.auth.resetLink}/${userId}/${token}`,
//         { password, confirm_password }
//       );
//       return response.data;
//     } catch (error: any) {
//       return thunkAPI.rejectWithValue(
//         error.response?.data?.message || "Reset password failed"
//       );
//     }
//   }
// );

// /* ========================= SLICE ========================= */

// const authSlice = createSlice({
//   name: "auth",
//   initialState,
//   reducers: {
//     logout: (state) => {
//       state.userId = null;
//       state.email = null;
//       state.token = null;
//       localStorage.removeItem("Id");
//       toast.success("Logged out successfully");
//     },
//   },
//   extraReducers: (builder) => {
//     builder

//       /* REGISTER */
//       .addCase(authRegistration.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(authRegistration.fulfilled, (state, action) => {
//         state.loading = false;
//         if (action.payload.status) {
//           localStorage.setItem("Id", action.payload.user.id);
//           toast.success(action.payload.message);
//         }
//       })
//       .addCase(authRegistration.rejected, (state, action: any) => {
//         state.loading = false;
//         state.error = action.payload;
//         toast.error(action.payload);
//       })

//       /* LOGIN */
//       .addCase(authLogin.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(authLogin.fulfilled, (state, action) => {
//         state.loading = false;
//         if (action.payload.status) {
//           state.token = action.payload.token;
//           state.userId = action.payload.user.id;
//           state.email = action.payload.user.email;
//           toast.success("Login successful");
//         }
//       })
//       .addCase(authLogin.rejected, (state, action: any) => {
//         state.loading = false;
//         state.error = action.payload;
//         toast.error(action.payload);
//       })

//       /* VERIFY OTP */
//       .addCase(verifyOtp.fulfilled, (state, action) => {
//         if (action.payload.status) {
//           toast.success(action.payload.message);
//         }
//       })

//       /* UPDATE PASSWORD */
//       .addCase(updatePassword.fulfilled, (state, action) => {
//         if (action.payload.status) {
//           toast.success(action.payload.message);
//         }
//       })

//       /* RESET EMAIL */
//       .addCase(resetEmail.pending, (state) => {
//         state.loading = true;
//         state.error = null;
//       })
//       .addCase(resetEmail.fulfilled, (state, action) => {
//         state.loading = false;
//         if (action.payload.status) {
//           toast.success(action.payload.message);
//         }
//       })
//       .addCase(resetEmail.rejected, (state, action: any) => {
//         state.loading = false;
//         state.error = action.payload;
//         toast.error(action.payload);
//       })

//       /* RESET PASSWORD */
//       .addCase(resetPassword.fulfilled, (state, action) => {
//         if (action.payload.status) {
//           toast.success(action.payload.message);
//         }
//       })
//       .addCase(resetPassword.rejected, (state, action: any) => {
//         toast.error(action.payload);
//       });
//   },
// });

// export const { logout } = authSlice.actions;
// export default authSlice.reducer;