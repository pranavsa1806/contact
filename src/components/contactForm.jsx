import { useRef } from 'react';

function ContactForm() {

    const nameRef = useRef(null);
    const emailRef = useRef(null);

    return (
        <div>
            <h2>Add Contact</h2>

            <input
                ref={nameRef}
                type="text"
                placeholder="Enter your name"
            />

            <button onClick={() => nameRef.current.focus()}>
                Focus Name
            </button>

            <br /><br />

            <input
                ref={emailRef}
                type="email"
                placeholder="Enter your email"
            />

            <button onClick={() => emailRef.current.focus()}>
                Focus Email
            </button>
        </div>
    );
}

export default ContactForm;