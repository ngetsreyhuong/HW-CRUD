import { useForm } from "react-hook-form";
import { useState } from "react";
import { PiEye } from "react-icons/pi";
import { FaRegEyeSlash } from "react-icons/fa";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useUploadFileMutation } from "../../features/file/fileSlice";
import { useRegisterMutation } from "../../features/auth/authSlide";

// Zod schema with .transform for lowercase
const schema = z.object({
  name: z
    .string()
    .nonempty("Name is required")
    .transform((val) => val.toLowerCase()),
  email: z.string().nonempty("Email is required").email("Invalid email"),
  password: z
    .string()
    .nonempty("Password is required")
    .min(4, "Password must be at least 4 characters"),
});

export default function CreateProduct() {
  const [uploadFile] = useUploadFileMutation();
  const [registerUser,{data : dataRegister}] = useRegisterMutation();
  const [isShowPassword, setIsShowPassword] = useState(false);
  const [image, setImage] = useState(null);
  const [preview, setPreview] = useState(null);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: {
      name: "dara",
      email: "dara@gmail.com",
      password: "qwer",
    },
    resolver: zodResolver(schema),
  });

  const onSubmit = async (data) => {
    if (!image) {
      alert("Please upload a profile picture.");
      return;
    }

    const formdata = new FormData();
    formdata.append("file", image);

      const fileRes = await uploadFile(formdata).unwrap();

      const submitData = {
        ...data,
        avatar: fileRes.location, // backend must return location
      };

      await registerUser(submitData).unwrap();


  };

  const handleImagePreview = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setImage(file);
    setPreview(URL.createObjectURL(file));
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="p-6 max-w-md mx-auto space-y-5 bg-white rounded-xl shadow"
    >
      <h1 className="text-3xl text-center font-bold text-teal-600">Register</h1>

      {/* Image Upload */}
      <div className="flex items-center justify-center w-[200px] h-[200px] mx-auto">
        <label
          htmlFor="dropzone-file"
          className="relative z-10 w-full h-full flex flex-col items-center justify-center border-2 border-gray-300 border-dashed rounded-full cursor-pointer bg-gray-50 hover:bg-gray-100"
        >
          {preview ? (
            <img
              src={preview}
              alt="Preview"
              className="absolute w-[200px] h-[200px] object-cover rounded-full"
            />
          ) : (
            <div className="flex flex-col items-center justify-center pt-5 pb-6">
              <svg
                className="w-8 h-8 mb-4 text-gray-500"
                fill="none"
                viewBox="0 0 20 16"
              >
                <path
                  stroke="currentColor"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M13 13h3a3 3 0 0 0 0-6h-.025A5.56 5.56 0 0 0 16 6.5A5.5 5.5 0 0 0 5.207 5.021C5.137 5.017 5.071 5 5 5a4 4 0 0 0 0 8h2.167M10 15V6m0 0L8 8m2-2 2 2"
                />
              </svg>
              <p className="text-xs text-gray-500">Upload profile</p>
            </div>
          )}
          <input
            type="file"
            id="dropzone-file"
            onChange={handleImagePreview}
            accept="image/*"
            className="hidden"
          />
        </label>
      </div>

      {/* Name */}
      <div>
        <label
          htmlFor="name"
          className="block mb-2 text-sm font-medium text-gray-900"
        >
          Name
        </label>
        <input
          {...register("name")}
          type="text"
          id="name"
          placeholder="Enter your name"
          className="bg-gray-50 border border-gray-300 text-gray-900 text-sm rounded-lg w-full p-2.5"
        />
        {errors.name && (
          <span className="text-red-500">{errors.name.message}</span>
        )}
      </div>

      {/* Email */}
      <div>
        <input
          {...register("email")}
          className="px-2.5 py-2.5 border border-slate-400 rounded-xl w-full"
          placeholder="Email"
          type="email"
        />
        {errors.email && (
          <span className="text-red-600">{errors.email.message}</span>
        )}
      </div>

      {/* Password */}
      <div className="relative">
        <div
          onClick={() => setIsShowPassword(!isShowPassword)}
          className="absolute top-3 right-3 cursor-pointer"
        >
          {isShowPassword ? <PiEye /> : <FaRegEyeSlash />}
        </div>
        <input
          {...register("password")}
          className="px-2.5 py-2.5 border border-slate-400 rounded-xl w-full"
          type={isShowPassword ? "text" : "password"}
          placeholder="Password"
        />
        {errors.password && (
          <span className="text-red-600">{errors.password.message}</span>
        )}
      </div>

      {/* Submit */}
      <button
        type="submit"
        disabled={!image}
        className="text-white bg-blue-700 hover:bg-blue-800 disabled:opacity-50 focus:ring-4 focus:outline-none focus:ring-blue-300 font-medium rounded-lg text-sm w-full px-5 py-2.5 text-center"
      >
        Submit
      </button>
    </form>
  );
}
