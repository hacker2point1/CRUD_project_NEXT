export const endpoints = {
  auth: {
    signIn: "/auth/login",
    signUp: "/auth/register",
    otp: `auth/verify-otp`,
    updatePassword:`auth/update-password`,
    resetEmail : `/auth/reset-password-link`,
    resetLink : `/auth/reset-password`,
    profileDetails:"/auth/profile"
  },
  product: {
    createProduct: `api/post/create`,
    list: `/api/post/list`,
    update: `/api/post/update`,
    delete: `/api/delete`,
  },
};

export const endpoint = [
  //auth endpoints
  endpoints.auth.signIn,
  endpoints.auth.signUp,
  endpoints.auth.otp,
  endpoints.auth.updatePassword,
  endpoints.auth.resetEmail,
  endpoints.auth.resetLink,
  endpoints.auth.profileDetails,

  //product endpoints
  endpoints.product.createProduct,
  endpoints.product.list,
  endpoints.product.update,
  endpoints.product.delete,
];
