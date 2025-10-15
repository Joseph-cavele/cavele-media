

export const Count=()=>{

    const countData=[
        {
            number:"350+",
            text:"Running Products"
        },
        {
            number:"5K+",
            text:"Clients"
        },
        {
            number:"900+",
            text:"Projects Completed"
        }
    ]

    return (
        <section className="text-blue-800  mx-auto flex items-center justify-around">
            {/*number projects completed */}
            <div className="text-4xl lg:text-6xl  mx-auto max-w-7xl lg:gap-80  px-6 lg:px-8 py-20 flex flex-col lg:flex-row items-center gap-7">
                {
                    countData.map((item,index)=>(
                        <div className=" text-center" key={index}>
                            
                            <h1 className="mt-2 font-bold">{item.number}</h1>
                    
                
                            <h4 className="text-2xl">{item.text}</h4>

                    


                        </div>











































                


                    ))
                }

            </div>
            

            


        </section>
    )
}