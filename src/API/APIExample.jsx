import React, { useEffect, useState } from "react";

export default function APIExample() {
    const [data, setData] = useState([])

    useEffect(() => {
        // fetch("https://jsonplaceholder.typicode.com/posts")
        fetch("https://jsonplaceholder.typicode.com/photos")
            .then((res) => res.json())
            .then((result) => setData(result))
            .catch((error) => console.log("Error : ", error))
    })

    return (
        <>
            <div>
                <h1>Posts</h1>
            {
                data.slice(0,5).map((item)=>(
                    <div key={item.id}>
                        <h4>{item.title}</h4>
                        <p>{item.body}</p>
                       
                     
                    </div>
                ))
            }

                {/* {data.slice(0, 5).map(photo => (
                    <div key={photo.id}>
                        <img src={photo.thumbnailUrl} alt={photo.title} />
                        <p>{photo.title}</p>
                    </div>
                ))} */}
            </div>
        </>
    )
}