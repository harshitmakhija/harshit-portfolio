"use client";

import { useState, useTransition } from "react";
import type { TechCategory } from "@/types";
import { updateTechStack } from "@/lib/actions/admin";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Field } from "./Field";
import { SaveBar } from "./SaveBar";
import { Plus, Trash2 } from "lucide-react";

const ICON_OPTIONS = [
  "code",
  "server",
  "database",
  "radio",
  "cloud",
  "container",
  "activity",
  "sparkles",
];

interface TechStackEditorProps {
  initial: TechCategory[];
}

export function TechStackEditor({ initial }: TechStackEditorProps) {
  const [items, setItems] = useState<TechCategory[]>(initial);
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string>();

  function updateItem(index: number, patch: Partial<TechCategory>) {
    setSaved(false);
    setItems((prev) =>
      prev.map((item, i) => (i === index ? { ...item, ...patch } : item))
    );
  }

  function removeItem(index: number) {
    setSaved(false);
    setItems((prev) => prev.filter((_, i) => i !== index));
  }

  function addItem() {
    setSaved(false);
    setItems((prev) => [
      ...prev,
      { category: "New Category", icon: "code", technologies: [] },
    ]);
  }

  function handleSave() {
    setError(undefined);
    startTransition(async () => {
      try {
        await updateTechStack(items);
        setSaved(true);
      } catch {
        setError("Failed to save. Try again.");
      }
    });
  }

  return (
    <div>
      <div className="space-y-4">
        {items.map((item, index) => (
          <Card key={index} hover={false} className="sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <Field
                  label="Category"
                  value={item.category}
                  onChange={(v) => updateItem(index, { category: v })}
                />
                <label className="block text-sm font-medium">
                  Icon
                  <select
                    value={item.icon}
                    onChange={(e) =>
                      updateItem(index, { icon: e.target.value })
                    }
                    className="mt-1.5 w-full rounded-lg border border-border bg-background px-3 py-2 text-sm outline-none focus-visible:border-accent"
                  >
                    {ICON_OPTIONS.map((opt) => (
                      <option key={opt} value={opt}>
                        {opt}
                      </option>
                    ))}
                  </select>
                </label>
                <Field
                  label="Technologies (comma-separated)"
                  value={item.technologies.join(", ")}
                  onChange={(v) =>
                    updateItem(index, {
                      technologies: v
                        .split(",")
                        .map((t) => t.trim())
                        .filter(Boolean),
                    })
                  }
                  textarea
                  rows={2}
                />
              </div>
              <button
                type="button"
                onClick={() => removeItem(index)}
                aria-label="Remove category"
                className="rounded-lg p-2 text-secondary transition-colors hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      <Button type="button" variant="outline" className="mt-4" onClick={addItem}>
        <Plus className="h-4 w-4" />
        Add category
      </Button>

      <SaveBar
        onSave={handleSave}
        saving={isPending}
        saved={saved}
        error={error}
      />
    </div>
  );
}
