"use client";

import { useUsersControllerGetMyProfileV1 } from "@/lib/api/generated/endpoints/users/users";
import { useSession } from "next-auth/react";

interface UserProfileProps {
  user: {
    firstName: string;
    lastName: string;
    status: string;
    tenantName: string;
  };
}

export function UserProfile(user: UserProfileProps) {
  const { data: session, status } = useSession();
  // const { data: user } = useUsersControllerGetMyProfileV1({
  //   request: { credentials: "include" },
  //   // query
  // });
  console.log("Session status:", user?.user);
  if (status === "loading") return <p>Loading...</p>;
  if (!session) return <p>Not logged in</p>;

  return (
    <div>
      <p className="mb-6 text-sm text-[#7C8CA6]">
        Signed in as: {session.user?.name ?? session.user?.email}
      </p>
      <p className="mb-6 text-sm text-[#7C8CA6]">
        firstname: {user?.user?.firstName}
      </p>
      <p className="mb-6 text-sm text-[#7C8CA6]">
        lastname: {user?.user?.lastName}
      </p>
      <p className="mb-6 text-sm text-[#7C8CA6]">
        status: {user?.user?.status}
      </p>

      <p className="mb-6 text-sm text-[#7C8CA6]">
        tenant: {user?.user?.tenantName}
      </p>
    </div>
  );
}
