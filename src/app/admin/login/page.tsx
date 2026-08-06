"use client";

import { useActionState } from "react";
import { loginAdmin, type LoginState } from "@/lib/actions/admin";
import { Button } from "@/components/ui/Button";

const initialState: LoginState = {};

export default function AdminLoginPage() {
  const [state, formAction, pending] = useActionState(
    loginAdmin,
    initialState
  );

  return (
    <main className="flex min-h-screen items-center justify-center px-4">
      <form
        action={formAction}
        className="w-full max-w-sm rounded-2xl border border-border bg-card p-6"
      >
        <h1 className="text-lg font-semibold">Admin login</h1>
        <p className="mt-1 text-sm text-secondary">
          Enter the admin password to continue.
        </p>

        <label htmlFor="password" className="mt-6 block text-sm font-medium">
          Password
        </label>
        <input
          id="password"
          name="password"
          type="password"
          required
          autoFocus
          className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:border-accent"
        />

        {state?.error && (
          <p className="mt-2 text-sm text-red-500">{state.error}</p>
        )}

        <Button
          type="submit"
          variant="primary"
          className="mt-6 w-full"
          disabled={pending}
        >
          {pending ? "Signing in…" : "Sign in"}
        </Button>
      </form>
    </main>
  );
}
