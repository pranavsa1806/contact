import ContactItem from './ContactItem';

function ContactList({ contacts, onEdit }) {
    return (
        <div>
            <h2>Contact List</h2>

            {contacts.map((contact) => (
                <ContactItem
                    key={contact.id}
                    contact={contact}
                    onEdit={onEdit}
                />
            ))}
        </div>
    );
}

export default ContactList;