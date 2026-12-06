import { useState } from "react"
import {InputEmail, InputPassword} from "../layouts/inputs.jsx"
import { data, Link } from "react-router";
import { useAuth } from "../../hooks/useAuth.js";
import { Navigate } from "react-router";

function LoginForm( ) {
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const { login } = useAuth();

    const handleSubmit = async (e)=>{
      e.preventDefault(); 
      
      try {
        await login(email,password);
        <Navigate to="/dashboard" replace/>
      } catch (error) {
        throw new Error("",error);
      }
    }
  return (
        <div className="flex min-h-screen items-center justify-center bg-white p-4">

    <form className="flex w-full max-w-sm flex-col gap-5 rounded-3xl border-2 border-blue-900 bg-blue-50 px-8 py-10 font-['Gaegu'] text-blue-900" action="#" onSubmit={handleSubmit}>
        <InputEmail setEmail={setEmail}/>
        <InputPassword name="Password" setPassword={setPassword}/>
        <div className="mt-4 flex justify-center">
          <button type="submit" className="  rounded-md border-2 border-blue-900 bg-blue-300 px-10 py-2 transition hover:bg-blue-500">Login</button>
        </div>
        <div className="text-right">
            <Link to="/register" className="italic underline hover:text-blue-700" >I don't have account?</Link>
        </div>
        <input type="text" />
    </form>
    </div>
  )
}

export default LoginForm