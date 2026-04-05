
import heroImage from '../assets/Assets/hero-img.png'
import "@fontsource/poppins"
import NewImage from '../assets/Assets/new.png'
export const Hero=()=>{


    return (
        

        <section className="bg-slate-950 font-sans font-bold  mt-12" >
            <div  className="max-w-7xl mx-auto px-6 lg:px-8 py-20 flex flex-col lg:flex-row items-center gap-12">
                
                <div className='flex-1 text-center lg:text-left text-slate-200 text-4xl space-y-2.5 mt-14'>

                    <h1 className='text-4xl md:text-4xl lg:text-5xl  font-bold space-y-9'>
                       Your success is our priority let's elevate <br/>
                       <span className='text-blue-500 mt-9 '>Your online presence together</span> 
                       <p className='text-slate-300 text-xl md:text-xl font-medium mt-6 '>We create modern websites & digital marketing campaigns to help your business
                        reach the right audience and grow fast
                         </p>


                    </h1>
                    <div className='mt-12'>
                        <button className='bg-blue-500   text-white px-5 shadow-lg rounded-xl hover:bg-blue-600 transition  py-2
                          
                          '><a href='#contact'>Learn More</a></button>
                    </div>


                </div>



                <div className='flex-1 mt-25 border border-solid border-blue-900 rounded-2xl overflow-hidden hover:border-slate-950'>
                    <img src={NewImage} alt=''/>




            </div>
            </div>


        </section>
        
        




    )






}


        



        
        
