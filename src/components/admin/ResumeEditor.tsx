"use client";

import { useState, useTransition } from "react";
import { updateResumeUrl } from "@/lib/actions/admin";
import { Field } from "./Field";
import { SaveBar } from "./SaveBar";

interface ResumeEditorProps {
  initial: string;
}

export function ResumeEditor({ initial }: ResumeEditorProps) {
  const [url, setUrl] = useState(initial);
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string>();

  function handleSave() {
    setError(undefined);
    startTransition(async () => {
      try {
        await updateResumeUrl(url);
        setSaved(true);
      } catch {
        setError("Failed to save. Try again.");
      }
    });
  }

  return (
    <div className="max-w-md">
      <Field
        label="Resume link"
        value={url}
        onChange={(v) => {
          setUrl(v);
          setSaved(false);
        }}
        placeholder="https://drive.google.com/..."
      />
      <p className="mt-2 text-xs text-secondary">
        The &quot;Resume&quot; button on the site will open this link in a
        new tab.
      </p>
      <SaveBar
        onSave={handleSave}
        saving={isPending}
        saved={saved}
        error={error}
      />
    </div>
  );
}
