// app/users/page.tsx
export const metadata = {
  title: "Users - My Next.js Project",
  description: "Server-side data fetching example in Next.js",
};

export default async function Users() {
  const res = await fetch("https://jsonplaceholder.typicode.com/users", {
    cache: "no-store", // always fresh data
  });
  const users = await res.json();

  return (
    <div className="p-6">
      <h1 className="text-2xl font-semibold mb-6">Users List (Server Fetched)</h1>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {users.map((u: any) => (
          <div
            key={u.id}
            className="rounded-xl border border-gray-200 bg-white p-5 shadow-md hover:shadow-lg transition"
          >
            <h2 className="text-lg font-bold text-gray-800">{u.name}</h2>
            <p className="text-sm text-gray-500">@{u.username}</p>
            <div className="mt-3 space-y-1 text-sm text-gray-700">
              <p><span className="font-medium">Email:</span> {u.email}</p>
              <p><span className="font-medium">Phone:</span> {u.phone}</p>
              <p>
                <span className="font-medium">Website:</span>{" "}
                <a
                  href={`https://${u.website}`}
                  target="_blank"
                  className="text-blue-600 hover:underline"
                >
                  {u.website}
                </a>
              </p>
              <p><span className="font-medium">City:</span> {u.address.city}</p>
              <p><span className="font-medium">Company:</span> {u.company.name}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
