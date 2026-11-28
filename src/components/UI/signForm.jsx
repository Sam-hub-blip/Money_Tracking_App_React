import { useState } from "react"
import { InputPassword, InputEmail } from "../layouts/inputs.jsx"
import { Link } from "react-router";
import { useAuth } from "../../hooks/useAuth.js";


function SignForm({}) {
    const {register} = useAuth();
    const [firstName,setFirstName] = useState("");
    const [lastName,setLastName] = useState("");
    const [email,setEmail] = useState("");
    const [password,setPassword] = useState("");
    const [confirmPassword,setConfirmPassword] = useState("");
    const [PasswordError,setPasswordError] = useState(false);
    
    const handleSubmit = async(e)=>{
        e.preventDefault();
        if(password!==confirmPassword){
        setPasswordError(true);
        return;
        }
        setPasswordError(false);
        let name = firstName +" "+ lastName;
        await register(name,email,password);

       
    }
    return (
        <div className="flex min-h-screen items-center justify-center bg-neutral-400 p-4">
    
    <form action="#" onSubmit={handleSubmit} className="flex w-full max-w-sm flex-col gap-5 rounded-3xl border-2 border-emerald-900 bg-emerald-50 px-8 py-10 font-['Gaegu'] text-emerald-900">
        <h1 className="text-center text-3xl uppercase">Register</h1>
        <div className="flex flex-col gap-1">
            <label htmlFor="firstName" className="text-sm">Enter your first name</label>
            <input type="text" name="firstName" id="firstName" placeholder="votre prénom..."  className="h-11 rounded-md border-2 border-emerald-900 bg-transparent px-3 placeholder:text-emerald-900/50 focus:outline-none focus:ring-2 focus:ring-emerald-900/30"
 onChange={(e)=>setFirstName(e.target.value)}/>
        </div>
        <div className="flex flex-col gap-1">
            <label htmlFor="lastName" className="text-sm">Enter your last name</label>
            <input type="text" name="lastName" id="lastName" placeholder="votre nom de famille..." className="h-11 rounded-md border-2 border-emerald-900 bg-transparent px-3 placeholder:text-emerald-900/50 focus:outline-none focus:ring-2 focus:ring-emerald-900/30"
 onChange={(e)=> setLastName(e.target.value)} />
        </div>
        <InputEmail setEmail={setEmail} /> {/* Se rendre de la fichier inputs.jsx pour le design  */}
        <InputPassword name="Enter your password" setPassword={setPassword}/> {/* Se rendre de la fichier inputs.jsx pour le design  */}
        <InputPassword name="Confirm your password" setPassword={setConfirmPassword}/> {/* Se rendre de la fichier inputs.jsx pour le design  */}
        {
            PasswordError &&  (
                <div className="text-center text-sm text-red-600">
                    Your passwords are differents!
                </div>
            )
        }
        <div className="mt-4 flex justify-center">
            <button type="submit" className="rounded-md border-2 border-emerald-900 bg-emerald-200 px-10 py-2 transition hover:bg-emerald-300">Sign</button>
        </div>
        <div className="text-right">
            <Link to="/login" className="italic underline hover:text-emerald-700">I already have an account?</Link>

        </div>
    </form>
    </div>
  )
}

export default SignForm