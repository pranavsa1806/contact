
import { useState } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';

const API_URL = "https://jsonplaceholder.typicode.com/users";

function App() {

    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [editingId, setEditingId] = useState(null);

    // GET - Retrieve contacts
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

    // POST - Add a new contact
    async function handleSubmit(event) {
    event.preventDefault();

    try {
        setLoading(true);
        setError("");

        const contactData = {
            name: name,
            email: email,
            phone: phone
        };

        let response;

        if (editingId !== null) {

            // PUT - Update existing contact
            response = await fetch(`${API_URL}/${editingId}`, {
                method: "PUT",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contactData)
            });

        } else {

            // POST - Add new contact
            response = await fetch(API_URL, {
                method: "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(contactData)
            });
        }

        if (!response.ok) {
            throw new Error("Failed to save contact");
        }

        const data = await response.json();

        if (editingId !== null) {

            // Update the existing contact in React state
            setContacts((previousContacts) =>
                previousContacts.map((contact) =>
                    contact.id === editingId ? data : contact
                )
            );

        } else {

            // Add the new contact to React state
            setContacts((previousContacts) => [
                ...previousContacts,
                data
            ]);
        }

        // Clear form after submission
        setName("");
        setEmail("");
        setPhone("");
        setEditingId(null);

    } catch (error) {
        setError(error.message);

    } finally {
        setLoading(false);
    }
}

    // Edit - Load selected contact into form
    function handleEdit(contact) {
        setEditingId(contact.id);
        setName(contact.name);
        setEmail(contact.email);
        setPhone(contact.phone);
    }

    function handleAddNew() {
    setEditingId(null);
    setName("");
    setEmail("");
    setPhone("");
}

async function handleDelete(id) {
    try {
        setLoading(true);
        setError("");

        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete contact");
        }

        setContacts((previousContacts) =>
            previousContacts.filter((contact) => contact.id !== id)
        );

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

            <button onClick={handleAddNew}>
    Add New Contact
</button>

            {/* Reusable Contact Form */}
            <ContactForm
                name={name}
                setName={setName}
                email={email}
                setEmail={setEmail}
                phone={phone}
                setPhone={setPhone}
                editingId={editingId}
                loading={loading}
                onSubmit={handleSubmit}
            />

            {loading && <p>Processing request...</p>}

            {error && <p>{error}</p>}

<ContactList
    contacts={contacts}
    onEdit={handleEdit}
    onDelete={handleDelete}
/>

    </div>
    );
}

export default App;
