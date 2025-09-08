"use client";
import { useQuery } from "@tanstack/react-query";

type Post = {
  userId: number;
  id: number;
  title: string;
  body: string;
};

async function fetchPosts() {
  const res = await fetch("https://jsonplaceholder.typicode.com/posts?_limit=5");
  return res.json();
}

export default function Posts() {
  const { data: posts, isLoading, error } = useQuery<Post[], Error>({
    queryKey: ["posts"],
    queryFn: fetchPosts,
  });

  if (isLoading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;

  return (
    <div>
      <h1 className="text-2xl font-semibold">Posts (Client Fetched with React Query)</h1>
      <ul className="mt-4 list-disc pl-6">
        {posts?.map(p => (
          <li key={p.id}>
            <span className="font-bold">{p.title}</span>
            <p className="text-sm text-gray-600">{p.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
}
