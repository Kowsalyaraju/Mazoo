import Navbar from "../components/navbar"
import Footer from "../components/footer"
import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom"
import { createUserWithEmailAndPassword, signOut } from "firebase/auth";
import auth from "../config/firebase";

function Register()
{

    const navigate = useNavigate()
    const[user,setuser] = useState("")
    const[pass,setpass] = useState("")
    const[error,seterror] = useState("")

    useEffect(() => {
    auth.onAuthStateChanged(function (user) {
      if (user) {
        navigate("/");
      }
    });
  }, [navigate]);
    
      function handleuser(evt)
      {
        setuser(evt.target.value)
      }
    
      function handlepass(evt)
      {
        setpass(evt.target.value)
      }

      function check()
      {
        if(user === "" || pass === "")
        {
           seterror("All Fields are Required")
        }

        createUserWithEmailAndPassword(auth, user, pass)
      .then(async (userCredential) => {
        await signOut(auth);

        alert("Registered Successfully");
        navigate("/login");
      })
      .catch((error) => {
        alert(error.message);
        console.log(error);
      });

      }

    return(
        <>

        <div>

        <Navbar/>

         <div className="flex flex-col justify-center items-center mt-20">

          <h1 className="text-5xl font-bold text-blue-950">Enter your info to sign up</h1>
          <p className="text-xl text-blue-950 mt-7">Or get started with a new account</p>

          {error && (

            <span className="mt-4 text-red-500">{error}</span>
          )}
          
          <div className="mt-7 flex flex-col justify-center items-center gap-4">

          <input placeholder="Email" className="p-4 border border-blue-950 text-white outline-none bg-blue-950 w-96 rounded-md" value={user} onChange={handleuser} ></input>
          <input placeholder="Password" className="p-4 border text-white border-blue-950 outline-none bg-blue-950 w-96 rounded-md" value={pass} onChange={handlepass}></input>
          <button className="bg-red-600 text-white p-4 w-96 rounded-md" onClick={check} >Sign Up</button>
         

          </div>

        </div>

        <Footer/>

        </div>
        </>
    )
}

export default Register