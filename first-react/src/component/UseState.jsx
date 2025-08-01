import React, { useState } from 'react';

const UseState = () => {
    const [number,setNumber] = useState(0);

    const [myObj,setmyObj] = useState({
        key1:"Value 1",
        key2:"Value 2",
        key3:"Value 3"
    });

    const change=()=>{
        setmyObj(
            preObj=>({
                ...preObj,
                key1:"New Value 1",
                key2:"New Value 2",
                key3:"New Value 3",
            })
        )
    }

    return (
        <div>
            <h1>Number: {number}</h1>
            <button onClick={()=>setNumber(number+1)}>Click</button>
            <br/>
            <h1>{myObj.key1}</h1>
            <button onClick={change}>Submit</button>
        </div>
    );
};

export default UseState;