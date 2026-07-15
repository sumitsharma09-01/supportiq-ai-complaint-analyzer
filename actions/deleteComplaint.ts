"use server";

import pool from "@/lib/db";
import { revalidatePath } from "next/cache";

export async function deleteComplaint(id: number) {
  await pool.execute(
    "DELETE FROM complaints WHERE id = ?",
    [id]
  );

  revalidatePath("/dashboard");
}