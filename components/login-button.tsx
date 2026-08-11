"use client";

import { signIn, signOut } from "next-auth/react";

export function AuthButtons({ isAuthenticated }: { isAuthenticated: boolean }) {
  if (isAuthenticated) {
    return (
      <button 
        onClick={() => signOut()}
        className="px-4 py-2 bg-red-600 text-white rounded"
      >
        Sign Out
      </button>
    );
  }

  return (
    <button 
      onClick={() => signIn("zitadel")}
      className="px-4 py-2 bg-blue-600 text-white rounded"
    >
      Sign In with Zitadel
    </button>
  );
}