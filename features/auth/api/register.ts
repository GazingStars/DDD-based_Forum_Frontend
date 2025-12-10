"use server";

import { API_URL } from "@/lib/config";

type RegisterData = {
  email: string;
  username: string;
  password: string;
};


export async function register(data: RegisterData) {
  const res = await fetch(`${API_URL}/auth/register`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });

  if (!res.ok) {
    throw new Error("Registration failed");
  }

  return res.json();
}
