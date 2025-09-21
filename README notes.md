Notes: 
# Auth 
auth() is the function that is provide by the cleark which contain the userId , userLogin information 
  
 
#auth will return the someuseful data like userId , redirectSignIn --> A Helper function that can send the user to sign-in page if they are not authenticated

# NextResponse 
It enables control over how requests are handled at the edge, providing methods to:
Continue the request lifecycle (NextResponse.next())
Redirect a request to a different URL (NextResponse.redirect())
Rewrite the request to serve a different resource without changing the URL (NextResponse.rewrite())
Return custom responses (e.g., NextResponse.json())


# Clerk Environment Varaible 
This cleark environment variable  are used to control you authentication flow 

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in
NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up
NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding
NEXT_PUBLIC_CLERK_AFTER_SIGN_UP_URL=/onboarding 

NEXT_PUBLIC_CLERK_SIGN_IN_URL=/sign-in 
This is the route for the sign-in page like /sign-in when someone click sing-in clear take them here 

NEXT_PUBLIC_CLERK_SIGN_UP_URL=/sign-up 
This is the route for the sign-up page like /sign-up when someone click sign-up clear take them Here 

NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL=/onboarding 
This page users go to after signing in page  like /onboarding -after loign , redirect them to the onboarding page 


## If we want that particualr folder does not make the routes in the app then wrap the folder in the parathesis (auth)
 app/
 ├─ (auth)/
 │   ├─ sign-in/page.tsx   → /sign-in
 │   └─ sign-up/page.tsx   → /sign-up
 └─ page.tsx               → /


## SignIn
It is the component that is declared inside the cleark and we use it in our project 
Here we Make a optional route by using the [[...sign-in]] which accept the  anything after sign-in/****



## Neon Servless 
Neon servless is a servless postgresSQL database platform 


# inngest cloud 
1.Inngest cloud is a servless tools that help you to run background tasks and workflow automatically without setting up the server
2.Inggest are used to run the background task like when people login then it send the confirmation email to the user ,


## What is Prisma ?
1.Prisma is a next-generation ORM (Object-Relational Mapping) tool for Node.js and TypeScript.
2.It helps developers work with databases in a type-safe and efficient way without writing complex SQL queries manually.
3.PrismaClient() is the main way to talk to your database in the prisma project 
4.🔥 Key Purposes of PrismaClient:
Purpose	What It Means	Example
🏗️ Database Queries	Run find, create, update, delete without SQL.  ex: 	prisma.user.findMany()
🔐 Type Safety	Automatically knows your model fields & types.	Autocompletion in VSCode
⚡ Abstraction Layer	No need to know SQL for basic CRUD. Prisma generates queries for you. ex: 	No SELECT * FROM users needed
🔄 Migrations	Works with Prisma migrations to keep DB schema in sync with your code.	 ex: npx prisma migrate dev
🌍 Multi-Database Support	Works with PostgreSQL, MySQL, SQLite, MongoDB, etc.	 ex: Change provider in


## CheckUser() method :
It is the custom helper function that :
1.That take the clerk user info(like email clearUserId etc)
2.Checks your database to see if user exist or not in the database 
3.create a new record if it does not exists 

## CurrentUser() :
1.It is used to fetch the curretly sign-in user information on the server side 
2.It Reterive the authenticate profile form the clerk 
3.Return null if no one is signed in 


### Nextjs Route 
1.If we want that we grouping the routes then we can make the folder with parthesis like that (main) and provide all the folder inside it (main)/dashboard/page.jsx 
2.If we make any folder having a name start with (_) underscore then the particular folder and its child both are ignore form the routing like _component file 


## Transaction insure that all things are complete if any one will be fail then transaction will be rollback and it is provided by the prisma 


## What is ZOD
1.ZOD is a Typescript-first schema validation library for javascript and Typescript 
2.It’s used to define the shape of data (like objects, strings, numbers) and then validate that incoming data matches that shape.


## what is React-Hook Form 
1.React Hook Form is a lightweight library for handling forms in React using React Hooks.


##  Resolver 
1.A Resolve is a translator or bridge between the React Hook form and validation library like zod it tells React Hook form "Hey before submitting, send your form data to this library (zod) so it can check if everything is correct 

# Example of it 
                import { useForm } from "react-hook-form";
                import { z } from "zod";
                import { zodResolver } from "@hookform/resolvers/zod";

                // 1. Create schema
                const schema = z.object({
                email: z.string().email("Invalid email"),
                password: z.string().min(6, "Password must be at least 6 characters"),
                });

                export default function MyForm() {
                // 2. Pass resolver to useForm
                const { register, handleSubmit, formState: { errors } } = useForm({
                    resolver: zodResolver(schema),
                });

                const onSubmit = (data) => console.log(data);

                return (
                    <form onSubmit={handleSubmit(onSubmit)}>
                    <input {...register("email")} placeholder="Email" />
                    {errors.email && <p>{errors.email.message}</p>}
                    
                    <input {...register("password")} placeholder="Password" />
                    {errors.password && <p>{errors.password.message}</p>}

                    <button type="submit">Submit</button>
                    </form>
                );
                }

1. we use this because we do not check it manullly the lenght of the password or the type of the password or email etc 


# Suspense 
1.Suspense is a React component that lets you “wait” for some code or data to load before rendering part of your UI.
2.It helps you show a fallback UI (like a loader or spinner) while something is loading.



# In lib/inngest/function.js where  we use the step.ai.wrap()\
1.step.ai.wrap() is a helper function that i provided by the inggest which help us to call the ai models that we use inside our project like open ai , gemini 
2.we use because we do not neet to manually handle the api like Api erros  , Retries , Loggin , Instrumentation  all this is handle by the step.ai.wrap() automatically 


# Revalidation in the next js 
1.Revalidation means Tell Next.js to throw away the cached/static data for a page or API route and fetch fresh data next time it’s requested.
2.Revalidation refreshes the cached/static data, not that it always ignores cache every time.