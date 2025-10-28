import React from "react";
import { Outlet, Link } from "react-router";
import { Navigate, useNavigate } from "react-router";



export default function Nav(){
      const Navigate=useNavigate()
    return(
        <>
        <nav>
            <ul style={{display:"flex", justifyContent:"space-around",gap:"10px"}}>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/products">Products</Link></li>
                <li><Link to="/form">Form</Link></li>
            </ul>
        </nav>
        <Outlet/>
        
        </>
        
    )
    
}


