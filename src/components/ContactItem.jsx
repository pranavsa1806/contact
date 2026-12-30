import { EditIcon, MailIcon, PhoneIcon, TrashIcon } from './Icons';

function getInitials(name) {
    const words = String(name || "")
        .trim()
        .split(/\s+/)
        .filter(Boolean);

    if (words.length === 0) {
        return "?";
    }

    const first = words[0][0];
    const last = words.length > 1 ? words[words.length - 1][0] : "";

    return `${first}${last}`.toUpperCase();
}

function ContactItem({
    contact,
    index,
    isEditing,
    loading,
    onEdit,
    onDelete
}) {
    const initials = getInitials(contact.name);
    const entryNumber = String(index + 1).padStart(2, "0");

    return (
        <li
            className={`contact-item${isEditing ? " is-editing" : ""}`}
            aria-current={isEditing ? "true" : undefined}
        >
            <span className="contact-index" aria-hidden="true">
                {entryNumber}
            </span>

            <span className="contact-avatar" aria-hidden="true">
                {initials}
            </span>

            <div className="contact-body">
                <h3 className="contact-name">{contact.name}</h3>

                <ul className="contact-meta">
                    <li>
                        <MailIcon />
                        <a href={`mailto:${contact.email}`}>{contact.email}</a>
                    </li>
                    <li>
                        <PhoneIcon />
                        <a href={`tel:${contact.phone}`}>{contact.phone}</a>
                    </li>
                </ul>
            </div>

            <div className="contact-actions">
                <button
                    type="button"
                    className="btn-row"
                    onClick={() => onEdit(contact)}
                    disabled={loading}
                    aria-label={`Edit ${contact.name}`}
                >
                    <EditIcon />
                    Edit
                </button>

                <button
                    type="button"
                    className="btn-row"
                    onClick={() => onDelete(contact.id)}
                    disabled={loading}
                    aria-label={`Delete ${contact.name}`}
                >
                    <TrashIcon />
                    Delete
                </button>
            </div>
        </li>
    );
}

export default ContactItem;
