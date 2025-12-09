import { useState } from 'react'
import './App.css'
import {createBrowserRouter, RouterProvider} from "react-router-dom"
import Layout from './Components/Layout/Layout'
import Home from './Components/Home/Home'
import Product from './Components/Product/Product'
import Kosmetik from './Components/Kosmetik/Kosmetik'
import MakeUp from './Components/MakeUp/MakeUp'

let x = createBrowserRouter([
  {path:"" ,element:<Layout/> , children:[
        {index:true , element:<MakeUp/>},
    {path:"home" , element:<Home/>},
    {path: "product" , element:<Product/>},
  {path:"kosmetik", element:<Kosmetik/>}

  ] }
])


function App() {


  return (
    <>
   <RouterProvider router={x} ></RouterProvider>
    </>
  )
}

export default App
