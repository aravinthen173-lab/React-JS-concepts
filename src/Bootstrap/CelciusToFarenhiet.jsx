import React, { useState } from 'react';

function CelsiusToFahrenheit() {
  const [celsius, setCelsius] = useState(''); 
  const [fahrenheit, setFahrenheit] = useState(''); 

  const handleCelsiusChange = (event) => {
    const celsiusValue = event.target.value; 
    setCelsius(celsiusValue);

    if (celsiusValue !== '') { 
      
      const fahrenheitValue = (parseFloat(celsiusValue) * 9/5) + 32; 
     
      setFahrenheit(fahrenheitValue.toFixed(2)); 
    } else {
      setFahrenheit(''); 
    }
  };

  return (
    <>
    <div className='d-flex justify-content-center'>
    <div className='container rounded  m-5 bg-dark text-center w-25'>
      <label className='text-white mt-3 fs-1 fw-bold'>
        Enter Celsius:
        <input  className='form-control mt-4'
          type="number" 
          value={celsius} 
          onChange={handleCelsiusChange} 
        />
      </label>
      <p className='mt-4 fs-3 fw-bold text-light'>Fahrenheit: {fahrenheit}</p> 
    </div>
    </div>
    </>
  );
}

export default CelsiusToFahrenheit; 