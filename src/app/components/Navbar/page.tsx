// app/components/Navbar.tsx
"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";

export default function Navbar() {
  const router = useRouter();

  return (
    <nav className="bg-blue-600 text-white p-4 flex gap-4">
      <Link href="/">Home</Link>
      <Link href="/about">About</Link>
      <Link href="/users">Users</Link>
      <Link href="/posts">Posts</Link>
      <button
        onClick={() => router.push("/about")}
        className="ml-auto underline"
      >
        Go About 
      </button>
    </nav>
  );
}
