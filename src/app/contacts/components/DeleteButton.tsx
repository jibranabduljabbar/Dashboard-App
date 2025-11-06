"use client";
import { useState } from "react";

export default function DeleteButton({
    id,
    reload,
}: {
    id: string;
    reload: () => void;
}) {
    const [deleting, setDeleting] = useState(false);

    const handleDelete = async () => {
        setDeleting(true);
        await fetch("/api/contacts", {
            method: "DELETE",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ id }),
        });
        reload();
        setDeleting(false);
    };

    return (
        <button
            onClick={handleDelete}
            disabled={deleting}
            className="text-red-600 hover:underline disabled:opacity-60"
        >
            {deleting ? "Deleting..." : "Delete"}
        </button>
    );
}