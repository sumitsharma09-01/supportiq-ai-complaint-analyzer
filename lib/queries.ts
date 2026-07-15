import pool from "./db";

export async function getComplaints() {
  const [rows] = await pool.query(`
    SELECT
      id,
      title,
      category,
      priority,
      sentiment,
      summary,
      status,
      created_at
    FROM complaints
    ORDER BY created_at DESC
  `);

  return rows;
}
export async function getComplaintById(id: number) {
  const [rows] = await pool.query(
    `
    SELECT *
    FROM complaints
    WHERE id = ?
    `,
    [id]
  );

  return (rows as any[])[0];
}