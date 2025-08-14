// import { apiSlice } from "../api/apiSlice";

// export const fileSlice = apiSlice.injectEndpoints({
//   endpoints: (build) => ({
//     uploadFile: build.mutation({
//       query: (formdata) => ({
//         url: `/files/upload`,
//         method: "POST",
//         body: formdata, // auto convert to JSON data
//       }),
//     }),
//   }),
// });



// export const { useUploadFileMutation } = fileSlice;

// api/apiSlice.js
// import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";

// export const apiSlice = createApi({
//   baseQuery: fetchBaseQuery({
//     baseUrl: "http://localhost:5000/api", // 👈 change this to your real backend
//   }),
//   endpoints: () => ({}),
// });



// src/features/file/fileSlice.js
import { apiSlice } from "../api/apiSlice";

export const fileApi = apiSlice.injectEndpoints({
  endpoints: (builder) => ({
    uploadFile: builder.mutation({
      query: (formData) => ({
        url: "/files/upload",
        method: "POST",
        body: formData,
      }),
    }),
  }),
  overrideExisting: false,
});

// Export the auto-generated hook
export const { useUploadFileMutation } = fileApi;

