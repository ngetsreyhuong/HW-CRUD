import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { useLoginMutation } from "../../features/auth/authSlide";
import { ToastContainer, toast } from "react-toastify";
import { useNavigate } from "react-router";
import { FaRegEyeSlash } from "react-icons/fa";
import { PiEye } from "react-icons/pi";
import { useState } from "react";

//import social media image
import FacebookLogo from '../../assets/social-media/facebook.png';
import GithubLogo from '../../assets/social-media/github.webp';
import GoogleLogo from '../../assets/social-media/google.jpeg';

// Assuming you have these custom hooks defined elsewhere
// For example, in separate files like 'useLoginWithGoogle.js', etc.
// The code below assumes these hooks return a function to trigger the login process.
const useLoginWithGoogle = () => {
    // This is a placeholder. You'd replace this with your actual logic
    // for initiating a Google login flow.
    const login = () => {
        console.log("Initiating Google login...");
        // Your Google login implementation here
    };
    return { login };
};

const useLoginWithFacebook = () => {
    // This is a placeholder. You'd replace this with your actual logic
    // for initiating a Facebook login flow.
    const login = () => {
        console.log("Initiating Facebook login...");
        // Your Facebook login implementation here
    };
    return { login };
};

const useLoginWithGitHub = () => {
    // This is a placeholder. You'd replace this with your actual logic
    // for initiating a GitHub login flow.
    const login = () => {
        console.log("Initiating GitHub login...");
        // Your GitHub login implementation here
    };
    return { login };
};

export default function Login() {
  const [login, { isLoading }] = useLoginMutation();
  const [isShowPassword, setIsShowPassword] = useState(false);
  const navigate = useNavigate();

  // Call the custom hooks to get the login functions
  const {loginWithGoogle, googleLogout} = useLoginWithGoogle();
  const { login: loginWithFacebook , facebookLogout} = useLoginWithFacebook();
  const { login: loginWithGitHub , gitHubLogout} = useLoginWithGitHub();

  const schema = z.object({
    email: z.string().nonempty("Email is required").email("Invalid email address"),
    password: z.string().nonempty("Password is required")
  });

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm({
    defaultValues: {
      email: "",
      password: ""
    },
    resolver: zodResolver(schema)
  });

  const onSubmit = async (data) => {
    try {
      const result = await login(data).unwrap();
      if (result) {
        navigate("/");
      }
    } catch (error) {
      toast.error(error?.data?.message || "An error occurred during login.");
      console.log("ERROR: ", error?.data?.message);
    } finally {
      reset();
    }
  };

  return (
    <section className="bg-teal-600 w-full h-screen flex items-center justify-center">
      <div className="w-full max-w-md bg-gray-50 p-8 rounded-2xl shadow-lg">
        <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
          <h1 className="text-3xl text-center py-2 font-bold text-teal-600">
            Login
          </h1>
          <div className="flex flex-col">
            <input
              {...register("email")}
              className="px-2.5 py-2.5 border border-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
              placeholder="Email"
              type="text"
            />
            {errors.email && (
              <span className="text-red-600 text-sm mt-1">
                {errors.email.message}
              </span>
            )}
          </div>
          <div className="flex flex-col relative">
            <div
              onClick={() => setIsShowPassword(!isShowPassword)}
              className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
            >
              {isShowPassword ? <PiEye size={20} /> : <FaRegEyeSlash size={20} />}
            </div>
            <input
              {...register("password")}
              className="px-2.5 py-2.5 border border-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
              type={isShowPassword ? "text" : "password"}
              placeholder="Password"
            />
            {errors.password && (
              <span className="text-red-600 text-sm mt-1">
                {errors.password.message}
              </span>
            )}
          </div>
          <button
            type="submit"
            className="bg-teal-600 hover:bg-teal-700 px-5 py-2 rounded-xl text-white font-semibold transition duration-300"
            disabled={isLoading}
          >
            {isLoading ? "Loading..." : "Login"}
          </button>
        </form>

        <p className="text-center text-gray-600 my-4">Or Login With</p>
        
        {/* Social login media container */}
        <div className="flex justify-center gap-4">
          {/* Google login button */}
          <button onClick={loginWithGoogle} className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition duration-300">
            <img src={GoogleLogo} alt="Google provider" width={30} height={30} />
          </button>
          
          {/* Facebook login button */}
          <button onClick={loginWithFacebook} className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition duration-300">
            <img src={FacebookLogo} alt="Facebook provider" width={30} height={30} />
          </button>
          
          {/* GitHub login button */}
          <button onClick={loginWithGitHub} className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition duration-300">
            <img src={GithubLogo} alt="GitHub provider" width={30} height={30} />
          </button>
        </div>

        {/* Social logout media container */}
        <div className="flex justify-center gap-4">
          {/* Google logout button */}
          <button onClick={googleLogout} className="border rounded-xl">
            <p>Logout With Google</p>
          </button>
          
          {/* Facebook logout button */}
          <button onClick={facebookLogout} className="border rounded-xl">
            <p>Logout With Facebook</p>
          </button>
          
          {/* GitHub logout button */}
          <button onClick={gitHubLogout} className="border rounded-xl">
            <p>Logout With GitHub</p>
          </button>
        </div>
      </div>
      <ToastContainer />
    </section>
  );
}


// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { useLoginMutation } from "../../features/auth/authSlide";
// import { ToastContainer, toast } from "react-toastify";
// import { useNavigate } from "react-router";
// import { FaRegEyeSlash } from "react-icons/fa";
// import { PiEye } from "react-icons/pi";
// import { useState } from "react";

// //import social media image
// import FacebookLogo from '../../assets/social-media/facebook.png';
// import GithubLogo from '../../assets/social-media/github.webp';
// import GoogleLogo from '../../assets/social-media/google.jpeg';

// // Assuming you have these custom hooks defined elsewhere
// // For example, in separate files like 'useLoginWithGoogle.js', etc.
// // The code below assumes these hooks return a function to trigger the login process.
// const useLoginWithGoogle = () => {
//     // This is a placeholder. You'd replace this with your actual logic
//     // for initiating a Google login flow.
//     const login = () => {
//         console.log("Initiating Google login...");
//         // Your Google login implementation here
//     };
//     return { login };
// };

// const useLoginWithFacebook = () => {
//     // This is a placeholder. You'd replace this with your actual logic
//     // for initiating a Facebook login flow.
//     const login = () => {
//         console.log("Initiating Facebook login...");
//         // Your Facebook login implementation here
//     };
//     return { login };
// };

// const useLoginWithGitHub = () => {
//     // This is a placeholder. You'd replace this with your actual logic
//     // for initiating a GitHub login flow.
//     const login = () => {
//         console.log("Initiating GitHub login...");
//         // Your GitHub login implementation here
//     };
//     return { login };
// };

// export default function Login() {
//   const [login, { isLoading }] = useLoginMutation();
//   const [isShowPassword, setIsShowPassword] = useState(false);
//   const navigate = useNavigate();

//   // Call the custom hooks to get the login functions
//   const { login: loginWithGoogle, googleLogout} = useLoginWithGoogle();
//   const { login: loginWithFacebook , facebookLogout} = useLoginWithFacebook();
//   const { login: loginWithGitHub , gitHubLogout} = useLoginWithGitHub();

//   const schema = z.object({
//     email: z.string().nonempty("Email is required").email("Invalid email address"),
//     password: z.string().nonempty("Password is required")
//   });

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors }
//   } = useForm({
//     defaultValues: {
//       email: "",
//       password: ""
//     },
//     resolver: zodResolver(schema)
//   });

//   const onSubmit = async (data) => {
//     try {
//       const result = await login(data).unwrap();
//       if (result) {
//         navigate("/");
//       }
//     } catch (error) {
//       toast.error(error?.data?.message || "An error occurred during login.");
//       console.log("ERROR: ", error?.data?.message);
//     } finally {
//       reset();
//     }
//   };

