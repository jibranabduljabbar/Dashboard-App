import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-gray-50 text-center px-6">
      <h1 className="text-3xl font-bold text-gray-800 mb-4">
        Welcome to the Contacts Dashboard
      </h1>
      <p className="text-gray-600 m-0 max-w-md">
        Manage your team contacts effortlessly add, edit, or remove users in seconds.
      </p>
      <Link
        href="/contacts"
        className="px-5 py-3 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition"
      >
        Go to Contacts
      </Link>
    </main>
  );
}