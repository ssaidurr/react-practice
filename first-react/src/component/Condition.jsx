const LoginStatusBtn=(status)=>{
    if(status){
        return <button>LogOut</button>
    }else{
        return <button>LogIn</button>
    }
}

const Condition = () => {
    let marks = 90;
    const orderStatus = true;
    // switch (orderStatus) {
    //     case true:
    //         return <button>LogOut</button>
    //     case false:
    //         return <button>LogIn</button>
    //     default:
    //         return null;
    // }
    return (
        <div>
            {marks>80?<h1>Briliant Result</h1>:<h1>Average Result</h1>}

            {/* JSX Immediately invoked function */}
            {(()=>{
                if(marks>=80 && marks <100){
                    return <h1>A+</h1>
                }else if(marks>=70 && marks <80){
                    return <h1>A+</h1>
                }else if(marks>=60 && marks <70){
                    return <h1>A</h1>
                }else if(marks>=50 && marks <60){
                    return <h1>B</h1>
                }else if(marks>=40 && marks <50){
                    return <h1>C</h1>
                }else if(marks>=33 && marks <40){
                    return <h1>D</h1>
                }else{
                    return <h1>F</h1>
                }
            })()}

            <h1>Login Status</h1>
            {LoginStatusBtn(true)}
            {orderStatus && <button>LogOut</button>}

        </div>
    );

    
};

export default Condition;