import { auth } from "@/auth";

export default async function DashboardPage() {
  const session = await auth();

  // Call NestJS API directly from Server Component using the Zitadel Access Token
  const response = await fetch("http://localhost:4000/protected-endpoint", {
    headers: {
      Authorization: `Bearer ${session?.accessToken}`,
    },
    cache: "no-store",
  });

  const data = await response.json();

  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Dashboard</h1>
      <p>Logged in as: {session?.user?.email}</p>
      
      <div className="mt-4 p-4 border rounded">
        <h2 className="font-semibold">Data from NestJS API:</h2>
        <pre>{JSON.stringify(data, null, 2)}</pre>
      </div>
    </main>
  );
}