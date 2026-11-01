import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { signIn } from "@/auth";
import { headers } from "next/headers";

export const metadata: Metadata = {
  title: "Sign in",
};

const display = Space_Grotesk({
  subsets: ["latin"],
  weight: ["500", "700"],
  variable: "--font-display",
});

const mono = IBM_Plex_Mono({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-mono",
});

const LETTERS = "WELCOME BACK".split("");

export default async function LoginPage() {
  async function handleSignIn() {
    "use server";
    const host = (await headers()).get("host");
    const proto = process.env.NODE_ENV === "production" ? "https" : "http";
    await signIn("zitadel", { callbackUrl: `${proto}://${host}` });
  }

  return (
    <main
      className={`${display.variable} ${mono.variable} min-h-screen bg-[#0F1B2D] px-4 py-16 [background-image:radial-gradient(circle_at_50%_0%,rgba(245,166,35,0.06),transparent_55%)]`}
    >
      <div className="mx-auto flex min-h-[70vh] w-full max-w-md flex-col justify-center">
        {/* Split-flap headline */}
        <div className="mb-8 flex flex-wrap justify-center gap-1.5 font-[family-name:var(--font-display)]">
          {LETTERS.map((letter, i) => (
            <span
              key={i}
              style={{ animationDelay: `${i * 45}ms` }}
              className="flap-in flex h-11 w-8 items-center justify-center rounded-md border border-[#22354F] bg-[#122238] text-xl font-bold text-[#EDEEF0] [animation-fill-mode:backwards]"
            >
              {letter === " " ? "" : letter}
            </span>
          ))}
        </div>

        <p className="mb-6 text-center font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em] text-[#7C8CA6]">
          Please sign in to continue
        </p>

        <div className="rounded-2xl border border-[#22354F] bg-[#122238] shadow-[0_0_0_1px_rgba(245,166,35,0.04),0_20px_60px_-20px_rgba(0,0,0,0.6)]">
          <div className="flex items-center justify-between border-b border-[#22354F] px-6 py-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#7C8CA6]">
              Gate · Sign in
            </span>
            <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5A623]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
              On time
            </span>
          </div>

          <div className="space-y-4 px-6 py-8">
            <p className="text-center text-sm text-[#B9C4D4]">
              Sign-in is handled by your organization&apos;s identity provider.
              You&apos;ll be redirected there and back.
            </p>

            <form action={handleSignIn}>
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2.5 rounded-lg bg-[#F5A623] px-4 py-2.5 font-semibold text-[#0F1B2D] transition hover:bg-[#FFC152] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 focus-visible:ring-offset-[#122238]"
              >
                <ZitadelMark />
                Continue with Zitadel
              </button>
            </form>
          </div>
        </div>

        <p className="mt-6 text-center font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[#4D5F7A]">
          Secure sign-in · Encrypted connection
        </p>
      </div>
    </main>
  );
}

function ZitadelMark() {
  return (
    <svg
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <rect width="24" height="24" rx="6" fill="#0F1B2D" />
      <path
        d="M6 8h12l-8.2 8H18"
        stroke="#F5A623"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}
