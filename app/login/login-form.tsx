"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { loginSchema, type LoginValues } from "@/lib/schema/login";

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const [submitState, setSubmitState] = useState<"idle" | "loading" | "error">("idle");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginValues>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "", remember: false },
  });

  const onSubmit = async (values: LoginValues) => {
    setSubmitState("loading");
    try {
      // Replace with your real auth call, e.g. signIn("credentials", values)
      await new Promise((resolve) => setTimeout(resolve, 900));
      console.log("Boarding with:", values);
      setSubmitState("idle");
    } catch {
      setSubmitState("error");
    }
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-[#22354F] bg-[#122238] shadow-[0_0_0_1px_rgba(245,166,35,0.04),0_20px_60px_-20px_rgba(0,0,0,0.6)]"
    >
      {/* Board strip header */}
      <div className="flex items-center justify-between border-b border-[#22354F] px-6 py-3">
        <span className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#7C8CA6]">
          Gate · Sign in
        </span>
        <span className="flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5A623]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#F5A623]" />
          On time
        </span>
      </div>

      <div className="space-y-5 px-6 py-7">
        {/* Email */}
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C8CA6]"
          >
            Email
          </label>
          <input
            id="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            aria-invalid={!!errors.email}
            aria-describedby={errors.email ? "email-error" : undefined}
            className="w-full rounded-lg border border-[#2C4160] bg-[#0F1B2D] px-3.5 py-2.5 text-[#EDEEF0] placeholder-[#4D5F7A] outline-none transition focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/25"
            {...register("email")}
          />
          {errors.email && (
            <p id="email-error" className="mt-1.5 text-sm text-[#F87171]">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* Password */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="password"
              className="block font-mono text-[11px] uppercase tracking-[0.2em] text-[#7C8CA6]"
            >
              Password
            </label>
            <a
              href="/forgot-password"
              className="text-xs text-[#7C8CA6] underline-offset-4 transition hover:text-[#F5A623] hover:underline"
            >
              Forgot?
            </a>
          </div>
          <div className="relative">
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              autoComplete="current-password"
              placeholder="••••••••"
              aria-invalid={!!errors.password}
              aria-describedby={errors.password ? "password-error" : undefined}
              className="w-full rounded-lg border border-[#2C4160] bg-[#0F1B2D] px-3.5 py-2.5 pr-11 text-[#EDEEF0] placeholder-[#4D5F7A] outline-none transition focus:border-[#F5A623] focus:ring-2 focus:ring-[#F5A623]/25"
              {...register("password")}
            />
            <button
              type="button"
              onClick={() => setShowPassword((v) => !v)}
              aria-label={showPassword ? "Hide password" : "Show password"}
              className="absolute inset-y-0 right-0 flex items-center px-3 text-[#7C8CA6] transition hover:text-[#EDEEF0] focus:outline-none focus-visible:text-[#F5A623]"
            >
              {showPassword ? <EyeOffIcon /> : <EyeIcon />}
            </button>
          </div>
          {errors.password && (
            <p id="password-error" className="mt-1.5 text-sm text-[#F87171]">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* Remember me */}
        <label className="flex select-none items-center gap-2.5 text-sm text-[#B9C4D4]">
          <input
            type="checkbox"
            className="h-4 w-4 rounded border-[#2C4160] bg-[#0F1B2D] text-[#F5A623] accent-[#F5A623] focus:ring-[#F5A623]/40"
            {...register("remember")}
          />
          Keep me signed in
        </label>

        {/* Submit */}
        <button
          type="submit"
          disabled={submitState === "loading"}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-[#F5A623] px-4 py-2.5 font-semibold text-[#0F1B2D] transition hover:bg-[#FFC152] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#F5A623] focus-visible:ring-offset-2 focus-visible:ring-offset-[#122238] disabled:cursor-not-allowed disabled:opacity-70"
        >
          {submitState === "loading" ? (
            <>
              <Spinner />
              Boarding…
            </>
          ) : (
            "Sign in"
          )}
        </button>

        {submitState === "error" && (
          <p className="text-center text-sm text-[#F87171]">
            Something went wrong. Please try again.
          </p>
        )}
      </div>

      <div className="border-t border-[#22354F] px-6 py-4 text-center text-sm text-[#7C8CA6]">
        New here?{" "}
        <a href="/signup" className="text-[#EDEEF0] underline-offset-4 hover:text-[#F5A623] hover:underline">
          Create an account
        </a>
      </div>
    </form>
  );
}

function EyeIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M1.5 12S5 5 12 5s10.5 7 10.5 7-3.5 7-10.5 7S1.5 12 1.5 12Z" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="12" cy="12" r="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function EyeOffIcon() {
  return (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8">
      <path d="M3 3l18 18M10.6 10.6a3 3 0 0 0 4.24 4.24M6.6 6.7C3.9 8.4 1.5 12 1.5 12s3.5 7 10.5 7c1.9 0 3.5-.4 4.9-1.1M9.9 5.2A10.6 10.6 0 0 1 12 5c7 0 10.5 7 10.5 7-.4.8-1.4 2.4-2.9 3.9" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Spinner() {
  return (
    <svg className="h-4 w-4 animate-spin" viewBox="0 0 24 24" fill="none">
      <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
      <path className="opacity-90" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
    </svg>
  );
}