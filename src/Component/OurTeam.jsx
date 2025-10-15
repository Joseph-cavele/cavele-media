import { team } from "../DataTeam"

export const OurTeam=()=>{
    

    
    

    return (
        <section className="bg-slate-950 text-white py-16 px-6 ">
            <div className="mx-auto max-w-7xl  text-center">
                <h2 className="text-4xl font-bold mb-9">Meet Our Team</h2>
                <p className="text-gray-300 mb-7">Our team of creative minds is dedicated to help your business grow online</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-8">
                    {
                        team.map((member,index)=>(
                            <div key={index} className="bg-slate-800 p-6 rounded-xl
                             shadow-lg hover:shadow-2xl hover:bg-slate-700 transition duration-300 
                            ">
                                <img src={member.Image} className="rounded-full mx-auto mb-4 object-cover border-4 border-slate-700" alt=""/>

                                    <h3 className="text-xl font-semibold">{member.name}</h3>
                                    <p className="text-gray-300">{member.role}</p>


                            </div>

                        ))
                    }

                </div>

    


                
            




            </div>
            




        </section>
    )
}