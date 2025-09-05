This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://github.com/vercel/next.js/tree/canary/packages/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

<!-- User clear for use authentication  -->

<!-- components  -->

1.Headers components :
Home link and Image link
we can use the cleark signin and singup functionlaity

<!-- If we want that we can get the route form url without login then it will not possible becuase  we add security in the middleware.js  -->

#### Prisma folder we declare the schmea of this project 
1.schema.prisma 




## Database setup

1.https://neon.com/?ref=rcy4 go to this website and make account
2.set the azure and create project
3.go to overview / role and database
4.create a role having a name alphacoder and password npg_ujCFqIh82Gba and database name will be
5.alphacoder password will be :npg_Tvdj6Q5mtpoX , database name will be sansai
6.Go to the dashboard and get the connection from the sansai database and select the role according to the choice

## Inngest (for better Refernce Read the Inngest Documentation)

Login with email Id
organization name is organization
1.first install the inngest eg: npm i inngest
2.npx inngest-cli@latest dev
3.After Running the npx inngest-cli@latest dev we get the url and choose the local url from the terminal
4.make a folder inside the lib folder whose name in inngest which contain the file name client.js

## working on the Home page

## The use of utility change in the version tailwinds 4

## To Chage the image design we need to use the hook useRef in the HeroSection

## Know working on the data folder where we store the data for the page

## In page.js in the app page :

    1.we can take the data from the data/features and provide this data in the card and make a grid of the card show that it will show in one  row

## Desing the database table using the prisma

1.Install the Prisma in our project npm i -D Prisma
2.npx prisma init are used to intalize the (This will create the prisma folder which folder contain the schema.prisma)
3.we have different different table like Resume , User, industryInsight , CoverLetter
4.Make a schema of the User , Resume , IndustyInsihg , coverletter
5.npx prisma migrate dev --name create-models // It will push all these model or schema into the our neon database
6.Create a file in the lib folder that is prisma.js
7.know create the CheckUser.js in the lib folder where we check that user is login or not
if the userexist then return the user if it does not exist then cretae the user 
8.call the checkUser function form the Headers.jsx 
9. we face an problem probelm when we import use


# Make a folder whose name is (main) in which we group all the  client side routes :
ai-cover-letter , dashboard, interview/mock , onboarding , 


## Action folder in next js 
1.The action/ folder is not a official special folder like next.js like app or api 
A Server Action is an async function that:
✅ Runs only on the server (never sent to client).
✅ Can be called directly from a React component (without making an API request).
✅ Can do things like database writes, sending emails, updating data safely.
✅ Needs "use server" at the top of the file.

2.In the action folder we make the function which contain the logic of the crud operation and we call this service form the database 


## work on the component onboarding and dashboard if the user are login then redirect to the dashboard other redirct to the 
 
## In OnBoardingFrom we use the React and zod
1.npm i react-hook-form zod @hookform/resolvers
2.Make a folder lib inside the app folder in which we can define the schema of the form with the help of zod and use in the onboarding


# (main)/onboarding/page.jsx or onboarding/_components/onboardingForm.jsx
1. In onboardingFrom we use the React Hook Form and zod for form validation where we can make a form which contain a differenct differenct fields 


# Custome Hook 
1.In root directory we make a folder (Hook) for custom Hook where we make the things like fetching the data , something else and make it as hook so that we can use anywhere and the resuability of the code will be increase 
2.In onboarding.jsx we fetch the data of the user from the action folder 

# To show the toaster we need to add the toaster componenet in the layout.js 
1.add the <Toaster> below the main that is provided by the sadcn , sonner 


<!-- face the error of the form while fetching the data from in the onboardingform -->