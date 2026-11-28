import { useState } from "react"
import infoIconRed from "../../assets/images/icon-info.svg"

 export function InputEmail({setEmail}) {
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    const [error,setError] = useState(false);

    const handleEmailChange = (event) => {
        const userValue = event.target.value;
        setError(false) 
        if (userValue.length > 0 && !emailRegex.test(userValue)) {
            setError(true);
        }
        else{
            setError(false);
            setEmail(userValue);
  
        }
    };
  return (
    <div className="flex flex-col gap-1">
        <label htmlFor="email" className="text-sm">Email address: </label>
        <div
        className={`flex h-11 overflow-hidden rounded-md border-2 focus-within:ring-2 focus-within:ring-emerald-900/30 ${
          error ? "border-red-600" : "border-emerald-900"
        }`}
      >
        <span className="flex items-center pl-3">✉</span>
        <input className="flex-1 bg-transparent px-2 placeholder:text-emerald-900/50 focus:outline-none" type="text" name="email" id="email" onChange={handleEmailChange}/>
        </div>
        {
            error && (
            <div className="flex gap-0.5 items-center"  >
                <img src={infoIconRed} alt="info-icon" className="h-4"/>
                <p className="text-sm text-red-600">Please enter a valid email!</p>
            </div>
            )
        }
    </div>
  )
}

export function InputPassword({name, setPassword}) {
    const [toggle,setToggle] = useState(false);
  return (
    <div className="flex flex-col gap-1">
        <label className="text-sm" htmlFor={name} > {name} </label>
        <div className="flex h-11 overflow-hidden rounded-md border-2 border-emerald-900 focus-within:ring-2 focus-within:ring-emerald-900/30">
            <span className="flex items-center pl-3">🔒</span>
            <input className="flex-1 bg-transparent px-2 placeholder:text-emerald-900/50 focus:outline-none" type={toggle? "text": "password"} name={name} id={name} onChange={(e)=> setPassword(e.target.value) } />
            <button className="border-l-2 border-emerald-900 bg-emerald-200 px-3 capitalize transition hover:bg-emerald-300" onClick={() => setToggle(!toggle)}>
                {toggle? "hide" : "show"}
            </button>
        </div>
    </div>
  )
}
