import React, { useEffect, useState } from 'react';

const Useffect = () => {
    let [data,setData] = useState();

    useEffect(()=>{
        fetch('https://dummyjson.com/products/1')
        .then(res=>res.json())
        .then(json=>setData(json))
    },[])

    let [data1,setData1] = useState();
    useEffect(()=>{
        (async()=>{
            let response = await fetch('https://dummyjson.com/products/1')
            let json = await response.json();
            setData1(json)
        })()
    },[])
    
    return (
        <div>
            {/* useeffect fetch data */}
            {JSON.stringify(data)}
            <br/>
            <h1>Async Fetch Data</h1>
            {JSON.stringify(data1)}


        </div>
    );
};

export default Useffect;