import React, { useState } from "react";

function MilesToKM(){
    const[miles,setMiles]=useState("")
    const[km,setKm]=useState("")

    const convert=()=>{
        if(miles==="" || isNaN(miles)){
          alert("ente the values correctly")   
        }
        setKm((miles*1.69934).toFixed(2))
    }


    return(
        <>
        <div className="container">
        <h1>miles to km concertor</h1>
        <input type="number" placeholder="enter the value" value={miles} onChange={(e)=>setMiles(e.target.value)} />
        <button onClick={convert}>convert</button>
        <button >reset</button>
        <h2>{miles && `${miles}=${km}km`}</h2>
        </div>
        </>
    )
}

export default MilesToKM