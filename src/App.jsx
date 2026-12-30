
import { useState } from 'react';

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {

    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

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

    return (
        <div>
            <h1>Contact Management App</h1>

            <button onClick={getContacts}>
                Load Contacts
            </button>

            {loading && <p>Loading contacts...</p>}

            {error && <p>{error}</p>}

            <div>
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