//   return (
//     <section className="bg-teal-600 w-full h-screen flex items-center justify-center">
//       <div className="w-full max-w-md bg-gray-50 p-8 rounded-2xl shadow-lg">
//         <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
//           <h1 className="text-3xl text-center py-2 font-bold text-teal-600">
//             Login
//           </h1>
//           <div className="flex flex-col">
//             <input
//               {...register("email")}
//               className="px-2.5 py-2.5 border border-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
//               placeholder="Email"
//               type="text"
//             />
//             {errors.email && (
//               <span className="text-red-600 text-sm mt-1">
//                 {errors.email.message}
//               </span>
//             )}
//           </div>
//           <div className="flex flex-col relative">
//             <div
//               onClick={() => setIsShowPassword(!isShowPassword)}
//               className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
//             >
//               {isShowPassword ? <PiEye size={20} /> : <FaRegEyeSlash size={20} />}
//             </div>
//             <input
//               {...register("password")}
//               className="px-2.5 py-2.5 border border-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
//               type={isShowPassword ? "text" : "password"}
//               placeholder="Password"
//             />
//             {errors.password && (
//               <span className="text-red-600 text-sm mt-1">
//                 {errors.password.message}
//               </span>
//             )}
//           </div>
//           <button
//             type="submit"
//             className="bg-teal-600 hover:bg-teal-700 px-5 py-2 rounded-xl text-white font-semibold transition duration-300"
//             disabled={isLoading}
//           >
//             {isLoading ? "Loading..." : "Login"}
//           </button>
//         </form>

//         <p className="text-center text-gray-600 my-4">Or Login With</p>
        
//         {/* Social login media container */}
//         <div className="flex justify-center gap-4">
//           {/* Google login button */}
//           <button onClick={loginWithGoogle} className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition duration-300">
//             <img src={GoogleLogo} alt="Google provider" width={30} height={30} />
//           </button>
          
//           {/* Facebook login button */}
//           <button onClick={loginWithFacebook} className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition duration-300">
//             <img src={FacebookLogo} alt="Facebook provider" width={30} height={30} />
//           </button>
          
//           {/* GitHub login button */}
//           <button onClick={loginWithGitHub} className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition duration-300">
//             <img src={GithubLogo} alt="GitHub provider" width={30} height={30} />
//           </button>
//         </div>

//         {/* Social logout media container */}
//         <div className="flex justify-center gap-4">
//           {/* Google logout button */}
//           <button onClick={googleLogout} className="border rounded-xl">
//             <p>Logout With Google</p>
//           </button>
          
//           {/* Facebook logout button */}
//           <button onClick={facebookLogout} className="border rounded-xl">
//             <p>Logout With Facebook</p>
//           </button>
          
//           {/* GitHub logout button */}
//           <button onClick={gitHubLogout} className="border rounded-xl">
//             <p>Logout With GitHub</p>
//           </button>
//         </div>
//       </div>
//       <ToastContainer />
//     </section>
//   );
// }



/////////////////////////////////////////////////////

// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { useLoginMutation } from "../../features/auth/authSlide";
// import { ToastContainer, toast } from "react-toastify";
// import { useNavigate } from "react-router";
// import { FaRegEyeSlash } from "react-icons/fa";
// import { PiEye } from "react-icons/pi";
// import { useState } from "react";

// //import social media image
// import FacebookLogo from '../../assets/social-media/facebook.png';
// import GithubLogo from '../../assets/social-media/github.webp';
// import GoogleLogo from '../../assets/social-media/google.jpeg';

// // Assuming you have these custom hooks defined elsewhere
// // For example, in separate files like 'useLoginWithGoogle.js', etc.
// // The code below assumes these hooks return a function to trigger the login process.
// const useLoginWithGoogle = () => {
//     // This is a placeholder. You'd replace this with your actual logic
//     // for initiating a Google login flow.
//     const login = () => {
//         console.log("Initiating Google login...");
//         // Your Google login implementation here
//     };
//     return { login };
// };

// const useLoginWithFacebook = () => {
//     // This is a placeholder. You'd replace this with your actual logic
//     // for initiating a Facebook login flow.
//     const login = () => {
//         console.log("Initiating Facebook login...");
//         // Your Facebook login implementation here
//     };
//     return { login };
// };

