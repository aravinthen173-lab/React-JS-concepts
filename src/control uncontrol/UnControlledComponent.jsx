import React, { useRef } from "react";

// UnControlled Component - form inputs are controlled by th DOM itself, useRef() - current.value

export default function UnControlledComponent(){
    const inputRef=useRef() // reference to input element 

    const handleSubmit=(e)=>{
        e.preventDefault() 
        alert(`Submitted Name : ${inputRef.current.value}`)
    }

    return(
        <>
        <div>
            <h2>UnControlled Component</h2> 
            <form onSubmit={handleSubmit}> 
                <input type="text" ref={inputRef} placeholder="Enter your name"/>
                <button>Submit</button>
            </form>
        </div>
        </>
    )

}