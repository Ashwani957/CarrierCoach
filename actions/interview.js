"use server";
import { GoogleGenerativeAI } from "@google/generative-ai";
import { db } from "../lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { err } from "inngest/types";
import JSON5 from "json5";

const genAI = new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model = genAI.getGenerativeModel({
  model: "gemini-1.5-flash",
});

export async function generateQuiz() {
  // check use is login or not
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  console.log("userId of the clerk is", userId);
  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
    select: {
      id: true,
      industry: true,
      skills: true,
    },
  });

  if (!user) throw new Error("User not found");
  //   Here we provide the prompt to the gemini cli to generate the question based on the user profile

  try {
    const prompt = `
You are a strict JSON generator.

Generate exactly 10 technical interview questions for a ${
      user.industry
    } professional${
      user.skills?.length ? ` with expertise in ${user.skills.join(", ")}` : ""
    }.

Each question should be multiple choice with 4 options.

⚠️ IMPORTANT RULES:
- Respond ONLY with valid JSON.
- Do NOT include Markdown formatting (like \`\`\`json).
- Do NOT include any extra explanation or text outside of the JSON.
- Make sure all keys and strings are properly quoted.

JSON format to follow:
{
  "questions": [
    {
      "question": "string",
      "options": ["string", "string", "string", "string"],
      "correctAnswer": "string",
      "explanation": "string"
    }
  ]
}
`;

    console.log("interview page prompt values akfdsf");
    //  Here we generate the data for the generateContent
    const result = await model.generateContent(prompt);
    // This will be the response generate by the ai
    const response = result.response;
    //To Get the structured format text from the ai response
    const text = response.text();

    // format the response
    const cleanedText = text.replace(/```(?:json)?\n?/g, "").trim();
    console.log(cleanedText);

    const quiz = JSON5.parse(cleanedText);

    // return the question
    return quiz.questions;
  } catch (error) {
    console.log("Error generating quiz", error);
    throw new Error("Failed to genearte the quiz ");
  }
}

// Know Here we savequiz result to the backend

export async function saveQuizResult(questions, answers, score) {
  const { userId } = await auth();
  console.log("userId of saveQuizResult is :", userId);
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: { clerkUserId: userId },
    select: {
      industry: true,
      skills: true,
      id: true,
    },
  });

  if (!user) throw new Error("User not found");

  //   Here we create the array of the result which contain question , wrongAnswer, iscorrect

  const questionResults = questions.map((q, index) => ({
    question: q.question,
    answer: q.correctAnswer,
    userAnswer: answers[index],
    isCorrect: q.correctAnswer === answers[index], // Here we check the index of the user answer and the ai answer if match then correct otherwise false
    explanation: q.explanation,
  }));

  // Here we filter out the wrong Answer and give the tips to it

  //   we did not get the imporovement tip when all the quiz are correct
  const wrongAnswers = questionResults.filter((q) => !q.isCorrect);
  let improvementTip = null;
  if (wrongAnswers.length > 0) {
    const wrongQuestionsText = wrongAnswers
      .map(
        (q) =>
          `Question: "${q.question}"\nCorrect Answer: "${q.answer}"\nUser Answer: "${q.userAnswer}"`
      )
      .join("\n\n");

    //   This is the prompt that improve the content
    const improvementPrompt = `
      The user got the following ${user.industry} technical interview questions wrong:

      ${wrongQuestionsText}

      Based on these mistakes, provide a concise, specific improvement tip.
      Focus on the knowledge gaps revealed by these wrong answers.
      Keep the response under 2 sentences and make it encouraging.
      Don't explicitly mention the mistakes, instead focus on what to learn/practice.
    `;
    try {
      const result = await model.generateContent(improvementPrompt);
      // This will be the response generate by the ai
      const response = result.response;
      console.log("ImprovementTip Result", response);
      //To Get the structured format text from the ai response
      improvementTip = response.text().trim();
      console.log("improvementTips print", improvementTip);
    } catch (error) {
      console.log("Error Genearating improvement tip :", error);
    }
  }

  // Know we save the data in the assesment table in the database
  console.log(
    "Failed to solve create the assesment marks ",
    questionResults,
    score,
    user.id
  );

  try {
    const assesment = await db.Assessment.create({
      data: {
        userId: user.id,
        quizScore: score,
        questions: questionResults,
        category: "Technical",
        improvementTip: improvementTip,
      },
    });
    return assesment;
  } catch (error) {
    console.error("Error saving the quiz result", error);
    throw new Error("Failed to save quiz result ");
  }
}

// Here we get all the assessment from the db and display in the interview/page.jsx
export async function getAssessments() {
  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
    select: {
      id: true,
    },
  });
  if (!user) throw new Error("User not found ");

  try {
    const assessments = await db.Assessment.findMany({
      where: {
        userId: user.id,
      },
      orderBy: {
        createdAt: "asc",
      },
    });
    return assessments;
  } catch (error) {
    console.error("Error fetching assessment:", error);
    throw new Error("failed to fetch assesmnet ");
  }
}
