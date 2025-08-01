import React, { useState } from 'react';
import 'milligram/dist/milligram.css'


const Form = () => {
    let [FormObj,SetFormObj]=useState({fName:"",lName:"",city:"",gender:""})

    const InputOnChange = (property,value) =>{
        SetFormObj(prevObj=>({
            ...prevObj,
            [property]:value
        }))
    }

    const FromSubmit = (e) => {
        e.preventDefault();
        alert(JSON.stringify(FormObj))
    }

    return (
        <div className='container'>
            <form onSubmit={FromSubmit}>
                <input onChange={(e)=>{InputOnChange("fName",e.target.value)}} value={FormObj.fName} placeholder='First Name' /><br/>
                <input onChange={(e)=>{InputOnChange("lName",e.target.value)}} value={FormObj.lName} placeholder='Last Name' /><br/>
                <select onChange={(e)=>{InputOnChange("city",e.target.value)}} value={FormObj.city}>
                    <option value="">Choose City</option>
                    <option value="Dhaka">Dhaka</option>
                    <option value="Rangpur">Rangpur</option>
                </select>
                <br/>
                <input onChange={()=>{InputOnChange("gender","Male")}} checked={FormObj.gender ==="Male"} type='radio' name='gender' />Male
                <input onChange={()=>{InputOnChange("gender","Female")}} checked={FormObj.gender ==="Female"} type='radio' name='gender' />Female
                <br/>
                <button type='submit'>Submit</button>
            </form>
        </div>
    );
};

export default Form;