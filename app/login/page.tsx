'use client'

import { useState } from "react";
import { useRouter } from "next/navigation";



export default function LoginPage(){
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");


  async function handleLogin (e : React.FormEvent){
   e.preventDefault();
   setError(" ")
   
   const res = await fetch("/api/login", {
    method : "POST",
    headers:{
      "Content-Type" : "application/json",
      "Accept" : 'application/json',
    },
    body: JSON.stringify({email , password})
   })
   const data = await res.json();
   console.log(data)
   if(res.ok){
      router.push("/dashboard")

   }else{
    setError(data.message);
   }

  }


  return(
  <div className="bg-[#aa9f6b] min-h-screen">
    <div className="h-[25vh]"> </div>
    <form onSubmit={handleLogin} className=" border-5 border-solid border-yellow-500 bg-yellow-200 rounded-4xl w-[50vw]  m-auto bg-">
      <p className="p-3"> DB is not connected so this works only for test@example.com</p>
       <h1 className="text-5xl font-light text-center pt-10 " > Login </h1>
      <div className=" ">
        <div className="text-center mt-10">
          <label className="font-black text-xl"> Email: </label>
     <input type="email" placeholder="Enter email" required
     className="p-4 m-5 bg-white rounded-2xl "
     value={email} onChange={(e)=>setEmail(e.target.value)} />  
        </div>
        
<div className="text-center ">

  <label className="font-black text-xl"> Password: </label>
      <input type="password" placeholder="Enter password" required
        className="p-4 m-5 bg-white rounded-2xl"
      value={password} onChange={(e)=>setPassword(e.target.value)} />
</div>
      <button type="submit" className=" w-[50%] ml-[25%] lg:w-[30%] lg:ml-[35%] bg-green-400 p-4 mt-4 rounded-xl "> Submit </button>
      </div>
       

    </form>
      {error && <p style={{ color: "red" }}>{error}</p>}
  </div>
  )


}
