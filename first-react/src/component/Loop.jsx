const Loop = () => {
    let city = ['Dhaka','London','Dubai','Kolkata','London']
    return (
        <div>
            <ul>
                {city.map((item,i)=>{
                    return <li key={i.toString()}>{item}</li>
                    }
                )}
            </ul>
        </div>
    );
};

export default Loop;