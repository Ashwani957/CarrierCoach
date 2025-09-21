
"use server"
import {auth} from "@clerk/nextjs/server"
import {db} from '../lib/prisma'
import {GoogleGenerativeAI} from "@google/generative-ai"


const genAI=new GoogleGenerativeAI(process.env.GEMINI_API_KEY);

const model=genAI.getGenerativeModel({
    model:"gemini-1.5-flash",
})

export async function generateCoverLetter(data)
{
    const {userId}=await auth(); 
    if(!userId) throw new Error("Unauthourized");

    const user=await db.user.findUnique({
        where:{
            clerkUserId:userId,

        },
        select:{
            id:true,
            name:true, 
            industry:true,
        }
    });
    if(!user) throw new Error("User Not found");
const prompt=`
You are a highly skilled professional cover letter writer. Your task is to craft a complete and professional cover letter in markdown format. Do not use any placeholder text or instructional phrases. The letter must be ready to be used immediately by the candidate.

---

**Candidate Information:**
- Name: ${user.name}
- Email: ${user.email}
- Phone Number: ${user.phone}
- Industry: ${user.industry}
- Years of Experience: ${user.experience}
- Skills: ${user.skills?.join(", ")}
- Professional Background/Bio: ${user.bio}
- Relevant Past Achievements (provide a short, specific achievement): ${user.achievement}

**Job and Company Information:**
- Position: ${data.jobTitle}
- Company: ${data.companyName}
- Job Description: ${data.jobDescription}

---

**Cover Letter Instructions:**
1.  **Format:** Use proper business letter formatting in markdown. Include a clear header with the candidate's contact information and the current date.
2.  **Tone:** Maintain a professional, enthusiastic, and confident tone.
3.  **Content:**
    * **Opening Paragraph:** Start with a strong hook that expresses genuine enthusiasm for the specific position at the specific company.
    * **Body Paragraphs:**
        * **Relate Skills to Job:** Directly connect the candidate's skills and professional background to the key requirements and duties mentioned in the **Job Description**.
        * **Provide a Specific Example:** Incorporate the provided achievement as a concrete example of the candidate's past success. Describe the project, their role, and the positive outcome using a quantifiable metric (e.g., increased efficiency by X%, saved X hours, or improved user engagement by X%).
        * **Demonstrate Understanding:** Show a clear understanding of the company's mission, values, or goals, and explain how the candidate's values and expertise align with them.
    * **Closing Paragraph:** Reiterate interest in the position and include a strong call to action (e.g., expressing eagerness for an interview).
4.  **Constraints:**
    * Keep the entire letter concise (under 400 words).
    * **Crucially, do not use any placeholder text.** All generated content must be complete and specific to the provided data. For example, instead of '[Your Name]', use 'John Doe' (or whatever is provided in ${user.name}).
    * **Do not include instructions or prompts within the final output.**

Create a professional cover letter based on all the information and instructions provided.
`;

 try{
    const result =await model.generateContent(prompt);
    const content=result.response.text().trim();


    const coverLetter=await db.coverLetter.create({
        data:{
            content,
            jobDescription:data.jobDescription,
            companyName:data.companyName,
            jobTitle:data.jobTitle,
            status:"completed",
            userId:user.id,
        },
    });
    return coverLetter;
 }
 catch(error){
    console.error("Error generating cover Letter:",error.message);
    throw new Error ("Failed to generate the cover Letter ");
 }
}


// Here we get the cover Letter
export async function getCoverLetters(){
    const {userId}=await auth(); 
    if(!userId) throw new Error("Unauthourized");

    const user=await db.user.findUnique({
        where:{
            clerkUserId:userId
        },
    });

    if(!user) throw new Error ("user  Not found")

        return await db.coverLetter.findMany({
            where:{
                userId:user.id,
            },
            orderBy:{
                createdAt:"desc"
            }
        })
}

// get cover letter By Id 

export async function getCoverLetter(id){
    const {userId}=await auth(); 
    if(!userId) throw new Error ("unauthourized");
    const user=await db.user.findUnique({
        where:{clerkUserId:userId},

    });

    if(!user) throw new Error("User Not fonund ")
        return await db.coverLetter.findUnique({
    where:{
        id,
        userId:user.id,
    }})
}

// Delete coverLetter by Id 

export async function deleteCoverLetter(id){
    const {userId}=await auth(); 
    if(!userId) throw new Error ("Unauthourized");
    const user=await db.user.findUniuqe({
        where:{
            clerkUserId:userId
        },
        select:{
            id
        }
    });
    if(!user) throw new Error ("User not found")

        return await db.coverLetter.delete({
           where:{
            id,
            userId:user.id
           } 
        })
}