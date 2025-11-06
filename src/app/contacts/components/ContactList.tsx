"use client";
import { useState } from "react";
import { Contact } from "@/types/contact";
import { useContacts } from "@/hooks/useContacts";
import ContactModal from "./ContactModal";
import DeleteButton from "./DeleteButton";

export default function ContactList() {
    const { data, loading, error, reload, setData } = useContacts();
    const [editing, setEditing] = useState<Contact | null>(null);

    if (loading) return <p className="text-center mt-12 text-gray-400">Loading contacts...</p>;
    if (error) return <p className="text-center text-red-400">{error}</p>;

    const handleUpdate = async (updated: Contact) => {
        await fetch("/api/contacts", {
            method: "PUT",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify(updated),
        });
        setData(prev => prev.map(c => (c.id === updated.id ? updated : c)));
        setEditing(null);
    };

    return (
        <section className="max-w-4xl mx-auto mt-10 bg-[#1C1C1C] rounded-xl shadow-lg overflow-hidden p-6 border border-gray-800">
            <div className="flex items-center justify-between mb-6">
                <h1 className="text-2xl font-semibold text-white">Contacts</h1>
                <button
                    onClick={reload}
                    className="text-sm px-4 py-1 bg-gray-700 hover:bg-gray-600 text-white rounded"
                >
                    Refresh
                </button>
            </div>

            {!data.length ? (
                <p className="text-center text-gray-500">No contacts found.</p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="min-w-full text-left text-sm text-gray-300">
                        <thead>
                            <tr className="border-b border-gray-700 bg-[#2B2B2B]">
                                <th className="py-3 px-4 font-medium text-gray-400">Name</th>
                                <th className="px-4 font-medium text-gray-400">Email</th>
                                <th className="px-4 font-medium text-gray-400">Role</th>
                                <th className="px-4 text-right"></th>
                            </tr>
                        </thead>
                        <tbody>
                            {data.map(contact => (
                                <tr
                                    key={contact.id}
                                    className="border-b border-gray-800 hover:bg-[#242424] transition"
                                >
                                    <td className="py-3 px-4">{contact.name}</td>
                                    <td className="px-4 text-gray-400">{contact.email}</td>
                                    <td className="px-4 text-gray-400">{contact.role}</td>
                                    <td className="px-4 text-right">
                                        <button
                                            onClick={() => setEditing(contact)}
                                            className="text-blue-400 hover:text-blue-300 mr-3"
                                        >
                                            Edit
                                        </button>
                                        <DeleteButton id={contact.id} reload={reload} />
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}

            {editing && (
                <ContactModal
                    contact={editing}
                    onClose={() => setEditing(null)}
                    onSave={handleUpdate}
                />
            )}
        </section>
    );
}