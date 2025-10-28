import React from "react";

function Table(){

    const data =[

        {
            fname:"aravind",
            lname:"M S"
        },
        {
            fname:"bala",
            lname:"R"

        },
        {
            fname:"kumar",
            lname:"S"
        },
    ]

    return(
        <>
        <table>
            <thead>
                <tr>
                    <th>First Name</th>
                    <th>Last Name</th>
                </tr>
            </thead>
            <tbody>
                {
                    data.map((val,i)=>
                    <tr key={i}>
                         <td>{val.fname}</td>
                         <td>{val.lname}</td>
                    </tr>
                    )
                }
            </tbody>
        </table>   
        </>
    )
}

export default Table