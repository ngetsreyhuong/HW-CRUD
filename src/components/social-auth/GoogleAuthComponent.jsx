import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
import { useEffect, useState } from "react"
import { auth } from '../../firebase/firebase-config'
import { useLoginMutation, useRegisterMutation } from "../../features/auth/authSlide";

export const useLoginWithGoogle = () => {
    // setup login, popup, logout
    const [error, setError] = useState();
    // pending
    const [pending, setIsPending] = useState(false);
    // data (user credential)
    const [user, setUser] = useState(null);
    // create provider
    const provider = new GoogleAuthProvider();

    // calling signup slice 
    const [signUpRequest, { error: signUpError }] = useRegisterMutation();

    //calling login slice
    const [loginRequest, { data }] = useLoginMutation();

    // useEffect tracking on user credential 
    useEffect(() => {
        const unsubriber = onAuthStateChanged(auth, (user) => {
            if (user) {
                setUser(user);
            } else {
                throw new Error("unsubscribe user")
            }
        })
        return () => unsubriber();

    }, [])

    // setup login with github 
    const loginWithGoogle = async () => {
        setIsPending(true);
        try {
            const res = await signInWithPopup(auth, provider);
            if (!res) {
                throw new Error("login unsuccessfully");
            }
            const user = res.user;
            console.log("Google Info: ", user)


            //implement signup with api 
            try {
                await signUpRequest({
                    username: user?.displayName.substring(0, 4),
                    phoneNumber: user?.phoneNumber,
                    address: {
                        addressLine1: "",
                        addressLine2: "",
                        road: "",
                        linkAddress: ""
                    },
                    email: user?.email,
                    password: `${user?.displayName.substring(0, 4)}${import.meta.env.VITE_SECRET_KEY}`,
                    confirmPassword: `${user?.displayName.substring(0, 4)}${import.meta.env.VITE_SECRET_KEY}`,
                    profile: user?.photoURL
                }).unwrap();
                if (!data) {
                    console.log("SignUp Failed")
                }
                const res = data.json();
                console.log("Response: ", res);
                console.log("=====> ", signUpError.code.status)


            } catch (error) {
                console.log("======> error signup : ", error)
                const checkAuth = error.status;

                if (checkAuth == 400 || checkAuth == 200) {
                    loginRequest({
                        email: user?.email,
                        password: `${user?.displayName.substring(0, 4)}${import.meta.env.VITE_SECRET_KEY}`
                    }).unwrap();

                    if (!data) {
                        console.log("Login isn't success")
                    }
                    // const response =await  data.json();
                    console.log("======>user data after login", data.accessToken)
                }


            }

            setIsPending(false);

        } catch (error) {
            setError(error)
            console.log(error.message)
            setIsPending(false)
        }
    }

    //logout features 
    const googleLogout = async () => {

        setIsPending(false);
        setError(null);
        try {
            await signOut(auth);
            setIsPending(true);
            console.log("Logout successfully!")
        } catch (error) {
            setError(error);
            console.log(error.message);
            setIsPending(false);
        }

    }

    return { googleLogout, loginWithGoogle, pending, error, user };
}













// // import { GoogleAuthProvider, onAuthStateChanged, signInWithPopup, signOut } from "firebase/auth";
// // import { useState, useEffect } from "react";
// // import { auth } from "../../firebase/firebase-config";

// // export const useLoginWithGoogle = () => {
// //     // state ការកើតមានកំហុស
// //     const [error, setError] = useState(null);
// //     // state សម្រាប់ loading
// //     const [pending, setIsPending] = useState(false);
// //     // state រក្សាទុកព័ត៌មាន user
// //     const [user, setUser] = useState(null);

// //     // create Google provider
// //     const provider = new GoogleAuthProvider();

