import React,{useState} from "react";

function UnoderObject(){
    const[values,setValues]=useState([{name:"aravind",mark:99,grade:"A+"},
        {name:"bala",mark:88,grade:"B+"},
        {name:"charan",mark:78,grade:"C+"},
        {name:"darun",mark:99,grade:"A+"},
        {name:"elan",mark:50,grade:"D"}]
    )
    return(
        <>
        <h2>list of objects</h2>
        <ul>
            {
                values.map((item)=>(
                    <li key={values.name}>name:{item.name}  </li>
                ))
            }
        </ul>
        </>
    )
}
export default UnoderObject