"use server";

import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

export async function register(formData: FormData) {
  const name = formData.get("name")?.toString().trim() || "";
  const email = formData.get("email")?.toString().trim() || "";
  const password = formData.get("password")?.toString() || "";

  if (!name || !email || !password) {
    throw new Error("All fields are required");
  }

  // Check if email already exists
  const [existing]: any = await pool.execute(
    "SELECT id FROM users WHERE email = ?",
    [email]
  );

  if (existing.length > 0) {
    throw new Error("Email already registered");
  }

  // Hash password
  const hashedPassword = await bcrypt.hash(password, 10);

  // Save user
  await pool.execute(
    `
    INSERT INTO users
    (name, email, password)
    VALUES (?, ?, ?)
    `,
    [name, email, hashedPassword]
  );

  redirect("/login");
}