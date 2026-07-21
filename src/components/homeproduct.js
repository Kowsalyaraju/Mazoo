import Headphones from "../assets/images/Headphones.jpg";
import Lipstick from "../assets/images/Lipstick.jpg";
import Perfume from "../assets/images/perfume.jpg"
import Phones from "../assets/images/phones.webp"
import Bodylotion from "../assets/images/bodylotion.jpg"
import { Link } from "react-router-dom";

function Front()
{

    return(
        <>
        
        <div className="mt-10 ml-5">

            <h1 className="font-bold text-3xl">Original Brands</h1>

           <Link to={"/products"} >
           
            <div className="flex  mt-10 justify-between gap-10 ">

      <img src={Bodylotion} alt="bodylotion" className="w-60 h-72 border border-grey rounded-md object-cover hover:shadow-xl hover:scale-105 transition duration-500"></img>
      <img src={Headphones} alt="headphones" className="w-60 h-72 border border-grey rounded-md object-cover hover:shadow-xl hover:scale-105 transition duration-500" ></img>
      <img src={Lipstick} alt="lipstick" className="w-60 h-72 border border-grey rounded-md object-cover hover:shadow-xl hover:scale-105 transition duration-500"></img>
      <img src={Perfume} alt="perfumes" className="w-60 h-72 border border-grey rounded-md object-cover hover:shadow-xl hover:scale-105 transition duration-500"></img>
      <img src={Phones} alt="phones" className="w-60 h-72 border border-grey rounded-md object-cover hover:shadow-xl hover:scale-105 transition duration-500"></img>

        </div>

           </Link>

        </div>
        </>
    )

}

export default Front