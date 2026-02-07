export const endpoints = {
  auth: {
    signIn: "/auth/login",
    signUp: "/auth/register",
    otp: `auth/verify-otp`,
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

  //product endpoints
  endpoints.product.createProduct,
  endpoints.product.list,
  endpoints.product.update,
  endpoints.product.delete,
];
