"use client";

import { Button } from "@/components/ui/Button";

interface SaveBarProps {
  onSave: () => void;
  saving: boolean;
  saved: boolean;
  error?: string;
}

export function SaveBar({ onSave, saving, saved, error }: SaveBarProps) {
  return (
    <div className="mt-6 flex items-center gap-3">
      <Button
        type="button"
        variant="primary"
        onClick={onSave}
        disabled={saving}
      >
        {saving ? "Saving…" : "Save changes"}
      </Button>
      {error && <span className="text-sm text-red-500">{error}</span>}
      {saved && !saving && !error && (
        <span className="text-sm text-success">Saved.</span>
      )}
    </div>
  );
}
