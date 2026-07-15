"use server";

import pool from "@/lib/db";
import { redirect } from "next/navigation";

export async function updateComplaint(
  id: number,
  formData: FormData
) {
  const title = formData.get("title")?.toString().trim() || "";
  const description = formData.get("description")?.toString().trim() || "";

  if (!title || !description) {
    throw new Error("All fields are required");
  }

  await pool.execute(
    `
    UPDATE complaints
    SET
      title = ?,
      description = ?
    WHERE id = ?
    `,
    [title, description, id]
  );

  redirect(`/complaints/${id}`);
}