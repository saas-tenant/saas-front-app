import type { Metadata } from "next";
import { Space_Grotesk, IBM_Plex_Mono } from "next/font/google";
import { LoginForm } from "./login-form";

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

export default function LoginPage() {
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
              className="flap-in flex h-11 w-8 items-center justify-center rounded-md border border-[#22354F] bg-[#122238] text-xl font-bold text-[#EDEEF0] [animation-fill-mode:backwards] first-letter:uppercase"
            >
              {letter === " " ? "" : letter}
            </span>
          ))}
        </div>

        <p className="mb-6 text-center font-[family-name:var(--font-mono)] text-xs uppercase tracking-[0.3em] text-[#7C8CA6]">
          Please sign in to continue
        </p>

        <LoginForm />

        <p className="mt-6 text-center font-[family-name:var(--font-mono)] text-[11px] uppercase tracking-[0.2em] text-[#4D5F7A]">
          Secure sign-in · Encrypted connection
        </p>
      </div>
    </main>
  );
}