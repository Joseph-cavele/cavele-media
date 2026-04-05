import {useState} from 'react'
export const RegistrationForm=()=>{

    const [FormData,setFormData]=useState([

        {
            Name:'',
            Email:'',
            Password:""
        }
    ])

    

        return (

            <section className=' bg-slate-950 flex mx-auto justify-center items-center max-w-6xl '>

                <div>

                    <h1>Register</h1>


                </div>
                <form className='shadow-lg rounded-md space-y-1.5'>
                    <div>
                        <label className='block text-sm font-medium'>Name</label>
                        <input type='text' placeholder='Enter Name' className='border border-slate-600 w-full
                         focus:outline-none focus:ring-2 focus:ring-indigo-600
                        '
                                

                        />



                    </div>
                    <div>
                        <label className='block text-sm font-medium'>Email</label>
                        < input type='email' placeholder='example@gmail.com' className='border w-full border-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-600'/>
                    </div>
                    <div>
                        <label>Password</label>
                        <input type='password' placeholder='Enter Password' className='border border-slate-600 
                        focus:outline-none focus:ring-2 focus:ring-indigo-600 w-full' />
                    </div>

                    <button className='bg-indigo-500 transition w-full hover:opacity-25'>Register</button>
                    <p>Already had Acoount? <a href='#home'>Login</a> </p>





                </form>



                






            </section>
        )

}