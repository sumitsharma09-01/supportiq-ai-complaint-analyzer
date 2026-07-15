import { NextResponse } from "next/server";
import pool from "@/lib/db";

export async function GET() {
  try {
    const [rows] = await pool.query("SELECT NOW() as time");

    return NextResponse.json({
      success: true,
      data: rows,
    });
  } catch (err) {
    console.error(err);

    return NextResponse.json(
      {
        success: false,
        error: "Database Connection Failed",
      },
      {
        status: 500,
      }
    );
  }
}