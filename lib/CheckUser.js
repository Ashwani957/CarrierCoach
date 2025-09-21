import { currentUser } from "@clerk/nextjs/server";

import { db } from "./prisma";
const checkUser = async () => {
  // currentuser help to check whether the particular user exist in the db or not 
  const user = await currentUser();

  if (!user) {
    return null;
  }

  const name = `${user.firstName} ${user.lastName}`;
  const userRecord = await db.user.upsert({
    where: { clerkUserId: user.id },
    update: {},
    create: {
      clerkUserId: user.id,
      name,
      imageUrl: user.imageUrl,
      email: user.emailAddresses[0].emailAddress,
    },
  });
  return userRecord;
};

export default checkUser;
