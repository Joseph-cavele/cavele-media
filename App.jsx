import { WhyChoosingUs } from "./src/Component/About"
import { Contact } from "./src/Component/ContactForm"
import { Count } from "./src/Component/Count"
import { Footer } from "./src/Component/Footer"
import { Hero } from "./src/Component/Hero"
import Navbar from "./src/Component/Navbar"
import { NewsLetter } from "./src/Component/Newsletter"
import { OurTeam } from "./src/Component/OurTeam"
import Services  from "./src/Component/Services"


const App=()=>{
  return (
    <div className="bg-slate-950 ">

      <Navbar/>
      <section id="hero">
         <Hero/>

      </section>
     
      
      <section id="projects">
        <Count/>

      </section>
       <section id="services">

        <Services/>

       </section>
       
        <section id="about">
          <WhyChoosingUs/>

        </section>



        <section id="team">
          <OurTeam/>

        </section>
        
        
        <section id="contact">
          <Contact/>

        </section>
      
      
      
      
      
      <NewsLetter/>
      <Footer/>
      

      


    </div>
  )
}
export default App


    


      
        
        

        


  
      
      
      

