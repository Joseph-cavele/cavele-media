import logoImage from '../assets/Assets/Logo.png'
import {useState} from 'react'
import ArrowImage from '../assets/Assets/arrow.svg'
import {Menu,X} from 'lucide-react'
 
import "@fontsource/poppins"
export const Navbar=()=>{

    const [isOpen,setisOpen]=useState(false)

    

    return (
        <div>
            <header>
            <nav className="bg-slate-950  shadow-md fixed font-poppins top-0 left-0 right-0 z-50 ">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 container">

                    <div className=" flex justify-between h-16">
                        {/*Logo*/}
                        <div className=' flex items-center'>
                            <span>
                                <img src={logoImage} width={170} alt='logo' />

                            </span>
                        </div>

                        {/*Desktop Menu */}
                        <div className='hidden md:flex space-x-8 items-center mx-auto cursor-pointer'>
                            <ul className='flex justify-around gap-30  '>
                                <li><a className=' text-blue-400 hover:text-blue-800'href='#home'>Home</a></li>
                                <li><a className=' text-blue-400 hover:text-blue-800'href='#about'>About</a></li>
                                <li><a className=' text-blue-400 hover:text-blue-800' href='#services'>Services</a></li>
                                <li><a className=' text-blue-400 hover:text-blue-800' href='#projects'> Projects</a></li>
                                <li><a className=' text-blue-400 hover:text-blue-800' href='#contact'>Contact</a></li>
                            </ul>


                        </div>

                        {/*Mobile*/}

                        <div className='md:hidden'>
                            <button onClick={()=>setisOpen(!isOpen)}>

                                {isOpen? (<X className='mt-5 text-slate-400 cursor-pointer' size={28}/>) :(<Menu className='mt-5 text-slate-500 cursor-pointer' size={28}/>)}


                            </button>
                            {/*Mobile Link*/}

                            {
                                isOpen && (
                                    <ul className='absolute top-16 left-0 w-full text-slate-400 bg-gray-800 flex flex-col space-y-4 p-6 md:hidden'>
                                        <li><a className='hover:text-gray-400' href='#home'>Home</a></li>
                                        <li><a className='hover:text-gray-400' href='#about'>About</a></li>
                                        <li><a className='hover:text-gray-400' href='#services'>Services</a></li>
                                        <li><a className='hover:text-gray-400' href='#projects'>Projects</a></li>
                                        <li><a className='hover:text-gray-400' href='#contact'>Contact</a></li>

                                    </ul>
                                )
                            }

                        </div>
                        

        
                        


                    </div>
                </div>


            </nav>
            </header>
        </div>

    )
}
export default Navbar;