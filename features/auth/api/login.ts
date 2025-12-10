"use server";

import { cookies } from "next/headers";
import { API_URL } from "@/lib/config";

type LoginData = {
  email: string;
  password: string;
};

export async function login(data: LoginData) {
  const res = await fetch(`${API_URL}/auth/login`, {
    method: "POST",
    body: JSON.stringify(data),
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });

  if (!res.ok) {
    throw new Error("Invalid credentials");
  }

  const { token } = await res.json();

  const cookieStore = await cookies();
  cookieStore.set("token", token, {
    httpOnly: true,
    secure: true,
    path: "/",
    maxAge: 60 * 60 * 24 * 7, // 7 дней
  });

  return token;
}
