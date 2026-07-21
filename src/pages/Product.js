import Navbar from "../components/navbar"
import Footer from "../components/footer"
import axios from "axios"
import { useNavigate } from "react-router-dom"
import { useEffect, useState } from "react"

function Products()
{

    const navigate = useNavigate()
    const[product,setproduct] = useState([])

    useEffect(()=>{

        axios.get("https://mazoo-backend-1.onrender.com/products")

        .then((res)=>{

            setproduct(res.data)
        })
    },[])

    return(
        <>

        <div>

        <Navbar/>
        
       <div className="grid grid-cols-3 gap-5">
          {product.map((product) => (
            <div key={product._id} className="border p-3 rounded shadow">
              <img
                src={product.image}
                alt={product.name}
                className="h-96 w-full object-contain"
              />

              <h2 className="font-bold mt-2">{product.name}</h2>

              <p>₹{product.price}</p>

              <button className="bg-blue-500 text-white p-2 rounded-md mt-3"
              onClick={() => navigate(`/productdetails/${product._id}`)} >View Details</button>
              
            </div>
          ))}
        </div>

        <Footer/>

        </div>
        </>
    )
}

export default Products