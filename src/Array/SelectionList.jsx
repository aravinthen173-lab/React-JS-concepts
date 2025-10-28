import React,{useState} from "react";

function SelectionList(){
        const[values,setValues]=useState(["one","two","three","four","five","six"])
        return(
            <>
            <h1>list of items (selection form)</h1>
            <select>
                {
                    values.map((item,keyvalue)=>(
                        <option key={keyvalue}>{item}</option>
                    ))
                }
            </select>
            </>
        )
}

export default SelectionList