// const useLoginWithGitHub = () => {
//     // This is a placeholder. You'd replace this with your actual logic
//     // for initiating a GitHub login flow.
//     const login = () => {
//         console.log("Initiating GitHub login...");
//         // Your GitHub login implementation here
//     };
//     return { login };
// };

// export default function Login() {
//   const [login, { isLoading }] = useLoginMutation();
//   const [isShowPassword, setIsShowPassword] = useState(false);
//   const navigate = useNavigate();

//   // Call the custom hooks to get the login functions
//   const { login: loginWithGoogle } = useLoginWithGoogle();
//   const { login: loginWithFacebook } = useLoginWithFacebook();
//   const { login: loginWithGitHub } = useLoginWithGitHub();

//   const schema = z.object({
//     email: z.string().nonempty("Email is required").email("Invalid email address"),
//     password: z.string().nonempty("Password is required")
//   });

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors }
//   } = useForm({
//     defaultValues: {
//       email: "",
//       password: ""
//     },
//     resolver: zodResolver(schema)
//   });

//   const onSubmit = async (data) => {
//     try {
//       const result = await login(data).unwrap();
//       if (result) {
//         navigate("/");
//       }
//     } catch (error) {
//       toast.error(error?.data?.message || "An error occurred during login.");
//       console.log("ERROR: ", error?.data?.message);
//     } finally {
//       reset();
//     }
//   };

//   return (
//     <section className="bg-teal-600 w-full h-screen flex items-center justify-center">
//       <div className="w-full max-w-md bg-gray-50 p-8 rounded-2xl shadow-lg">
//         <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col gap-5">
//           <h1 className="text-3xl text-center py-2 font-bold text-teal-600">
//             Login
//           </h1>
//           <div className="flex flex-col">
//             <input
//               {...register("email")}
//               className="px-2.5 py-2.5 border border-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
//               placeholder="Email"
//               type="text"
//             />
//             {errors.email && (
//               <span className="text-red-600 text-sm mt-1">
//                 {errors.email.message}
//               </span>
//             )}
//           </div>
//           <div className="flex flex-col relative">
//             <div
//               onClick={() => setIsShowPassword(!isShowPassword)}
//               className="absolute right-4 top-1/2 -translate-y-1/2 cursor-pointer text-gray-500"
//             >
//               {isShowPassword ? <PiEye size={20} /> : <FaRegEyeSlash size={20} />}
//             </div>
//             <input
//               {...register("password")}
//               className="px-2.5 py-2.5 border border-slate-400 rounded-xl focus:outline-none focus:ring-2 focus:ring-teal-500"
//               type={isShowPassword ? "text" : "password"}
//               placeholder="Password"
//             />
//             {errors.password && (
//               <span className="text-red-600 text-sm mt-1">
//                 {errors.password.message}
//               </span>
//             )}
//           </div>
//           <button
//             type="submit"
//             className="bg-teal-600 hover:bg-teal-700 px-5 py-2 rounded-xl text-white font-semibold transition duration-300"
//             disabled={isLoading}
//           >
//             {isLoading ? "Loading..." : "Login"}
//           </button>
//         </form>

//         <p className="text-center text-gray-600 my-4">Or Login With</p>
        
//         {/* Social login media container */}
//         <div className="flex justify-center gap-4">
//           {/* Google login button */}
//           <button onClick={loginWithGoogle} className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition duration-300">
//             <img src={GoogleLogo} alt="Google provider" width={30} height={30} />
//           </button>
          
//           {/* Facebook login button */}
//           <button onClick={loginWithFacebook} className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition duration-300">
//             <img src={FacebookLogo} alt="Facebook provider" width={30} height={30} />
//           </button>
          
//           {/* GitHub login button */}
//           <button onClick={loginWithGitHub} className="p-2 border border-gray-300 rounded-full hover:bg-gray-100 transition duration-300">
//             <img src={GithubLogo} alt="GitHub provider" width={30} height={30} />
//           </button>
//         </div>
//       </div>
//       <ToastContainer />
//     </section>
//   );
// }


///////////////////////

