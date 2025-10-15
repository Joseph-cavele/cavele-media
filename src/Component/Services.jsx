

import  { BarChart3, Icon, Megaphone, Monitor, Palette, Search, Share2 } from 'lucide-react'


 const Services=()=>{
    

 const cardServices=[

    {
        title:"Website Design & Development",
        description:"Modern ,responsive website that engage visitors and drive conversions.",
        Icon:(
            <div className='w-16 h-16 flex items-center justify-center rounded-full bg-blue-500/10 '>
                <Monitor className=' w-8 h-8 text-blue-500'/>

            </div>
        ),
    },
    {
        title:"Digital Marketing strategy ",
        description:"Taillored campaigns to boost visibility and reach the right audience.",
        Icon:(
            <div className='w-16 h-16 flex items-center justify-center rounded-full bg-green-500/10'>
                <BarChart3 className='w-8 h-8 text-green-500'/>

            </div>
        ),
    },
    {
        title:"SEO Optimization",
        description:"Improve search ranking and get discovered on Google  ",
        Icon:(
            <div className='w-16 h-16 flex items-center justify-center rounded-full bg-yellow-500/10'>
                <Search className='w-8 h-8 text-yellow-500'/>

            </div>
        ),
    },
    {
        title:"Social Media Management ",
        description:"Content Creation ,scheduling , and growth strageties to build your commnity",
        Icon:(
            <div className='w-16 h-16 flex items-center justify-center rounded-full  bg-pink-500/10'>
                <Share2 className='w-8 h-8 text-pink-500'/>

            </div>
        ),
    },
    {

        title:"Branding & Graphic Design ",
        description:"Logos,brand identity , and visuals that leave a lasting impression.",
        Icon:(
            <div className='w-16 h-16 flex items-center justify-center rounded-full bg-purple-500/10'>
                <Palette className='w-8 h-8 text-pink-500'/>

            </div>
        ),

    },
    {
        title:"PPC",
        description:"Data-driven Google & social ads that maximize your ROI ",
        Icon:(
            <div className='w-16 h-16 flex items-center justify-center rounded-full bg-red-500/10'>
                <Megaphone className='w-8 h-8 text-red-500'/>

            </div>
        )
    }


]

    return (

        <section className=" bg-slate-950 py-16 px-6 text-white">

            {/* contents  */}

            <div className=" max-w-7xl mx-auto text-center ">
                <h2 className='text-4xl font-bold mb-4'>
                    Our Services
                </h2>
                <p className='text-lg text-slate-300 mb-12'> We provide everything your business needs to grow online.</p>

                <div className='grid gap-8 sm:grid-cols-2 lg:grid-cols-3'>

                {
                    cardServices.map((services,index)=>(
                        <div key={index} className='bg-slate-800 p-6 rounded-2xl shadow-lg hover:shadow-xl hover:-translate-y-1
                         transition duration-300 flex flex-col items-center text-center cursor-pointer' >
                            {services.Icon}
                            <h3 className='text-xl font-semibold mt-4 mb-2'>
                                {services.title}

                            </h3>
                            <p className='text-slate-400'>
                                {services.description}

                            </p>


                        </div>
                    ))

                }
                </div>
                <div className='mt-12'>
                    <a href='#contact'  className='inline-block bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium shadow-md transition'>
                        Get a Free Consultation
                    </a>

                </div>



                


            </div>




        </section>

    )
}
export default Services