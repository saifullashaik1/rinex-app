import Navbar from "./components/Navbar"
import { Routes, Route } from "react-router-dom"
import './index.css'
import Home from "./pages/Home"
import About from "./pages/About"
import Programs from "./pages/Programs"
import Careers from "./pages/Careers"

function App(){

return(

<>
<Navbar/>

<Routes>

<Route path="/" element={<Home/>}/>
<Route path="/about" element={<About/>}/>
<Route path="/programs" element={<Programs/>}/>
<Route path="/careers" element={<Careers/>}/>

</Routes>

</>

)

}

export default App