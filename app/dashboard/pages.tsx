import { getSession, signOut } from "next-auth/react";
// import { useUsersControllerGetMyProfile } from "@/lib/api/generated/endpoints/users/users";

export default async function Page() {
  const session = await getSession();
  // const user = session.data?.user;
  // const status = session.status;
  // const expires = session.data?.expires;
  // const getMe = async (token: string) => {
  //   return fetch("http://localhost:4000/users/me", {
  //     method: "GET",
  //     credentials: "include",
  //     headers: {
  //       "Content-Type": "application/json",
  //       Authorization: `Bearer ${token}`,
  //     },
  //   });
  // };
  const out = async () => {
    await signOut({ redirectTo: "/login" });
  };

  // const { data: me } = useUsersControllerGetMyProfile({
  //   query: { select: (data) => data.data },
  // });
  console.log({ session });
  // useEffect(() => {
  //   if (session?.data?.accessToken) {
  //     const token = session?.data?.accessToken as string;
  //     const [header, payload] = token?.split(".");
  //     console.log(session);

  //     getMe(session.data.accessToken).then((res) => {
  //       res.json().then((data) => {
  //         console.log("me", data);
  //       });
  //     });
  //   }
  // }, [session]);

  return (
    <main className="min-h-screen bg-[#0F1B2D] px-4 py-16 text-[#EDEEF0]">
      <div className="mx-auto max-w-md rounded-2xl border border-[#22354F] bg-[#122238] p-6">
        {/* <h1 className="mb-1 text-lg font-semibold">
          Signed in as {user?.name ?? user?.email}
        </h1>
        <p className="mb-6 text-sm text-[#7C8CA6]">{user?.email}</p>
        <p className="mb-6 text-sm text-[#7C8CA6]">
          {status} Expire in : {expires}
        </p> */}
        {/* 
        {session.error === "RefreshAccessTokenError" && (
          <p className="mb-4 text-sm text-[#F87171]">
            Your session needs to be refreshed. Please sign in again.
          </p>
        )} */}

        <button
          onClick={() => out()}
          className="rounded-lg border border-[#2C4160] px-4 py-2 text-sm text-[#B9C4D4] transition hover:border-[#F5A623] hover:text-[#F5A623]"
        >
          Sign out
        </button>
      </div>
    </main>
  );
}
