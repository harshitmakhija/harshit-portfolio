"use client";

import { logoutAdmin } from "@/lib/actions/admin";
import { Button } from "@/components/ui/Button";

export function LogoutButton() {
  return (
    <form action={logoutAdmin}>
      <Button type="submit" variant="ghost" className="text-xs">
        Log out
      </Button>
    </form>
  );
}
