import { useEffect, useRef, useState } from 'react';
import ContactForm from './components/ContactForm';
import ContactList from './components/ContactList';
import {
    AlertIcon,
    AsteriskIcon,
    BookIcon,
    CloseIcon,
    PlusIcon,
    RefreshIcon,
    SearchIcon
} from './components/Icons';
import './App.css';

const API_URL = "https://jsonplaceholder.typicode.com/users";
const SKELETON_ROWS = [0, 1, 2, 3];

function App() {
    const [contacts, setContacts] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState("");
    const [loadError, setLoadError] = useState("");
    const [query, setQuery] = useState("");
    const formRef = useRef(null);

    const [name, setName] = useState("");
    const [email, setEmail] = useState("");
    const [phone, setPhone] = useState("");
    const [editingId, setEditingId] = useState(null);

    // GET - Retrieve contacts
    async function getContacts() {
        try {
            setLoading(true);
            setError("");
            setLoadError("");

            const response = await fetch(API_URL);

            if (!response.ok) {
                throw new Error("Failed to fetch contacts");
            }

            const data = await response.json();
            setContacts(data);
        } catch (error) {
            setLoadError(error.message);
        } finally {
            setLoading(false);
        }
    }

    // Load the directory when the app opens
    useEffect(() => {
        const controller = new AbortController();

        async function loadInitialContacts() {
            try {
                const response = await fetch(API_URL, {
                    signal: controller.signal
                });

                if (!response.ok) {
                    throw new Error("Failed to fetch contacts");
                }

                const data = await response.json();
                setContacts(data);
            } catch (error) {
                if (error.name !== "AbortError") {
                    setLoadError(error.message);
                }
            } finally {
                if (!controller.signal.aborted) {
                    setLoading(false);
                }
            }
        }

        loadInitialContacts();

        return () => controller.abort();
    }, []);

    function resetForm() {
        setEditingId(null);
        setName("");
        setEmail("");
        setPhone("");
    }

    // Bring the form into view (matters on stacked mobile layouts) and focus it
    function revealForm() {
        const panel = formRef.current;
        if (!panel) return;

        const reduceMotion = window.matchMedia?.(
            "(prefers-reduced-motion: reduce)"
        ).matches;

        panel.scrollIntoView({
            behavior: reduceMotion ? "auto" : "smooth",
            block: "nearest"
        });

        panel
            .querySelector(".field-input")
            ?.focus({ preventScroll: true });
    }

    // POST / PUT - Add a new contact or update an existing one
    async function handleSubmit(event) {
        event.preventDefault();

        try {
            setLoading(true);
            setSaving(true);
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
                        contact.id === editingId
                            ? { ...contact, ...data, id: contact.id }
                            : contact
                    )
                );
            } else {
                // Add the new contact to React state
                setContacts((previousContacts) => [
                    ...previousContacts,
                    data
                ]);

                // Make sure the freshly added contact is visible
                setQuery("");
            }

            // Clear form after submission
            resetForm();
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
            setSaving(false);
        }
    }

    // Edit - Load selected contact into form
    function handleEdit(contact) {
        setEditingId(contact.id);
        setName(contact.name);
        setEmail(contact.email);
        setPhone(contact.phone);
        revealForm();
    }

    function handleAddNew() {
        resetForm();
        revealForm();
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

            // Don't leave a deleted contact sitting in the edit form
            if (editingId === id) {
                resetForm();
            }
        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    const trimmedQuery = query.trim().toLowerCase();
    const filteredContacts = trimmedQuery
        ? contacts.filter((contact) =>
            [contact.name, contact.email, contact.phone].some((value) =>
                String(value ?? "").toLowerCase().includes(trimmedQuery)
            )
        )
        : contacts;

    const showSkeleton = loading && contacts.length === 0;
    const showLoadError = !loading && loadError && contacts.length === 0;
    const showEmpty = !loading && !loadError && contacts.length === 0;
    const showNoResults =
        !loading &&
        contacts.length > 0 &&
        trimmedQuery !== "" &&
        filteredContacts.length === 0;

    const entryWord = contacts.length === 1 ? "entry" : "entries";
    let countLabel = `${contacts.length} ${entryWord}`;

    if (showSkeleton) {
        countLabel = "Loading directory…";
    } else if (trimmedQuery) {
        countLabel = `Showing ${filteredContacts.length} of ${contacts.length} ${entryWord}`;
    }

    return (
        <div className="app">
            <header className="masthead">
                <div className="masthead-inner">
                    <div className="topbar">
                        <div className="brand">
                            <span className="brand-mark">
                                <AsteriskIcon />
                            </span>
                            <span>Address Book</span>
                        </div>

                        <div className="topbar-status" role="status">
                            <span
                                className={`status-dot${loading ? " is-busy" : ""}`}
                            />
                            {loading
                                ? "Syncing"
                                : `${contacts.length} ${entryWord}`}
                        </div>
                    </div>

                    <div className="hero">
                        <h1 className="hero-title">
                            Contacts, <em>in order.</em>
                        </h1>
                        <p className="hero-note">
                            Names, emails and numbers, kept in one tidy place.
                        </p>
                    </div>
                </div>
            </header>

            <main className="workspace">
                <div className="workspace-grid">
                    <section
                        className="directory"
                        aria-labelledby="directory-title"
                        aria-busy={loading}
                    >
                        <div className="directory-head">
                            <div className="directory-title-group">
                                <p className="eyebrow">All contacts</p>
                                <h2
                                    className="directory-title"
                                    id="directory-title"
                                >
                                    Directory
                                </h2>
                                <p className="directory-count">{countLabel}</p>
                            </div>

                            <div className="directory-actions">
                                <button
                                    type="button"
                                    className="btn btn-ghost btn-sm btn-icon"
                                    onClick={getContacts}
                                    disabled={loading}
                                    aria-label="Reload contacts"
                                    title="Reload contacts"
                                >
                                    <RefreshIcon
                                        className={loading ? "spin" : ""}
                                    />
                                </button>

                                <button
                                    type="button"
                                    className="btn btn-primary btn-sm"
                                    onClick={handleAddNew}
                                    aria-label="Add a new contact"
                                    title="Add a new contact"
                                >
                                    <PlusIcon />
                                    Add
                                </button>
                            </div>
                        </div>

                        <div className="search" role="search">
                            <SearchIcon className="search-icon" />
                            <input
                                className="search-input"
                                type="text"
                                placeholder="Search contacts…"
                                value={query}
                                onChange={(event) => setQuery(event.target.value)}
                                aria-label="Search contacts by name, email or phone"
                                autoComplete="off"
                                spellCheck="false"
                            />
                            {query !== "" && (
                                <button
                                    type="button"
                                    className="search-clear"
                                    onClick={() => setQuery("")}
                                    aria-label="Clear search"
                                    title="Clear search"
                                >
                                    <CloseIcon />
                                </button>
                            )}
                        </div>

                        {error && (
                            <div className="notice" role="alert">
                                <AlertIcon className="notice-icon" />
                                <p className="notice-text">{error}</p>
                                <button
                                    type="button"
                                    className="notice-dismiss"
                                    onClick={() => setError("")}
                                    aria-label="Dismiss message"
                                >
                                    <CloseIcon />
                                </button>
                            </div>
                        )}

                        {showSkeleton ? (
                            <div className="skeleton-list" aria-hidden="true">
                                {SKELETON_ROWS.map((row) => (
                                    <div className="skeleton-row" key={row}>
                                        <span className="sk sk-index" />
                                        <span className="sk sk-avatar" />
                                        <span className="skeleton-lines">
                                            <span className="sk sk-line sk-name" />
                                            <span className="sk sk-line sk-mid" />
                                            <span className="sk sk-line sk-short" />
                                        </span>
                                    </div>
                                ))}
                            </div>
                        ) : showLoadError ? (
                            <div className="state">
                                <span className="state-icon" aria-hidden="true">
                                    <AlertIcon />
                                </span>
                                <h3 className="state-title">
                                    Couldn’t load the directory
                                </h3>
                                <p className="state-text">
                                    {loadError}. Check your connection and try
                                    again.
                                </p>
                                <button
                                    type="button"
                                    className="btn btn-primary btn-sm"
                                    onClick={getContacts}
                                >
                                    <RefreshIcon />
                                    Try again
                                </button>
                            </div>
                        ) : showEmpty ? (
                            <div className="state">
                                <span className="state-icon" aria-hidden="true">
                                    <BookIcon />
                                </span>
                                <h3 className="state-title">No contacts yet</h3>
                                <p className="state-text">
                                    Load the sample directory, or add your first
                                    contact with the form.
                                </p>
                                <button
                                    type="button"
                                    className="btn btn-primary btn-sm"
                                    onClick={getContacts}
                                >
                                    <RefreshIcon />
                                    Load contacts
                                </button>
                            </div>
                        ) : showNoResults ? (
                            <div className="state">
                                <span className="state-icon" aria-hidden="true">
                                    <SearchIcon />
                                </span>
                                <h3 className="state-title">
                                    No matches for “{query.trim()}”
                                </h3>
                                <p className="state-text">
                                    Try a different name, email or phone
                                    number.
                                </p>
                                <button
                                    type="button"
                                    className="btn btn-primary btn-sm"
                                    onClick={() => setQuery("")}
                                >
                                    Clear search
                                </button>
                            </div>
                        ) : (
                            <ContactList
                                contacts={filteredContacts}
                                editingId={editingId}
                                loading={loading}
                                onEdit={handleEdit}
                                onDelete={handleDelete}
                            />
                        )}
                    </section>

                    <aside
                        className="form-panel"
                        ref={formRef}
                        aria-label="Contact form"
                    >
                        <ContactForm
                            name={name}
                            setName={setName}
                            email={email}
                            setEmail={setEmail}
                            phone={phone}
                            setPhone={setPhone}
                            editingId={editingId}
                            loading={loading}
                            saving={saving}
                            onSubmit={handleSubmit}
                            onCancel={handleAddNew}
                        />
                    </aside>
                </div>
            </main>
        </div>
    );
}

export default App;
