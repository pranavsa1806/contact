function ContactForm({
    name,
    setName,
    email,
    setEmail,
    phone,
    setPhone,
    editingId,
    loading,
    onSubmit
}) {
    return (
        <form onSubmit={onSubmit}>
            <h2>
                {editingId !== null ? "Edit Contact" : "Add New Contact"}
            </h2>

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
                {editingId !== null ? "Update Contact" : "Add Contact"}
            </button>
        </form>
    );
}

export default ContactForm;