// //     // តាមដានស្ថានភាព login/logout របស់ user
// //     useEffect(() => {
// //         const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
// //             if (currentUser) {
// //                 setUser(currentUser);
// //             } else {
// //                 setUser(null);
// //             }
// //         });
// //         return () => unsubscribe();
// //     }, []);

// //     // login with Google
// //     const loginWithGoogle = async () => {
// //         setIsPending(true);
// //         setError(null);
// //         try {
// //             const res = await signInWithPopup(auth, provider);
// //             if (!res) {
// //                 throw new Error("Login មិនជោគជ័យ");
// //             }
// //             console.log("Google Info:", res.user);
// //             setUser(res.user);
// //             setIsPending(false);
// //         } catch (err) {
// //             setError(err.message);
// //             console.log(err.message);
// //             setIsPending(false);
// //         }
// //     };

// //     // logout
// //     const googleLogout = async () => {
// //         setIsPending(true);
// //         setError(null);
// //         try {
// //             await signOut(auth);
// //             console.log("Logout ជោគជ័យ!");
// //             setUser(null);
// //             setIsPending(false);
// //         } catch (err) {
// //             setError(err.message);
// //             console.log(err.message);
// //             setIsPending(false);
// //         }
// //     };

// //     return { googleLogout, loginWithGoogle, pending, error, user };
// // };


// import { GoogleAuthProvider } from "firebase/auth"
// import { useState } from "react"
// import {auth} from '../../firebase/firebase-config'


// export const useLoginWithGoogle =()=>{
//     //set login , popup, logout
//     const [error, setError] = useState();
//     //pending
//     const [pending, setIsPending] = useState(false);
//     //data (use creditial)
//     const [user, setUser] = useState(null);
//     //create provider
//     const provider = new GoogleAuthProvider();

//     //useEffect tracking on user creditial
//     useInsertionEffect(()=>{
//         const unsubcriber = onAuthStateChanged(auth, (user)=>{
//             if(user){
//                 setUser(user)
//             }else{
//                 throw new Error("unsubcribe user")
//             }
//         })
//         return () => unsubcriber();
//     },[])
//     //set login with github
//     const loginWithGitHub = async()=>{
//         setIsPending(true);
//         try{
//             const res = await signInWithPopup(auth, provider);
//             if(!res){
//                 throw new Error("login unsuccessfully");
//             }
//             const user = res.userconsole.log("Github Info: , user")
//             setIsPending(false);

//         }catch(error){
//             setError(error)
//             consolee.log(error.message)
//             setIsPending(false)
//         }
//     }

//     //logout features
//     const googleLogout = async() => {
//         setIsPending(false);
//         setError(null);
//         try{
//             await signOut(auth);
//             setIsPending(true);
//             console.log("Logout successfully!")

//         }catch(error){
//             setError(error);
//             console.log(error.message);
//             setIsPending(false);
//         }
//     }
//     return{googleLogout, loginWithGoogle, pending, error, user};

// }


// // import { useState, useEffect } from "react";
// // import { GoogleAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
// // import { auth } from "../../firebase/firebase-config";

// // export const useLoginWithGoogle = () => {
// //   const [error, setError] = useState(null);
// //   const [pending, setPending] = useState(false);
// //   const [user, setUser] = useState(null);

// //   const provider = new GoogleAuthProvider();

// //   useEffect(() => {
// //     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
// //       setUser(currentUser || null);
// //     });
// //     return unsubscribe;
// //   }, []);

// //   const loginWithGoogle = async () => {
// //     setPending(true);
// //     try {
// //       const result = await signInWithPopup(auth, provider);
// //       setUser(result.user);
// //     } catch (err) {
// //       setError(err.message);
// //     } finally {
// //       setPending(false);
// //     }
// //   };

// //   const googleLogout = async () => {
// //     try {
// //       await signOut(auth);
// //       setUser(null);
// //     } catch (err) {
// //       setError(err.message);
// //     }
// //   };

// //   return { loginWithGoogle, googleLogout, user, error, pending };
// // };
