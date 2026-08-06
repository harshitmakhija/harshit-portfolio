"use client";

import { useState, useTransition } from "react";
import type { Project } from "@/types";
import { updateProjects } from "@/lib/actions/admin";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Field } from "./Field";
import { SaveBar } from "./SaveBar";
import { Plus, Trash2 } from "lucide-react";

interface ProjectsEditorProps {
  initial: Project[];
}

const BLANK: Project = {
  title: "New Project",
  description: "",
  highlights: [],
  tech: [],
};

export function ProjectsEditor({ initial }: ProjectsEditorProps) {
  const [items, setItems] = useState<Project[]>(initial);
  const [isPending, startTransition] = useTransition();
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string>();

  function updateItem(index: number, patch: Partial<Project>) {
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
        await updateProjects(items);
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
        Add project
      </Button>

      <div className="mt-4 space-y-4">
        {items.map((item, index) => (
          <Card key={index} hover={false} className="sm:p-6">
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 space-y-3">
                <Field
                  label="Title"
                  value={item.title}
                  onChange={(v) => updateItem(index, { title: v })}
                />
                <Field
                  label="Description"
                  value={item.description}
                  onChange={(v) => updateItem(index, { description: v })}
                  textarea
                  rows={3}
                />
                <Field
                  label="Highlights (one per line)"
                  value={item.highlights.join("\n")}
                  onChange={(v) =>
                    updateItem(index, {
                      highlights: v
                        .split("\n")
                        .map((l) => l.trim())
                        .filter(Boolean),
                    })
                  }
                  textarea
                  rows={3}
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
                />
                <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                  <Field
                    label="GitHub URL (optional)"
                    value={item.githubUrl ?? ""}
                    onChange={(v) =>
                      updateItem(index, { githubUrl: v || undefined })
                    }
                  />
                  <Field
                    label="Live URL (optional)"
                    value={item.liveUrl ?? ""}
                    onChange={(v) =>
                      updateItem(index, { liveUrl: v || undefined })
                    }
                  />
                </div>
              </div>
              <button
                type="button"
                onClick={() => removeItem(index)}
                aria-label="Remove project"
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
