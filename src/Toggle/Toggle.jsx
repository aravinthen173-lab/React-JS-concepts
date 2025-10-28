// import React, { useState } from "react";
 
// function Toggle(){
//     const [isVisible, setIsVisible]=useState(true)
 
//     return(
//         <>
//         <button onClick={()=>setIsVisible(!isVisible)}>
//             {
//                 isVisible ? "Hide" : "Show"
//             } Message
//         </button>
 
//         {
//             isVisible && <h1>Welcome to Credo Systemz</h1>
//         }
//         </>
//     )
// }
// export default Toggle


import React,{useState} from "react";
function Toggle(){
    const[display,setDisplay]=useState(false)
    return(
        <>
        <button onClick={()=>setDisplay(!display)}>
            {
                display ? "hide" : "shown" 
            } Message</button>
            {
            display && <h1>welcome to our class</h1>}
        </>
    )
}

export default Toggle
