import React, { useState } from 'react';

function EMI() {
  const [principal, setPrincipal] = useState('');
  const [interestRate, setInterestRate] = useState('');
  const [tenure, setTenure] = useState('');
  const [emi, setEmi] = useState(null);

  const calculateEmi = () => {
    const P = parseFloat(principal);
    const R = parseFloat(interestRate) / 12 / 100; // Monthly interest rate
    const N = parseFloat(tenure) * 12; // Loan tenure in months

    if (P > 0 && R > 0 && N > 0) {
      const calculatedEmi = (P * R * Math.pow(1 + R, N)) / (Math.pow(1 + R, N) - 1);
      setEmi(calculatedEmi.toFixed(2));
    } else {
      setEmi("");
    }
  };

  return (
    <div className='d-flex justify-content-center align-items-center vh-100'>
    <div className='card p-4 shadow-lg rounded-4' style={{width:"400px"}}>
      <h2 className='mb-4 text-center text-primary'>Home Loan EMI Calculator</h2>
      <div className='"mb-3 text-start' >
        <label className='form-label'>
          Loan Amount:</label>
          <input className='form-control mb-3'
            type="number"
            value={principal}
            onChange={(e) => setPrincipal(e.target.value)}
            placeholder="Enter loan amount"
          />
      </div>
      <div >
        <label className='mb-3 text-center'>
          Interest Rate (annual %):</label>
          <input className='form-control mb-3'
            type="number"
            value={interestRate}
            onChange={(e) => setInterestRate(e.target.value)}
            placeholder="Enter annual interest rate"
          />
     
      </div>
      <div>
        <label className='mb-3 text-center'>
          Loan Tenure (years):</label>
          <input className='form-control mb-3'
            type="number"
            value={tenure}
            onChange={(e) => setTenure(e.target.value)}
            placeholder="Enter loan tenure in years"
          />
       
      </div>
      <button className='btn btn-primary w-100 rounded-pill' onClick={calculateEmi}>Calculate EMI</button>

      {emi !== null && (
        <h3 className='text-center fs-5 fw-bold text-primary mt-3'>Your Monthly EMI: ₹ {emi}</h3>
      )}
    </div>
    </div>
  );
} 

export default EMI;