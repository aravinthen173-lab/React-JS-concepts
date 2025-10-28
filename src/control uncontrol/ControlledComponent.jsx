import React, { useState } from "react";

export default function ControlledComponent(){
    const [name, setName]=useState("")

    const handelChange=(e)=>{
        setName(e.target.value)
    }

    const handleSubmit=(e)=>{
        e.preventDefault()
        alert(`Submitted Name : ${name}`)
    }

    return(
        <>
        <div>
            <h2>Controlled Component</h2>

            <form onSubmit={handleSubmit}>
                <input type="text" value={name} onChange={handelChange} 
                placeholder="Enter your Name"/>
                <button type="submit">Submit</button>
            </form>

            <p> Typed Value : <b>{name}</b></p>
        </div>
        </>
    )
}