
import { useState } from "react";

export const NewsLetter=()=>{
    const [email,setEmail]=useState("")
    const [status,setStatus]=useState("")

    const handleSubmit=(e)=>{

        e.preventdefault()
        if(!email){
            
             return  setStatus("Please enter a valid email.")
        }

        
        setStatus("Thank you for Subscribing !")
        setEmail("")


    }

    return (
        <section className="bg-slate-950 text-white py-16 px-6">
            <div className="max-w-3xl mx-auto text-center">
                <h2 className="text-3xl font-bold mb-4">Subscribe to our Newsletter</h2>
                <p className="text-gray-300 mb-8">
                    Stay updated with the latest digital marketing tips ,news, and special offfers.
                </p>
                <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4">
                    <input placeholder="Enter your Email" type="email " value={email} onChange={(e)=>setEmail(e.target.value)}
                    className="flex-1 w-full p-3 rounded-lg bg-slate-800 border border-slate-600 text-white  focus:outline-none focus:ring-2 focus:ring-indigo-500
                    
                    "
                     
                    />
                    <button className="bg-indigo-500 hover:bg-indigo-600 text-white px-6 py-3 rounded-lg font-semibold transition duration-300" type="Submit">Subscribe</button>

                </form>
                <p className="mt-4 text-sm text-gray-300">{status}</p>

            </div>

        </section>

    )
}
