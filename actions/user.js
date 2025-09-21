"use server";
// import { db } from "@/lib/prisma";

import { db } from "../lib/prisma";
import { auth } from "@clerk/nextjs/server";
import { generateAIInsights } from "./dashboard";
export async function updateUser(data) {
  // Here we check User is login or not

  const { userId } = await auth();
  if (!userId) throw new Error("Unauthorized");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
  });

  if (!user) throw new Error("User not Found ");

  try {
    const result = await db.$transaction(
      async (tx) => {
        // find if the industry exist
        let industryInsight = await tx.industryInsight.findUnique({
          where: {
            industry: data.industry,
          },
        });
        //If the industry does not exist , create it with default value will replace it
        // if (!industryInsight) {
        //   industryInsight = await tx.industryInsight.create({
        //     data: {
        //       industry: data.industry,
        //       salaryRanges: [], //default empty array
        //       growthRate: 0, //Default value
        //       demandLevel: "MEDIUM", //Default value
        //       topSkills: [], //Default empty array
        //       marketOutlook: "NETURAL", //Default value
        //       keyTrends: [], //Default empty array
        //       recommendedSkills: [], //Default empty array
        //       nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 10000), // for one week from now
        //     },
        //   });
        // }
        // create with the help of the ai technology
        //

        // create the IndustryInsight
        if (!industryInsight) {
          try {
            const insights = await generateAIInsights(data.industry);

            // Here we replace the db with tx
            industryInsight = await tx.industryInsight.create({
              data: {
                industry: data.industry,
                ...insights,
                nextUpdate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000),
              },
            });
          } catch (error) {
            // we handle this error because it create a race condition 
            if (error.code === "P2002") {
              industryInsight = await tx.industryInsight.findUnique({
                where: {
                  industry: data.industry,
                },
              });
            } else {
              throw error;
            }
          }
        }

        //update the user
        const updatedUser = await tx.user.update({
          where: {
            id: user.id,
          },
          data: {
            industry: data.industry,
            experience: data.experience,
            bio: data.bio,
            skills: data.skills,
          },
        });
        return { updatedUser, industryInsight };
      },
      {
        timeout: 10000, //default :5000 this is the timeperiod in which all the function will be complete
      }
    );

    return { success: true, ...result };
  } catch (error) {
    console.error("Error updating user and industry", error.message);
    throw new Error("Failed to update profile " + error.message);
  }
}

// Get onboarding Status

export async function getUserOnboardingStatus(data) {
  console.log("onboardig statsu datat", data);
  const { userId } = await auth();
  if (!userId) throw new Error("unAuthorized");

  const user = await db.user.findUnique({
    where: {
      clerkUserId: userId,
    },
  });

  if (!user) throw new Error("User not found ");

  try {  
    const user = await db.user.findUnique({
      where: {
        clerkUserId: userId,
      },
      select: {
        // we want the industry as well as because if we does not do this then only the id of the industry wil be shown
        industry: true,
      },
    });
    return {
      // isOnboarded: !!user?.industry,
      isOnboarded: !!user?.industry,
    };
  } catch (erro) {
    console.error("Error checking onboarding status:", erro.message);
    throw new Error("Failed to check onboarding Status");
  }
}
