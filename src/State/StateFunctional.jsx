import React ,{useState} from "react";
function StateFunctional(){
   
    const [msg,setMsg]=useState("title")
    return(
        <>
        <h1>state functional component</h1>
        <p>desc : {msg}</p>
        <p>
            <button onClick={()=>setMsg("thank for visiting our site")}>click me</button>
            <button onClick={()=>setMsg("welcome to our site")}>reset</button>
        </p>
        </>
    )
}
export default StateFunctional