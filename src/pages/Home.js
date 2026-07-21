import Navbar from "../components/navbar"
import Footer from "../components/footer"
import Saleimage from "../assets/images/Saleimage.png"
import Front from "../components/homeproduct"
import Gold from "../assets/images/gold.webp"
function Home()
{
    return(
        <>

        <div>
            <Navbar/>


{/* Sale Image */}
             <div>

             <img src={Saleimage} alt="sale banner" className="h-96 w-full"></img>

             </div>

{/* Products Image */}

             <Front/>

             <img src={Gold} alt="Gold Jewelry Collection" className="mt-10"></img>


             <Footer/>
             
        </div>

        </>
    )
}

export default Home