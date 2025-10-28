import React,{useState} from "react";

function OrderList(){
    const[values,setValues]=useState(["one","two","three","four","five","six"])
    return(
        <>
        <h1>list of items(order form)</h1>
        <ol>
            {
                values.map((item,keyvalue)=>(
                    <li key={keyvalue}> {item}</li>
                ))
            }
        </ol>
        </>
    )
}
export default OrderList