// import { zodResolver } from "@hookform/resolvers/zod";
// import { useForm } from "react-hook-form";
// import { z } from "zod";
// import { useLoginMutation } from "../../features/auth/authSlide";
// import { ToastContainer, toast } from "react-toastify";
// import { useNavigate } from "react-router";
// import { FaRegEyeSlash } from "react-icons/fa";
// import { PiEye } from "react-icons/pi";
// import { useState } from "react";

// //import social media image
// import FacebookLogo from '../../assets/social-media/facebook.png'
// import GithubLogo from '../../assets/social-media/github.webp'
// import GoogleLogo from '../../assets/social-media/google.jpeg'

// export default function Login() {
//   const [login, { isLoading, isSuccess }] = useLoginMutation();
//   const [isShowPassword, setIsShowPassword] = useState(false);
//   const navigate = useNavigate();

//   //calling those 3 social login into loginComponent
//   const {useLoginWithGoogle} = useLoginWithGoogle();
//   const {useLoginWithFacebook} = useLoginWithFacebook();
//   const {useLoginWithGitHub} = useLoginWithGitHub();

//   console.log(isLoading);

//   const shcema = z.object({
//     email: z.string().nonempty("email is required").email(),
//     password: z.string().nonempty("password is required")
//   });

//   const {
//     register,
//     handleSubmit,
//     reset,
//     formState: { errors }
//   } = useForm({
//     defaultValues: {
//       email: "",
//       password: ""
//     },
//     resolver: zodResolver(shcema)
//   });

//   const onSubmit = async (data) => {
//     try {
//       let result = await login(data).unwrap();

//       if (result != undefined) {
//         navigate("/");
//       }
//     } catch (errors) {
//       toast.error(errors?.data?.message);
//       console.log("ERROR: ", errors?.data?.message);
//     } finally {
//       reset();
//     }
//   };

//   return (
//     <section className="bg-teal-600 w-[100%] h-screen">
//       <div className="h-screen flex justify-center items-center mx-auto">
//         <form
//           onSubmit={handleSubmit(onSubmit)}
//           className="min-w-sm md:min-w-xl bg-gray-50 p-5 rounded-2xl "
//         >
//           <div className="flex flex-col gap-5">
//             <h1 className="text-3xl text-center py-2 font-bold text-teal-600">
//               Login
//             </h1>
//             <div className="flex flex-col">
//               <input
//                 {...register("email")}
//                 className="px-2.5 py-2.5 border border-slate-400 rounded-xl"
//                 placeholder="email"
//                 type="text"
//               />
//               {errors.email && (
//                 <span className="text-red-600 mt-2">
//                   This field is required
//                 </span>
//               )}
//             </div>
//             <div className="flex flex-col relative">
//               <div
//                 onClick={() => setIsShowPassword(!isShowPassword)}
//                 className="absolute top-4 right-4"
//               >
//                 {isShowPassword ? <PiEye /> : <FaRegEyeSlash />}
//                 {/* <piEye /> */}
//               </div>
//               <input
//                 {...register("password")}
//                 className="px-2.5 py-2.5 border border-slate-400 rounded-xl"
//                 type={isShowPassword ? "text" : "password"}
//                 placeholder="Password"
//               />
//               {errors.password && (
//                 <span className="text-red-600 mt-2">
//                   This field is required
//                 </span>
//               )}
//             </div>
//             <button
//               type="submit"
//               className="bg-teal-600 hover:bg-teal-700 px-5 py-2 rounded-xl text-white"
//             >
//               {isLoading ? "Loading..." : "Login"}
//             </button>
//           </div>

//           //add
//           <p className="text-center">Or Login With</p>
//           {/* contain social login media */}
//           <div>
//             {/* for google */}
//             <button onClick={loginWithGoogle}>
//               <img src={GoogleLogo} alt="google provider"width={30} height={30}/>
//             </button>
//                         {/* for facebook */}
//             <button onClick={loginWithFacebook}>
//               <img src={FacebookLOgo} alt="facebook provider" width={30} height={30}/>
//             </button>
//                         {/* for github */}
//             <button onClick={loginWithGitHub}>
//               <img src={GithubLogo} alt="github provider" width={30} height={30}/>
//             </button>
//           </div>



//         </form>
//       </div>
//       <ToastContainer />
//     </section>
//   );
// }


