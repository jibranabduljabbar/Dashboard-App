import { NextResponse } from "next/server";

let contacts = [
    { id: "1", name: "John Doe", email: "john@example.com", role: "Manager" },
    { id: "2", name: "Jane Smith", email: "jane@example.com", role: "Designer" },
];

export async function GET() {
    return NextResponse.json(contacts);
}

export async function PUT(req: Request) {
    const updated = await req.json();
    contacts = contacts.map(c => (c.id === updated.id ? updated : c));
    return NextResponse.json({ success: true });
}

export async function DELETE(req: Request) {
    const { id } = await req.json();
    contacts = contacts.filter(c => c.id !== id);
    return NextResponse.json({ success: true });
}