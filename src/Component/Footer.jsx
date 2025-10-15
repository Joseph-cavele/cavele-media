
import {Facebook,Twitter,Instagram,Linkedin} from 'react-feather'

export const Footer=()=>{

    return (
        <footer className='py-10 px-6 text-gray-300 grid md:grid-cols-4 bg-slate-900'>
            <div className='max-w-6xl mx-auto grid lg:grid-cols-4 gap-8'>
                <h2 className='text-white text-2xl font-bold mb-4'>Elevate Web & Media</h2>
                <p className='text-gray-400 lg:ml-4'>Help business to grow online with professional web design and digital marketing solution</p>


            </div>
            <div>
                <h3 className='text-lg font-semibold text-white mb-4'>Quickly Link</h3>
                <ul className='space-y-2'>
                    <li><a href='#about' className='hover:text-indigo-400'>About Us</a></li>
                    <li><a href='#services' className='hover:text-indigo-400'></a>Services</li>
                    <li><a href='#team' className='hover:text-indigo-400'></a>Our Team</li>
                    <li><a href='#contact' className="hover:text-indigo-400"></a>Contact</li>

                </ul>
            </div>
            <div>
                <h3 className='text-lg  font-semibold mb-4'>Contact</h3>
                <ul className='space-y-2'>
                    <li>
                        Email:<a href='mailto:CaveleDigital@gmail.com'
                        className='hover:text-indigo-400'>CaveleDigital @gmail.com</a>
                    </li>
                    <li>
                        Phone:<a href='+27824726318'
                        className='hover:text-indigo-400'>+27824726318</a>
                    </li>
                    <li>Location:South Africa</li>
                </ul>
                <div>
                    <h3 className='text-lg font-semibold text-white mb-4'>Follow Us</h3>
                    <div className='flex space-x-4'>
                        <a href='#' className='hover:text-indigo-400'><Facebook/></a>
                        <a href='#' className='hover:text-indigo-400'><Twitter/></a>
                        <a href='#' className='hover:text-indigo-400'><Instagram/></a>
                        <a href='#' className='hover:text-indigo-400'><Linkedin/></a>

                    </div>
                </div>
            </div>
            <div className='text-center text-gray-500 text-sm mt-10 border-t border-slate-700'>
                @{new Date().getFullYear()}<br/>
                Elevate   Web & Media .All rights reserved.

            </div>

        </footer>
    )
}