"use client";
import { useState } from "react";
import { Contact } from "@/types/contact";

interface Props {
    contact: Contact;
    onClose: () => void;
    onSave: (contact: Contact) => Promise<void>;
}

export default function ContactModal({ contact, onClose, onSave }: Props) {
    const [form, setForm] = useState(contact);
    const [saving, setSaving] = useState(false);

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async () => {
        setSaving(true);
        await onSave(form);
        setSaving(false);
    };

    return (
        <div className="fixed inset-0 bg-black/70 flex items-center justify-center z-50">
            <div className="bg-[#1E1E1E] text-gray-100 p-6 rounded-lg shadow-lg w-96 border border-gray-700">
                <h2 className="text-lg font-semibold mb-4">Edit Contact</h2>

                <input
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Name"
                    className="w-full mb-3 p-2 border rounded"
                />
                <input
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    placeholder="Email"
                    className="w-full mb-3 p-2 border rounded"
                />
                <input
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    placeholder="Role"
                    className="w-full mb-3 p-2 border rounded"
                />

                <div className="flex justify-end gap-2">
                    <button className="px-3 py-1 bg-[red] rounded" onClick={onClose}>Cancel</button>
                    <button
                        onClick={handleSubmit}
                        disabled={saving}
                        className="px-3 py-1 bg-blue-600 text-white rounded disabled:opacity-60"
                    >
                        {saving ? "Saving..." : "Save"}
                    </button>
                </div>
            </div>
        </div>
    );
}