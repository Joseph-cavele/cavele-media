
import {Wifi,Clock,FileText,User } from 'react-feather'
import bannerImage from '../assets/Assets/computer1.png'


export const WhyChoosingUs=()=>{

    const features=[
        {
            Icon:<Wifi className='w-12 h-12 mx-auto text-indigo-500'/>,

            title:"Rliable Connectivity ",
            description:"Fast and stable Wifi for seamless digital operations."
        },{
            Icon:<Clock className='w-12 h-12 mx-auto text-indigo-500'/>,
            
            title:"24/7 support",
            description:"We're always available to assist you , anytime ."
        },{

            Icon:<FileText className='w-12 h-12 mx-auto text-indigo-500'/>,
            title:"Easy to sign",
            description:"Easy and secure docement signing for contracts and agreements."

        },
        {
            Icon:<User className='w-12 h-12 mx-auto text-indigo-500'/>,
            title:"User Management",
            description:"Manage your clients and team members efficiently"
        }
                    
    ] 

    return (

        <section className='bg-slate-950 text-white py-16 px-6 flex flex-col lg:flex-row  items-center '>
            <div className='max-w-6xl mx-auto   items-center '>
                {/*Image*/}
                <div className='lg:w-1/2 lg:ml-27'>
                <img src={bannerImage} className='rounded-xl shadow-lg' alt='digital marketing image'/>

                </div>

            </div>
            {/*Contents */}
            <div className='lg:w-1/2 sapce-y-8 '>
            <div className=' text-center lg:text-left mb-4 mt-6'>
                <h2 className='text-4xl font-poppins font-bold mb-6 '>
                    Why choosining Us
                </h2>
                <p className='text-gray-300'>
                    We deliver professional digital marketing services to help your business grow faster and smarter
                </p>

            </div>
            <div className=' grid grid-cols-1 md:grid-cols-2 gap-6 lg:mr-10'>
                {
                    features.map((feature,index)=>(
                        <div key={index} className='bg-slate-800 p-6 rounded-xl hover:bg-slate-700
                         transition duration-300 text-center'>
                            {feature.Icon}
                            <h3 className='text-xl font-semibold mt-4 mb-2'>{feature.title}</h3>
                            <p className='text-gray-400'>{feature.description}</p>

                        </div>
                    ))
                }

            </div>

            </div>



        </section>
        
                  
        
    
                
            

        
    )
}