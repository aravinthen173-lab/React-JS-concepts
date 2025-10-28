import React from "react";
import useCounter from "./CHcreation";

export default function CustomHook(){
    const {count, increment, decrement, reset}=useCounter()

    return(
        <>
        <h2>{count}</h2> 
        <label>
            <button onClick={increment}>Increment</button>
            <button onClick={reset}>Reset</button>
            <button onClick={decrement}>Decrement</button>
        </label>
        </>
    )

}
