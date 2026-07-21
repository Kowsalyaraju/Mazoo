import Home from "./pages/Home"
import Login from "./pages/Login"
import Products from "./pages/Product"
import Productdetails from "./pages/Productdetails"
import Register from "./pages/Register"
import Order from "./pages/Order"
import Cart from "./pages/Cart"
import {BrowserRouter,Routes,Route} from "react-router-dom"
function App()
{

  return(
    <>
    
    <BrowserRouter>
    
    <Routes>

      <Route path="/" element={<Home/>} ></Route>
      <Route path="/products" element={<Products/>} ></Route>
      <Route path="/productdetails/:id" element={<Productdetails/>} ></Route>
      <Route path="/login" element={<Login/>} ></Route>
      <Route path="/register" element={<Register/>} ></Route>
      <Route path="/order" element={<Order/>} ></Route>
      <Route path="/cart" element={<Cart/>} ></Route>
    </Routes>
    </BrowserRouter>
    </>
  )
}

export default App