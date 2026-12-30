import {
    ArrowRightIcon,
    CheckIcon,
    EditIcon,
    PlusIcon,
    SpinnerIcon
} from './Icons';

function ContactForm({
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    editingId,
    loading,
    saving,
    onSubmit,
    onCancel
}) {
    const isEditing = editingId !== null;

    return (
        <form className="form-card" onSubmit={onSubmit}>
            <div className="form-head">
                <div>
                    <p className="eyebrow">
                        {isEditing ? "Editing entry" : "New entry"}
                    </p>
                    <h2 className="form-title">
                        {isEditing ? "Edit contact" : "Add a contact"}
                    </h2>
                    <p className="form-sub">
                        {isEditing
                            ? "Update the details, then save your changes."
                            : "Fill in the details below to add someone new."}
                    </p>
                </div>

                <span
                    className={`form-mark${isEditing ? " is-editing" : ""}`}
                    aria-hidden="true"
                >
                    {isEditing ? <EditIcon /> : <PlusIcon />}
                </span>
            </div>

            <div className="form-fields">
                <div className="field">
                    <label className="field-label" htmlFor="contact-name">
                        Name
                    </label>
                    <input
                        id="contact-name"
                        className="field-input"
                        type="text"
                        placeholder="e.g. Maya Patel"
                        value={name}
                        onChange={(event) => setName(event.target.value)}
                        autoComplete="name"
                        required
                    />
                </div>

                <div className="field">
                    <label className="field-label" htmlFor="contact-email">
                        Email
                    </label>
                    <input
                        id="contact-email"
                        className="field-input"
                        type="email"
                        placeholder="maya@example.com"
                        value={email}
                        onChange={(event) => setEmail(event.target.value)}
                        autoComplete="email"
                        required
                    />
                </div>

                <div className="field">
                    <label className="field-label" htmlFor="contact-phone">
                        Phone
                    </label>
                    <input
                        id="contact-phone"
                        className="field-input"
                        type="tel"
                        placeholder="+1 555 010 2030"
                        value={phone}
                        onChange={(event) => setPhone(event.target.value)}
                        autoComplete="tel"
                        required
                    />
                </div>
            </div>

            <div className="form-actions">
                <button
                    type="submit"
                    className="btn btn-primary btn-submit"
                    disabled={loading}
                >
                    {saving ? (
                        <SpinnerIcon className="spin" />
                    ) : isEditing ? (
                        <CheckIcon />
                    ) : null}

                    <span>
                        {saving
                            ? "Saving…"
                            : isEditing
                                ? "Save changes"
                                : "Add contact"}
                    </span>

                    {!saving && !isEditing && (
                        <ArrowRightIcon className="btn-arrow" />
                    )}
                </button>

                {isEditing && (
                    <button
                        type="button"
                        className="btn btn-ghost"
                        onClick={onCancel}
                        disabled={loading}
                    >
                        Cancel
                    </button>
                )}
            </div>
        </form>
    );
}

export default ContactForm;
