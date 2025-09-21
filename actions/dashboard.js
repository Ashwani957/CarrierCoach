"use server";

import { db } from "../lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { GoogleGenerativeAI } from "@google/generative-ai";

//This will Generate the content for us
const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

export const generateAIInsights = async (industry) => {
  // For development and testing, return mock data to avoid hitting API rate limits.
  if (process.env.NODE_ENV !== "production") {
    console.log(`Mocking AI response for industry: ${industry}`);
    return {
      salaryRanges: [
        {
          role: "Software Engineer",
          min: 80000,
          max: 150000,
          median: 110000,
          location: "USA",
        },
        {
          role: "Product Manager",
          min: 90000,
          max: 160000,
          median: 120000,
          location: "USA",
        },
        {
          role: "Data Scientist",
          min: 100000,
          max: 180000,
          median: 130000,
          location: "USA",
        },
        {
          role: "UX Designer",
          min: 70000,
          max: 140000,
          median: 100000,
          location: "USA",
        },
        {
          role: "DevOps Engineer",
          min: 95000,
          max: 170000,
          median: 125000,
          location: "USA",
        },
      ],
      growthRate: 15,
      demandLevel: "HIGH",
      topSkills: ["React", "Node.js", "Python", "AWS", "SQL"],
      marketOutlook: "POSITIVE",
      keyTrends: [
        "AI Integration",
        "Cybersecurity Focus",
        "Remote Work",
        "Cloud Computing",
        "Big Data",
      ],
      recommendedSkills: ["Machine Learning", "Go", "Kubernetes", "Terraform"],
    };
  }

  const prompt = `
          Analyze the current state of the ${industry} industry and provide insights in ONLY the following JSON format without any additional notes or explanations:
          {
            "salaryRanges": [
              { "role": "string", "min": number, "max": number, "median": number, "location": "string" }
            ],
            "growthRate": number,
            "demandLevel": "HIGH" | "MEDIUM" | "LOW",
            "topSkills": ["skill1", "skill2"],
            "marketOutlook": "POSITIVE" | "NEUTRAL" | "NEGATIVE",
            "keyTrends": ["trend1", "trend2"],
            "recommendedSkills": ["skill1", "skill2"]
          }
          
          IMPORTANT: Return ONLY the JSON. No additional text, notes, or markdown formatting.
          Include at least 5 common roles for salary ranges.
          Growth rate should be a percentage.
          Include at least 5 skills and trends.
        `;

  // Here we pass our prompt to the generative ai so that i will generate the industry insight for me
  const result = await model.generateContent(prompt);
  // This will be the response generate by the ai
  const response = result.response;
  //To Get the structured format text from the ai response
  const text = response.text();
  //   Here we replace the rubish character with string and at last we trim the string
  const cleanedText = text.replace(/```(?:json)?\n?/g, "").trim();
  return JSON.parse(cleanedText);
};

export async function getIndustryInsight() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized error");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },

    // //  Means when you start finding then you will take care of it you also include the decision of the industryInsight
    include: {
      IndustryInsight: true,
    },
  });

  if (!user) throw new Error("user not found ");

  //   If inside the user IndustryInsight does not exist then we need to generate with the help of Ai if exist then we directly return to it
  // If user does not contain the industry insigth then we willl create with the help of ai
  if (!user.industryInsight) {
    try {
      const insights = await generateAIInsights(user.industry);
      const industryInsight = await db.industryInsight.create({
        data: {
          industry: user.industry,
          ...insights,
          nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          // for every minutes 
          // nextUpdate: new Date(Date.now() + 1 * 60 * 1000),
        },
      });
      return industryInsight;
    } catch (error) {
      // This P2002 error occur when we want to insert the value of the fields that are marked with unique
      if (error.code === "P2002") {
        // The industry was created by another transaction, so we can just fetch it.
        const industryInsight = await db.industryInsight.findUnique({
          where: {
            industry: user.industry,
          },
        });
        return industryInsight;
      } else {
        throw error;
      }
    }
  }

  //   If we have industry insight then we does not need to create with the help of ai

  return user.industryInsight;
}
