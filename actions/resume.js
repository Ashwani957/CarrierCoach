"use server";

import { auth } from "@clerk/nextjs/server";
import { db } from "../lib/prisma";
import { revalidatePath } from "next/cache";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);
const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

export async function saveResume(content) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthourized");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
    select: {
      id: true, 
    },
  });
  if (!user) throw new Error("User not found  ");

  // upsert means update and insert
  // if resume already exist then we update it
  try {
    const resume = await db.resume.upsert({
      // Here if the resume for the partucalr userId exist then we need to update it if it does not exist then we need to create it
      where: {
        userId: user.id,
      },
      update: {
        content,
      },
      create: {
        userId: user.id,
        content,
      },
    });
    // means in the resume path we fetch the fresh data
    revalidatePath("/resume");
    return resume;
  } catch (error) {
    console.error("Error while saving the resume", error.message);
    throw new Error("Failed to save resume ");
  }
}

// Get the resume if already created

export async function getResume() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthourized");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
    select: {
      id: true,
    },
  });

  if (!user) throw new Error("User not found ");

  return await db.resume.findUnique({
    where: {
      userId: user.id,
    },
  });
}

// Imporve with AI

export async function improveWithAI({ current, type }) {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
    include: {
      IndustryInsight: true,
    },
  });
  if (!user) throw new Error("User not found ");

  const prompt = `
    As an expert resume writer, improve the following ${type} description for a ${user.industry} professional.
    Make it more impactful, quantifiable, and aligned with industry standards.
    Current content: "${current}"

    Requirements:
    1. Use action verbs
    2. Include metrics and results where possible
    3. Highlight relevant technical skills
    4. Keep it concise but detailed
    5. Focus on achievements over responsibilities
    6. Use industry-specific keywords
    
    Format the response as a single paragraph without any additional text or explanations.
  `;

  // Know make the api call to the gemini
  try {
    const result = await model.generateContent(prompt);
    const response = result.response;
    const text = response.text().trim();
    const improveContent = response.text().trim();
    return improveContent;
  } catch (error) {
    console.error("Error improving content ", error.message);
    throw new Error("Failed to improve content : ");
  }
}
