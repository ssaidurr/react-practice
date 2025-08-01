const ContactForm = () => {
    const postFormData = (event) =>{
        event.preventDefault();
        alert('Form Submit')
    }
    return (
        <div>
            <form onSubmit={postFormData}>
                <input placeholder="name"/>
                <button>Submit</button>
            </form>
        </div>
    );
};

export default ContactForm;