import Navbar from "../components/navbar"
import Footer from "../components/footer"
import { useParams } from "react-router-dom"
import { useState, useEffect } from "react"
import axios from "axios"

function Productdetails() {

    const { id } = useParams();

    const [product, setproduct] = useState(null);

     useEffect(() => {
    axios.get(`https://mazoo-backend-1.onrender.com/products/${id}`).then((res) => {
      setproduct(res.data);
    });
  }, [id]);


    if (!product) {

        return <h1>Loading....</h1>;

    }


    return (

        <>
            <Navbar />

          <div className="container mx-auto p-5 flex justify-center border border-black rounded-lg bg-gray-100">
        <div className="flex flex-col md:flex-row items-center gap-10">
          <img
            src={product.image}
            alt={product.name}
            className="w-80 object-contain"
          />

          <div>
            <h1 className="text-3xl font-bold">{product.name}</h1>
            <p className="mt-3">{product.description}</p>
            <p className="text-2xl font-semibold mt-3">₹{product.price}</p>

            <button
              className="bg-green-500 text-white px-5 py-2 mt-4 rounded"
              
            >
              Add To Cart
            </button>
          </div>
        </div>
      </div>

            <Footer />

        </>

    );

}

export default Productdetails