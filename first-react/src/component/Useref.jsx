import React, { useRef } from 'react';
import 'bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css'

const Useref = () => {

    let myHeadingLine=useRef();
    const change =()=>{
        // myHeadingLine.current.innerText="First Hook useRef Done!";
        myHeadingLine.current.innerHTML="<ul><li>First</li><li>Done</li></ul>";
    }

    let myimageChange=useRef();
    const imageChange=()=>{
        myimageChange.current.src = "https://placehold.co/600x400?text=Hello+World";
        myimageChange.current.setAttribute('height','300px');
        myimageChange.current.setAttribute('width','300px');
    }

    let firstname, lastname = useRef();
    const formSubmit = () =>{
        let fName = firstname.value;
        let lName = lastname.value;
        alert(fName+' '+lName);
    }

    let myTextLine=useRef();
    const textChange =()=>{
        myTextLine.current.classList.remove('text-success');
        myTextLine.current.classList.add('text-danger');
    }

    let numbers = useRef(0);
    let currentNumber = useRef();
    const numberChange = () =>{
        currentNumber.current.innerHTML=numbers.current++;
    }

    let ApiData = useRef(null);
    let apidatashow = useRef();

    const fetchData = async () =>{
        const response = await fetch('https://dummyjson.com/products')
        ApiData.current = await response.json();
    }
    const showData = () =>{
        apidatashow.current.innerText = JSON.stringify(ApiData.current);
    }

    return (
        <div>
            <h1 ref={myHeadingLine}></h1>
            <button onClick={change}>Submit</button>
            <br/>

            <img ref={myimageChange} src='https://placehold.co/600x400'/>
            <button onClick={imageChange}>Image Change</button>

            <br/>
            <input ref={(a)=>firstname=a} placeholder='first name'/>
            <input ref={(b)=>lastname=b} placeholder='last name'/>
            <button onClick={formSubmit}>Submit</button>

            <h1 className='text-success' ref={myTextLine}>Learning React is Fun!!</h1>
            <button onClick={textChange}>Text Color Submit</button>

            <br/>
            <h1 ref={currentNumber}>0</h1>
            <button onClick={numberChange}>Click Number Change</button>

            <br /><br />
            <p ref={apidatashow}></p>
            <button onClick={fetchData}>Call API</button>
            <button onClick={showData}>Show API</button>
        </div>
    );
};

export default Useref;