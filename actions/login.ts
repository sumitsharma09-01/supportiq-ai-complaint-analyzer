"use server";

import pool from "@/lib/db";
import bcrypt from "bcryptjs";
import { redirect } from "next/navigation";

import { cookies } from "next/headers";
import { getIronSession } from "iron-session";
import { sessionOptions, SessionData } from "@/lib/session";

export async function login(formData: FormData) {
  const email = formData.get("email")?.toString().trim() || "";
  const password = formData.get("password")?.toString() || "";

  const [rows]: any = await pool.execute(
    "SELECT * FROM users WHERE email = ?",
    [email]
  );

  if (rows.length === 0) {
    throw new Error("Invalid email");
  }

  const user = rows[0];

  const match = await bcrypt.compare(password, user.password);

  if (!match) {
    throw new Error("Wrong password");
  }

  const session = await getIronSession<SessionData>(
    await cookies(),
    sessionOptions
  );

  session.userId = user.id;
  session.email = user.email;
  session.isLoggedIn = true;

  await session.save();

  redirect("/dashboard");
}