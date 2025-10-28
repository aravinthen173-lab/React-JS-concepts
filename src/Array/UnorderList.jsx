import React,{useState} from "react";

function UnorderList(){
    const[values,setValues]=useState(["one","two","three","four","five","six"])
    return(
        <>
        <h1>list of values (unorder form)</h1>
        <ul>
            {
                values.map((item,keyvalue)=>(          // map(values inside the array, an unique value for the list of array)
                    <li key={keyvalue}>{item}</li>
                ))
            }
        </ul>
        </>
    )
}

export default UnorderList