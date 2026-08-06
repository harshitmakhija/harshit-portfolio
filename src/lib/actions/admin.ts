"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { checkPassword, createSessionToken, SESSION_COOKIE } from "@/lib/auth";
import { isAuthenticated } from "@/lib/session";
import {
  saveExperiences,
  saveProjects,
  saveResumeUrl,
  saveTechStack,
} from "@/lib/content-store";
import type { Experience, Project, TechCategory } from "@/types";

export interface LoginState {
  error?: string;
}

export async function loginAdmin(
  _prevState: LoginState | undefined,
  formData: FormData
): Promise<LoginState> {
  const password = String(formData.get("password") ?? "");

  if (!checkPassword(password)) {
    return { error: "Incorrect password." };
  }

  const cookieStore = await cookies();
  cookieStore.set(SESSION_COOKIE, createSessionToken(), {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    path: "/",
    maxAge: 60 * 60 * 24 * 7,
  });

  redirect("/admin");
}

export async function logoutAdmin(): Promise<void> {
  const cookieStore = await cookies();
  cookieStore.delete(SESSION_COOKIE);
  redirect("/admin/login");
}

async function requireAuth(): Promise<void> {
  if (!(await isAuthenticated())) {
    throw new Error("Unauthorized");
  }
}

export async function updateTechStack(techStack: TechCategory[]): Promise<void> {
  await requireAuth();
  await saveTechStack(techStack);
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function updateExperiences(experiences: Experience[]): Promise<void> {
  await requireAuth();
  await saveExperiences(experiences);
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function updateProjects(projects: Project[]): Promise<void> {
  await requireAuth();
  await saveProjects(projects);
  revalidatePath("/");
  revalidatePath("/admin");
}

export async function updateResumeUrl(resumeUrl: string): Promise<void> {
  await requireAuth();
  await saveResumeUrl(resumeUrl);
  revalidatePath("/");
  revalidatePath("/admin");
}
