import { AuthButtons } from "@/components/login-button";
import { cookies } from "next/headers";

// import { getSession, signOut } from "next-auth/react";
import { auth } from "@/auth"; // ✅ Your server-side auth config
import { redirect } from "next/navigation";
import { log } from "console";
import { usersControllerGetMyProfileV1 } from "@/lib/api/generated/endpoints/users/users";

export default async function Page() {
  const session = await auth(); // ✅ Server-side functi

  const user = session?.user;
  const error = session?.error;
  const expires = session?.expires;
  const isAuthenticated = !!session?.accessToken;
  const userData = isAuthenticated
    ? await getUsers()
    : { user: { zitadelUserId: undefined } };

  log(session?.accessToken);
  if (!isAuthenticated) {
    redirect("/login");
  }
  return (
    <main className="min-h-screen bg-[#0F1B2D] px-4 py-16 text-[#EDEEF0]">
      <div className="mx-auto max-w-md rounded-2xl border border-[#22354F] bg-[#122238] p-6">
        <h1 className="mb-1 text-lg font-semibold">
          Signed in as {user?.name ?? user?.email}
        </h1>
        <p className="mb-6 text-sm text-[#7C8CA6]">{user?.email}</p>
        <p className="mb-6 text-sm text-[#7C8CA6]">
          ZITADEL ID : {userData?.user?.zitadelUserId}
        </p>

        {error === "RefreshAccessTokenError" && (
          <p className="mb-4 text-sm text-[#F87171]">
            Your session needs to be refreshed. Please sign in again.
          </p>
        )}
        <AuthButtons isAuthenticated={isAuthenticated} />
      </div>
    </main>
  );
}
async function getUsers() {
  try {
    const cookieStore = await cookies();
    const cookieHeader = cookieStore
      .getAll()
      .map(({ name, value }) => `${name}=${value}`)
      .join("; ");
    const user = await usersControllerGetMyProfileV1({
      credentials: "include",
      headers: {
        Cookie: cookieHeader,
      },
    });
    log({ user });
    return user;
  } catch (error) {
    // throw new Error(error as any);
  }
}
