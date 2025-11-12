import React, {useState, useEffect} from 'react';
import Box from '@mui/material/Box';
import Stack from '@mui/material/Stack';


export interface Contact {
    id: string;
    name: string;
    email: string;
}

interface ContactFormData {
    name: string;
    email: string;
}

const ContactFormComponent: React.FC<{
    contact?: Contact;
    onSubmit: (data: ContactFormData) => void;
    onCancel: () => void;
}> = ({ contact, onSubmit, onCancel }) => {
    const [formData, setFormData] = useState<ContactFormData>({
        name: contact?.name || '',
        email: contact?.email || ''
    });
    const [errors, setErrors] = useState<Partial<ContactFormData>>({});

    const validateForm = (): boolean => {
        const newErrors: Partial<ContactFormData> = {};

        if (formData.name.length === 0) {
            newErrors.name = 'Name is required';
        }
        if (formData.email.length === 0) {
            newErrors.email = 'Email is required';
        }

        setErrors(newErrors);
        return Object.keys(newErrors).length === 0;
    };
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (validateForm()) {
            onSubmit(formData);
        }
    };
    const handleChange = (field: keyof ContactFormData, value: string) => {
        setFormData(prev => ({ ...prev, [field]: value }));
        if (errors[field]) {
            setErrors(prev => ({ ...prev, [field]: undefined }));
        }
    };

    return (
        <div onSubmit={handleSubmit} className="bg-white p-6 rounded-lg shadow-md">
            <div className="space-y-4">
                <label className="block text-sm font-medium text-gray-700 mg-1">
                    Name
                </label>
                <input type="text"
                       value={formData.name}
                       onChange={(e) => handleChange('name', e.target.value)}
                        className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
                       placeholder="Enter full name"/>
                {errors.name && <p className="text-red-500 text-sm mt-1">{errors.name}</p>}
            </div>
            <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                    E-mail
                </label>
                <input type="text"
                       value={formData.email}
                       onChange={(e) => handleChange('email', e.target.value)}
                       className={`w-full px-3 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
                       placeholder="Enter email address"/>
                {errors.email && <p className="text-red-500 text-sm mt-1">{errors.email}</p>}
            </div>

            <div className="flex gap-3 mt-6">
                <button 
                    type="button"
                    onClick={handleSubmit}
                    >
                        {contact ? 'Update' : 'Add'} Contact
                </button>
                <button
                    type="button"
                    onClick={onCancel}>
                        Cancel
                    </button>
            </div>
        </div>
    )
};

const ContactCard: React.FC<{
    contact: Contact;
    onEdit: (contact: Contact) => void;
    onDelete: (id: string) => void;
}> = ({ contact, onEdit, onDelete }) => {
    return (
        <div className="contact-container">
            <div className="contact-info">
            <ul>
                <li>{contact.name}</li>
                <li>{contact.email}</li>
            </ul>
            </div>
            <div className="contact-actions">
                <button
                    onClick={() => onEdit(contact)}>Edit</button>
                <button
                    onClick={() => onDelete(contact.id)}>Edit</button>
            </div>
        </div>
    )
};

const ContactBook: React.FC = () => {
    const [contacts, setContacts] = useState<Contact[]>([]);
    const [searchTerm, setSearchTerm] = useState('');
    const [showForm, setShowForm] = useState(false);
    const [editingContact, setEditingContact] = useState<Contact | null>(null);

    useEffect(() => {
        const savedContacts = localStorage.getItem('contacts');
        if (savedContacts) {
            setContacts(JSON.parse(savedContacts));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('contacts', JSON.stringify(contacts));
    }, [contacts]);

    const filteredContacts = contacts.filter(contact =>
        contact.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        contact.email.toLowerCase().includes(searchTerm.toLowerCase())
    );
    const handleAddContact = (data: ContactFormData) => {
        const newContact: Contact = {
            id: Date.now().toString(),
            ...data
        };
        setContacts(prev => [...prev, newContact]);
        setShowForm(false);
    };

    const handleUpdateContact = (data: ContactFormData) => {
        if (editingContact) {
            setContacts(prev =>
                prev.map(contact =>
                    contact.id === editingContact.id ?
                    {...contact, ...data} : contact
                )
            );
            setEditingContact(null);
            setShowForm(false);
        }
    };
    const handleDeleteContact = (id: string) => {
        setContacts(prev => prev.filter(contact => contact.id !== id))
    };
    const handleEditContact = (contact: Contact) => {
        setEditingContact(contact);
        setShowForm(true);
    };
    const handleCancelForm = () => {
        setShowForm(false);
        setEditingContact(null);
    };
    const ContactBookContainer: React.CSSProperties = {
        width: '100%',
        maxWidth: '42.0rem',
        height: 'calc(100% - 4.0rem)',
        backgroundColor: 'white',
        display: 'flex',
        flexDirection: 'column',
        margin: 'auto',
        borderRadius: '0.5rem',
    }
    return (
        <Box sx={ContactBookContainer}>
            <Box>
                <h1>Event Information</h1>
            </Box>
            {showForm ? (
                <div className="mb-8">
                    <ContactFormComponent contact={editingContact || undefined}
                                 onSubmit={editingContact ? handleUpdateContact : handleAddContact}
                                 onCancel={handleCancelForm}/>
                </div>
            ) : (
            <Stack>
                <Stack direction="row" spacing={2} sx={{margin: 'auto'}}>
                    <input type="text"
                        placeholder="Search contacts..."
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <button
                        onClick={() => setShowForm(true)}>Add contact
                    </button>
                </Stack>
                {filteredContacts.length === 0 ? (
                    <div className="text-center py-12">
                        <p className="text-gray-500 text-lg">
                            {contacts.length === 0 ? 'No contacts yet' : 'No contacts match your search'}
                        </p>
                    </div>
                ) : (
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                        {filteredContacts.map(contact => (
                            <ContactCard 
                                key={contact.id}
                                contact={contact}
                                onEdit={handleEditContact}
                                onDelete={handleDeleteContact}
                            />
                        ))}
                    </div>
                )}
            </Stack>
            )}
        </Box>
    );
};

export default ContactBook;

/*
        <div className="max-w-4xl mx-auto p-6 bg-gray-50 min-h-screen">
            <div className="mb-8">
                <h1 className="text-3xl font-bold text-gray-900 mb-2">Contact Book</h1>
            </div>
            {showForm ? (
                <div className="mb-8">
                    <ContactFormComponent contact={editingContact || undefined}
                                 onSubmit={editingContact ? handleUpdateContact : handleAddContact}
                                 onCancel={handleCancelForm}/>
                </div>
            ) : (
                <div className="mb-8">
                    <div className="flex flex-col sm:flex-row gap-4 mb-6">
                        <input type="text"
                            placeholder="Search contacts..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                        />
                        <button
                            onClick={() => setShowForm(true)}>Add contact
                        </button>
                    </div>
                    <div className="text-sm text-gray-600 mb-4">
                        {filteredContacts.length} of {contacts.length} contacts
                        {searchTerm && ` matching "${searchTerm}"`}
                    </div>

                    {filteredContacts.length === 0 ? (
                        <div className="text-center py-12">
                            <p className="text-gray-500 text-lg">
                                {contacts.length === 0 ? 'No contacts yet' : 'No contacts match your search'}
                            </p>
                        </div>
                    ) : (
                        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                            {filteredContacts.map(contact => (
                                <ContactCard 
                                    key={contact.id}
                                    contact={contact}
                                    onEdit={handleEditContact}
                                    onDelete={handleDeleteContact}
                                />
                            ))}
                        </div>
                    )}
                </div>
            )}
        </div>
*/