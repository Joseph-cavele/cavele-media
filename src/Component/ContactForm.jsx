
import {Phone,Mail,MapPin} from 'react-feather'
import { useState } from 'react'
import {useNavigate} from 'react-router-dom'


export const Contact=()=>{

    

    
    const [isLoading,setIsLoading]=useState(false)
    const [status,setStatus]=useState("")
    const [message,setMessage]=useState("")
    const [email,setEmail]=useState("")
    const [name,setName]=useState("")



    const handleSubmit=(e)=>{






        e.preventDefault()

        if(!name || !email){

            return setStatus("Please provide a valid Username & email")
        }
        
    
        setIsLoading(true)

        setStatus("Thank you for getting in touch with us")
        
        setEmail("")
        setName("")
        setMessage("")

    
        
        
        

    
        


    }


    return(
        <section className='bg-slate-950 py-16 text-white px-6'>
            <div className='max-w-6xl grid md:grid-cols-2 gap-12 mx-auto'>

                <div className='ml-4'>
                    <h2 className='text-4xl font-bold'>Get In Touch</h2>
                    <p className='text-gray-300 mb-8'>
                        Have a Projects in mind or just want to say hello ? Reach out to us today.
                    </p>
                </div>
                <div className='space-y-6 ml-4 '>
                    <div className='flex items-center gap-4'>
                        <Mail className='w-6 h-6 text-indigo-500 '/>
                        <p>CaveleDigital@gmail.com</p>

                    </div>
                    <div className=' flex items-center gap-4'>
                        <Phone className='w-6 h-6 text-indigo-500 '/>
                        <p>+2782476318</p>

                    </div>
                    <div className='flex items-center gap-4'>
                        <MapPin className='w-6 h-6 text-indigo-500 '/>
                        <p>South Africa</p>

                    </div>
                </div>

                    
            {/*form contact*/}
           <form   onSubmit={handleSubmit} className='bg-slate-800 p-8 rounded-xl shadow-lg space-y-6'>

            <div>
                <label  className='block text-sm font-medium'>Name</label>
                <input placeholder='Name' value={name} onChange={(e)=>setName(e.target.value)}   type='text' className='w-full p-3 rounded-lg bg-slate-700
                 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'/>
                 </div>

                 <div>

                <label className='block text-sm font-medium'>Email</label>
                <input placeholder='Your@example.com' value={email} onChange={(e)=>setEmail(e.target.value)}  type='text'
                 className='w-full p-3 rounded-lg bg-slate-700
                 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'/>
                 </div>
                 
                 <div>

                    <label className='block text-sm font-medium'>Message</label>
                    <textarea  value={message}  onChange={(e)=>setMessage(e.target.value)} placeholder='Write Your Message' rows='4' className='w-full p-3 rounded-lg bg-slate-700
                 border border-slate-600 text-white focus:outline-none focus:ring-2 focus:ring-indigo-500'>
                 

                    </textarea>


                 </div>

                 <div>
                    <button
                    type='submit'
                    className={`w-full py-3 rounded-lg font-semibold transition duration-300 ${isLoading? "bg-gray-500 cursor-not-allowed           " :"bg-indigo-500 hover:bg-indigo-600 text-white "}`}
                    
                    
                    
                    
                    
                    
                    >
                        {isLoading ? "Sending..." : "Send Message"}



                    </button>
                    {
                        status && (<p className='mt-4 text-center text-sm'>{status}</p>)
                    }
                 </div>
                 
            
                 
                 
                 
                 


                

                
            </form>




             </div>
             






        </section>
    )
}