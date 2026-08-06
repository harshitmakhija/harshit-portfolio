"use client";

import { useState, useTransition } from "react";
import type { Experience } from "@/types";
import { updateExperiences } from "@/lib/actions/admin";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Field } from "./Field";
import { SaveBar } from "./SaveBar";
import { Plus, Trash2 } from "lucide-react";

interface ExperienceEditorProps {
  initial: Experience[];
}

const BLANK: Experience = {
  company: "New Company",
  industry: "",
  role: "",
  duration: "",
  location: "",
  logo: "/logos/placeholder.svg",
  bullets: [],
  tech: [],
};

export function ExperienceEditor({ initial }: ExperienceEditorProps) {
  const [items, setItems] = useState<Experience[]>(initial);
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string>();

  function updateItem(index: number, patch: Partial<Experience>) {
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
    setItems((prev) => [{ ...BLANK }, ...prev]);
  }

  function handleSave() {
    setError(undefined);
    startTransition(async () => {
      try {
        await updateExperiences(items);
        setSaved(true);
      } catch {
        setError("Failed to save. Try again.");
      }
    });
  }

  return (
    <div>
      <Button type="button" variant="outline" onClick={addItem}>
        <Plus className="h-4 w-4" />
        Add experience
      </Button>

      <div className="mt-4 space-y-4">
        {items.map((item, index) => (
          <Card key={index} hover={false} className="sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field
                    label="Company"
                    value={item.company}
                    onChange={(v) => updateItem(index, { company: v })}
                  />
                  <Field
                    label="Industry"
                    value={item.industry}
                    onChange={(v) => updateItem(index, { industry: v })}
                  />
                  <Field
                    label="Role"
                    value={item.role}
                    onChange={(v) => updateItem(index, { role: v })}
                  />
                  <Field
                    label="Duration"
                    value={item.duration}
                    onChange={(v) => updateItem(index, { duration: v })}
                    placeholder="Jan 2024 – Present"
                  />
                  <Field
                    label="Location"
                    value={item.location}
                    onChange={(v) => updateItem(index, { location: v })}
                  />
                  <Field
                    label="Logo path"
                    value={item.logo}
                    onChange={(v) => updateItem(index, { logo: v })}
                    placeholder="/logos/company.svg"
                  />
                </div>
                <Field
                  label="Bullets (one per line)"
                  value={item.bullets.join("\n")}
                  onChange={(v) =>
                    updateItem(index, {
                      bullets: v
                        .split("\n")
                        .map((l) => l.trim())
                        .filter(Boolean),
                    })
                  }
                  textarea
                  rows={4}
                />
                <Field
                  label="Tech (comma-separated)"
                  value={item.tech.join(", ")}
                  onChange={(v) =>
                    updateItem(index, {
                      tech: v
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
                aria-label="Remove experience"
                className="rounded-lg p-2 text-secondary transition-colors hover:text-red-500"
              >
                <Trash2 className="h-4 w-4" />
              </button>
            </div>
          </Card>
        ))}
      </div>

      <SaveBar
        onSave={handleSave}
        saving={isPending}
        saved={saved}
        error={error}
      />
    </div>
  );
}
