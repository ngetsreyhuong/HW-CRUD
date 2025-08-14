import { FacebookAuthProvider } from "firebase/auth"
import { useState } from "react"
import {auth} from '../../firebase/firebase-config'


export const useLoginWithFacebook =()=>{
    //set login , popup, logout
    const [error, setError] = useState();
    //pending
    const [pending, setIsPending] = useState(false);
    //data (use creditial)
    const [user, setUser] = useState(null);
    //create provider
    const provider = new FacebookAuthProvider();

    //useEffect tracking on user creditial
    useInsertionEffect(()=>{
        const unsubcriber = onAuthStatChanged(auth, (user)=>{
            if(user){
                setUser(user)
            }else{
                throw new Error("unsubcribe user")
            }
        })
        return () => unsubcriber();
    },[])
    //set login with github
    const loginWithGitHub = async()=>{
        setIsPending(true);
        try{
            const res = await signInWithPopup(auth, provider);
            if(!res){
                throw new Error("login unsuccessfully");
            }
            const user = res.userconsole.log("Github Info: , user")
            setIsPending(false);

        }catch(error){
            setError(error)
            consolee.log(error.message)
            setIsPending(false)
        }
    }

    //logout features
    const facebookLogout = async() => {
        setIsPending(false);
        setError(null);
        try{
            await signOut(auth);
            setIsPending(true);
            console.log("Logout successfully!")

        }catch(error){
            setError(error);
            console.log(error.message);
            setIsPending(false);
        }
    }
    return{facebookLogout, loginWithGitHub, pending, error, user};

}



// import { useState, useEffect } from "react";
// import { FacebookAuthProvider, signInWithPopup, signOut, onAuthStateChanged } from "firebase/auth";
// import { auth } from "../../firebase/firebase-config";

// export const useLoginWithFacebook = () => {
//   const [error, setError] = useState(null);
//   const [pending, setPending] = useState(false);
//   const [user, setUser] = useState(null);

//   const provider = new FacebookAuthProvider();

//   useEffect(() => {
//     const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
//       setUser(currentUser || null);
//     });
//     return unsubscribe;
//   }, []);

//   const loginWithFacebook = async () => {
//     setPending(true);
//     try {
//       const result = await signInWithPopup(auth, provider);
//       setUser(result.user);
//     } catch (err) {
//       setError(err.message);
//     } finally {
//       setPending(false);
//     }
//   };

//   const facebookLogout = async () => {
//     try {
//       await signOut(auth);
//       setUser(null);
//     } catch (err) {
//       setError(err.message);
//     }
//   };

//   return { loginWithFacebook, facebookLogout, user, error, pending };
// };
