import React from "react";

function ObjectCSS(){

    const heading={
        color:"green",
        backgroundColor:"yellow",
        padding:"20px"
    }

    const para={
        color:"white",
        backgroundColor:"orange",
        padding:"20px"
    }
    return(
        <>
        <h1 style={heading}>hello studunts</h1>
        <p style={para}>welcome to our class</p>
        </>
    )
}

export default ObjectCSS