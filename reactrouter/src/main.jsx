import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { createRoutesFromElements, Route,createBrowserRouter,RouterProvider} from 'react-router-dom'
import Home from "./components/Home/Home.jsx";
import Contact from "./components/Contact/Contact.jsx";
import About from "./components/About/About.jsx";
import Layout from './components/Layout/Layout.jsx'

const router=createBrowserRouter(createRoutesFromElements(
<Route path="/" element={<Layout/>}>
<Route path='Home' element={<Home/>}></Route>
<Route path='About' element={<About/>}></Route>
<Route path='Contact' element={<Contact/>}></Route>
</Route>
))

createRoot(document.getElementById('root')).render(
  <StrictMode>
  <RouterProvider router={router} />
  </StrictMode>,
)
