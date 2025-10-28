import React from "react";
import { Navigate, useNavigate } from "react-router";

export default function Products(){
     const Navigate=useNavigate()
    return(
       
        <>
        <div>
            <h1>welcome to products page</h1>
            <button onClick={()=>Navigate("/")}>go to home</button>
        </div>
        </>
    )
}
