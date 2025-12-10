"use server";

import { apiFetch } from "@/lib/api";
import { Category } from "@/types/category";

export async function getCategories(): Promise<Category[]> {
  return apiFetch("/categories");
}