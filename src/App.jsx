
import { useState } from 'react';

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {

    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");

    // GET 
    async function getContacts() {

        try {
            setLoading(true);
            setError("");

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Failed to fetch contacts");
            }

            const data = await response.json();

            setContacts(data);

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    }

    // POST
    async function handleSubmit(event) {

        event.preventDefault();

        try {
            setLoading(true);
            setError("");

            const newContact = {
                name: name,
                email: email,
                phone: phone
            };

            const response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(newContact)
            });

            if (!response.ok) {
                throw new Error("Failed to add contact");
            }

            const data = await response.json();

            setContacts((previousContacts) => [
                ...previousContacts,
                data
            ]);

            console.log("Contact Added:", data);

            
            setName("");
            setEmail("");
            setPhone("");

        } catch (error) {
            setError(error.message);

        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <h1>Contact Management App</h1>

            <button onClick={getContacts} disabled={loading}>
                Load Contacts
            </button>

            <form onSubmit={handleSubmit}>
                <h2>Add New Contact</h2>

                <input
                    type="text"
                    placeholder="Enter Name"
                    value={name}
                    onChange={(event) => setName(event.target.value)}
                    required
                />

                <input
                    type="email"
                    placeholder="Enter Email"
                    value={email}
                    onChange={(event) => setEmail(event.target.value)}
                    required
                />

                <input
                    type="text"
                    placeholder="Enter Phone"
                    value={phone}
                    onChange={(event) => setPhone(event.target.value)}
                    required
                />

                <button type="submit" disabled={loading}>
                    Add Contact
                </button>
            </form>

            {loading && <p>Processing request...</p>}

            {error && <p>{error}</p>}

            <div>
                <h2>Contact List</h2>

                {contacts.map((contact) => (
                    <div key={contact.id}>
                        <h3>{contact.name}</h3>
                        <p>{contact.email}</p>
                        <p>{contact.phone}</p>
                    </div>
                ))}
            </div>

        </div>
    );
}

export default App;
