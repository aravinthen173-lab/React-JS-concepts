import React,{useState} from "react";

function DeletingArray(){
    const list = ["one", "two", "three", "four"];

     const[values,setValues]=useState(list)
    const deleteAll = () => {
    setValues([]); // Set array to empty
  };
    const restoreList = () => {
    setValues(list);// to restore the values
  };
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
            <p>
            <button onClick={deleteAll}>DELETE</button>
             <button onClick={restoreList}>RE STORE</button>
             </p>
            
            </>
        )
}

export default DeletingArray