"use server";

import pool from "@/lib/db";
import ai from "@/lib/gemini";
import { redirect } from "next/navigation";

export async function createComplaint(formData: FormData) {
  const title = formData.get("title")?.toString().trim();
  const description = formData.get("description")?.toString().trim();

  if (!title || !description) {
    throw new Error("Title and Description are required");
  }

  const prompt = `
Analyze the following customer complaint.

Return ONLY valid JSON.

{
  "category":"",
  "priority":"",
  "sentiment":"",
  "summary":"",
  "suggested_reply":""
}

Complaint:
${description}
`;

  let analysis = {
    category: "General",
    priority: "Medium",
    sentiment: "Neutral",
    summary: "",
    suggested_reply: "",
  };

  try {
    const response = await ai.models.generateContent({
      model: "gemini-2.0-flash",
      contents: prompt,
    });

    const text = (response.text ?? "")
      .replace(/```json/g, "")
      .replace(/```/g, "")
      .trim();

    if (text) {
      analysis = JSON.parse(text);
    }
  } catch (e) {
    console.log("Gemini unavailable. Using fallback.");

    analysis.summary =
      "Customer reported an issue that requires support team review.";

    analysis.suggested_reply =
      "Thank you for contacting SupportIQ. We apologize for the inconvenience. Our support team is investigating your complaint and will update you shortly.";
  }

  await pool.execute(
    `
    INSERT INTO complaints
    (
      title,
      description,
      category,
      priority,
      sentiment,
      summary,
      suggested_reply,
      status,
      user_id
    )
    VALUES
    (?, ?, ?, ?, ?, ?, ?, ?, ?)
    `,
    [
      title,
      description,
      analysis.category,
      analysis.priority,
      analysis.sentiment,
      analysis.summary,
      analysis.suggested_reply,
      "Open",
      1,
    ]
  );

  redirect("/dashboard");
}