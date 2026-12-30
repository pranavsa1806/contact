import ContactItem from './ContactItem';

function ContactList({
    contacts,
    editingId,
    loading,
    onEdit,
    onDelete
}) {
    return (
        <ol className="contact-list" aria-label="Contacts">
            {contacts.map((contact, index) => (
                <ContactItem
                    key={contact.id}
                    contact={contact}
                    index={index}
                    isEditing={contact.id === editingId}
                    loading={loading}
                    onEdit={onEdit}
                    onDelete={onDelete}
                />
            ))}
        </ol>
    );
}

export default ContactList;
