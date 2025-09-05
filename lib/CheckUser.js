import { currentUser } from "@clerk/nextjs/server";

import { db } from "./prisma";
const checkUser = async () => {
  const user = await currentUser();

  if (!user) {
    return null;
  }

  // If the userIs LoggedIn then normally return the user
  try {
    const loggedInUser = await db.user.findUnique({
      where: {
        clerkUserId: user.id,
      },
    });
    if (loggedInUser) {
      return loggedInUser;
    }

    // If user is not store in the database
    //If user is not present in the database then we need
    const name = `${user.firstName} ${user.lastName}`;
    const newUser = await db.user.create({
     
      data: {
        clerkUserId: user.id,
        name,
        imageUrl: user.imageUrl,
        email: user.emailAddresses[0].emailAddress,
      },
   
    });
    return newUser;
  } catch (error) {
    console.log(error.message);
  }
};

export default checkUser;
