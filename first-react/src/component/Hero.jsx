const Hero = (props) => {
    return (
        <div>
            <h1>{props.item['name']}</h1>
            <p>{props.item['age']}</p>
            <p>{props.item['city']}</p>
            <button onClick={props.ChildButtonClick}>Submit</button>
            <br />
            <img src="https://rabbil.com/files/rabbilVai1.webp?v=1" />
        </div>
    );
};

export default Hero;