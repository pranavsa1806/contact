
const API_URL = "https://jsonplaceholder.typicode.com/users";

// GET - Retrieve contacts
async function getContacts() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch contacts");
        }

        const data = await response.json();
        console.log("Contacts received:", data);

    } catch (error) {
        console.log("GET Error:", error.message);
    }
}

// POST - Add a new contact
async function addContact() {
    try {
        const newContact = {
            name: "Pranav",
            email: "pranav@gmail.com",
            phone: "9876543210"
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
        console.log("Contact added:", data);

    } catch (error) {
        console.log("POST Error:", error.message);
    }
}

// PUT - Update an existing contact
async function updateContact() {
    try {
        const updatedContact = {
            name: "Pranav",
            email: "pranav123@gmail.com",
            phone: "9876543210"
        };

        const response = await fetch(`${API_URL}/1`, {
            method: "PUT",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(updatedContact)
        });

        if (!response.ok) {
            throw new Error("Failed to update contact");
        }

        const data = await response.json();
        console.log("Contact updated:", data);

    } catch (error) {
        console.log("PUT Error:", error.message);
    }
}

// DELETE - Remove an existing contact
async function deleteContact() {
    try {
        const response = await fetch(`${API_URL}/1`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete contact");
        }

        console.log("Contact deleted successfully!");

    } catch (error) {
        console.log("DELETE Error:", error.message);
    }
}


getContacts();
// addContact();
// updateContact();
// deleteContact();
