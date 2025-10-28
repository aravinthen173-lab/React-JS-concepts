import React, { useState } from "react";
import validator from 'validator'

function Password(){

    const [errorMessage, setErrorMessage] = useState('')

    const validate = (value) => {

        if (validator.isStrongPassword(value, {
            minLength: 8, minLowercase: 1,
            minUppercase: 1, minNumbers: 1, minSymbols: 1
        })) {
            setErrorMessage('')
        } else {
            setErrorMessage('NOTE: must contain min of 8 character includes number,symbols,uppercase')
        }
    }

    return (
        <>
        <div className="container w-50 mt-5 mb-5 rounded bg-secondary text-white text-center p-5">
            
                <h2 className="fs-3 text-center text-dark ">Checking Password</h2>
                <span className="text-dark fs-6">Enter Password: </span><input type="password" className="form-control-sm text-center mt-3 mb-3"
                    onChange={(e) => validate(e.target.value)}></input> <br />
                {errorMessage === '' ? null :
                    <span className="mt-5 text-danger fw-bold">{errorMessage}</span>}
            
        </div>
        </>
    );
}

export default Password