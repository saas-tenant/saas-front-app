// "use client";

// import { useSession } from "next-auth/react";

// export default function DashboardPage() {
//   const session = useSession();
//   const getMe = async (token: string) => {
//     return fetch("http://localhost:4000/users/me", {
//       method: "GET",
//       headers: {
//         "Content-Type": "application/json",
//         "Authorization": `Bearer ${token}`
//       },
//     });
//   }
//   console.log("session", session);
//   // if (!session) {
//   //   redirect("/login");
//   // }

//   // if (session?.accessToken) {
//   //   const me = await getMe(session.accessToken);
//   //   console.log("me", await me.json());
//   // }

//   return (
//     <main className="min-h-screen bg-[#0F1B2D] px-4 py-16 text-[#EDEEF0]">
//       <div className="mx-auto max-w-md rounded-2xl border border-[#22354F] bg-[#122238] p-6">
//         <h1 className="mb-1 text-lg font-semibold">
//           {/* Signed in as {session.user?.name ?? session.user?.email} */}
//         </h1>
//         {/* <p className="mb-6 text-sm text-[#7C8CA6]">{session.user?.email}</p> */}

//         {/* {session.error === "RefreshAccessTokenError" && (
//           <p className="mb-4 text-sm text-[#F87171]">
//             Your session needs to be refreshed. Please sign in again.
//           </p>
//         )} */}

//         <form
//           action={async () => {
//             "use server";
//             await signOut({ redirectTo: "/login" });
//           }}
//         >
//           <button
//             type="submit"
//             className="rounded-lg border border-[#2C4160] px-4 py-2 text-sm text-[#B9C4D4] transition hover:border-[#F5A623] hover:text-[#F5A623]"
//           >
//             Sign out
//           </button>
//         </form>
//       </div>
//     </main>
//   );
// }

"use client";

import { useEffect, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginValues } from "@/lib/schema/login";
import { signOut, useSession } from "next-auth/react";

export default function Page() {
  const session = useSession();
  const getMe = async (token: string) => {
    return fetch("http://localhost:4000/users/me", {
      method: "GET",
      credentials: "include",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
    });
  };
  const out = async () => {
    await signOut({ redirectTo: "/login" });
  };

  useEffect(() => {
    if (session?.data?.accessToken) {
      const token = session?.data?.accessToken as string;
      const [header, payload] = token?.split(".");
      if (header && payload) {
        console.log(header, payload);

        console.log(atob(header.replace(/-/g, "+").replace(/_/g, "/")));

        console.log(
          payload
            ? atob(payload.replace(/-/g, "+").replace(/_/g, "/"))
            : "No payload",
        );
      }

      getMe(session.data.accessToken).then((res) => {
        res.json().then((data) => {
          console.log("me", data);
        });
      });
    }
  }, [session]);

  return (
    <main className="min-h-screen bg-[#0F1B2D] px-4 py-16 text-[#EDEEF0]">
      <div className="mx-auto max-w-md rounded-2xl border border-[#22354F] bg-[#122238] p-6">
        <h1 className="mb-1 text-lg font-semibold">
          {/* Signed in as {session.user?.name ?? session.user?.email} */}
        </h1>
        {/* <p className="mb-6 text-sm text-[#7C8CA6]">{session.user?.email}</p> */}

        {/* {session.error === "RefreshAccessTokenError" && (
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
