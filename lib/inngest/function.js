import { inngest } from "./client";
import { db } from "../prisma";
import { GoogleGenerativeAI } from "@google/generative-ai";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});


export const generateIndustryInsights = inngest.createFunction(
  {
    name: "Generate Industry Insights ",
  },

  {
    // cron will be a string that tell the schudeling of the job
    // It tell me about when we need to udpate the jobs 
    cron: "0 0 * * 0",
  }, // job will be schudeling every week at sunday

  // Here we make the async function that refetch the industryInsight from the database

  async ({ step }) => {
    // this step.run will be provided by the inggest that are used to define the step of work
    const industries = await step.run("Fetch Industries", async () => {
      return await db.industryInsight.findMany({
        select: { industry: true },
      });
    });

    // Here we iterate over the industries that we refecth with the help of for loop

    for (const { industry } of industries) {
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

      // step.ai.wrap help us to call the our ai model that is gemini
      const res = await step.ai.wrap(
        "gemini",
        async (p) => {
          return await model.generateContent(p);
        },
        prompt
      );

      console.log("Gemini Response in the lib functin folder", res);

      // get the value from the gemini at partuclar index
      const text = res.response.candidates[0].content.parts[0].text || "";
      // clean Text
      const cleanText = text.replace(/```(?:json)?\n?/g, "").trim();
      const insights = JSON.parse(cleanText);

      // Here we actually save the data in the database
      // Here we re-added the data in the database
      await step.run(`Update ${industry} insights`, async () => {
        await db.industryInsight.update({
          where: { industry },
          data: {
            ...insights,
            lastUpdated: new Date(),
            nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
          },
        });
      });
    }
  }
);
