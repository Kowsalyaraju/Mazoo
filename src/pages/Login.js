import Navbar from "../components/navbar";
import Footer from "../components/footer";
import { Link} from "react-router-dom";
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { signInWithEmailAndPassword } from "firebase/auth";
import auth from "../config/firebase";

function Login() {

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
    

    signInWithEmailAndPassword(auth, user, pass)
      .then((userCredential) => {
        alert("Login Successful");
        navigate("/");
      })
      .catch((error) => {
        seterror("Invalid email or password");
        console.log(error);
      });

  }

  return (
    <>
      <div>
        <Navbar />

        <div className="flex flex-col justify-center items-center mt-20">

          <h1 className="text-5xl font-bold text-blue-950">Enter your info to sign in</h1>
          <p className="text-xl text-blue-950 mt-7">Or get started with a new account</p>
          
          {error && (

            <span className="mt-4 text-red-500">{error}</span>
          )}
          
          <div className="mt-7 flex flex-col justify-center items-center gap-4">

          <input placeholder="Email" className="p-4 border text-white border-blue-950 outline-none bg-blue-950 w-96 rounded-md" value={user} onChange={handleuser} ></input>
          <input placeholder="Password" className="p-4 border text-white border-blue-950 outline-none bg-blue-950 w-96 rounded-md" value={pass} onChange={handlepass}></input>
          <button className="bg-red-600 text-white p-4 w-96 rounded-md" onClick={check} >Sign In</button>
          <p>New User? <Link to={"/register"} className="text-blue-600 font-bold">Register Now</Link></p>

          </div>

        </div>

        <Footer />
      </div>
    </>
  );
}

export default Login;
