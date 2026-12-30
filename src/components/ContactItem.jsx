function ContactItem({ contact, onEdit }) {
    return (
        <div>
            <h3>{contact.name}</h3>
            <p>{contact.email}</p>
            <p>{contact.phone}</p>

            <button onClick={() => onEdit(contact)}>
                Edit
            </button>
        </div>
    );
}

export default ContactItem;