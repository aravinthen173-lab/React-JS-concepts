import React,{useState} from "react";

function OrderObject(){
  const[values,setValues]=useState([{name:"aravind",mark:99,grade:"A+"},
          {name:"bala",mark:88,grade:"B+"},
          {name:"charan",mark:78,grade:"C+"},
          {name:"darun",mark:99,grade:"A+"},
          {name:"elan",mark:50,grade:"D"}]
      )
    return(
        <>
        <h2>list of objects (oderder form) </h2>
        <ol>
            {
                values.map((item)=>(
                    <li key={values.name}>grade : {item.grade}</li>
                ))
            }
        </ol>
        </>
    )
}
export default OrderObject