import { useEffect, useState, useCallback } from "react";
import { Contact } from "@/types/contact";

export function useContacts() {
    const [data, setData] = useState<Contact[]>([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    const fetchContacts = useCallback(async () => {
        try {
            setLoading(true);
            const res = await fetch("/api/contacts");
            if (!res.ok) throw new Error("Failed to fetch contacts");
            const json = await res.json();
            setData(json);
            setError(null);
        } catch (err: any) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }, []);

    useEffect(() => { fetchContacts(); }, [fetchContacts]);

    return { data, loading, error, reload: fetchContacts, setData };
}