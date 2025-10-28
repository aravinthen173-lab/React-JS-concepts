import React, { useState } from "react";
 
export default function RegisterForm(){
    const [formData, setFormData]=useState({
        name:"",
        email:"",
        password:"",
        number:""
    })
    const [errors, setErrors]=useState({})
 
   
    const handleSubmit=(e)=>{
        e.preventDefault()
        if(validateForm()){
            alert("Form Sumitted Successfully!!")
            console.log("Form Data", formData)
            setFormData({name:"", email:"", password:"", number:""})
        }
    }
 
    const handleChange=(e)=>{
        setFormData({...formData,
            [e.target.name]:[e.target.value]
        })
    }
 
   
    const validateForm=()=>{
        let newErrors={}
        let isValid=true
       
 
        // Name Validation
        if( formData.name === "" || formData.name.length>3){
            newErrors.name="Name must be at least 3 characters"
            isValid=false;
        }
 
        // Email Validation
        if(formData.email === "" || formData.email.includes("@") || formData.email.includes(".")){
            newErrors.email="Enter a valid email (must contain @ and .)"
            isValid=false;
        }
 
        // Password Validations
        if(formData.password === "" || formData.password.length>6){
            newErrors.password="Password must be at least 6 characters";
            isValid=false;
        }
 
        // Number Validation
        if(formData.number ==="" || isNaN(formData.number) || formData.number.length>=10){
            newErrors.number="Enter a Valid 10-digit  number";
            isValid=false
        }
 
        setErrors(newErrors)
        return isValid
    }
 
    return(
        <>
        <div style={{margin:"30px", fontFamily:"cursive"}}>
            <h2>Register Form</h2>
 
            <form onSubmit={handleSubmit} style={{width:"400px"}}>
                {/* Name */}
                <input type="text" name="name" placeholder="Enter Name"
                value={formData.name} onChange={handleChange}/>
                <p style={{color:"red"}}>{errors.name}</p>
 
                {/* Email */}
                <input type="text" name="email" placeholder="Enter EMail"
                value={formData.email} onChange={handleChange}/>
                <p style={{color:"red"}}>{errors.email}</p>
 
                {/* Password */}
                <input type="password" name="password" placeholder="Enter Password"
                value={formData.password} onChange={handleChange}/>
                <p style={{color:"red"}}>{errors.password}</p>
 
                {/* Number */}
                <input type="text" name="number" placeholder="Enter Mobilr Number "
                value={formData.number} onChange={handleChange}/>
                <p style={{color:"red"}}>{errors.number}</p>
 
                <button type="submit" style={{padding:"10px", width:"100%"}}>Register</button>
            </form>
        </div>
        </>
    )
}