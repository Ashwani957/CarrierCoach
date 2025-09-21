import {z} from "zod"

export const onboardingSchema=z.object({
    industry:z.string({
        required_error:"Please select and industry "
    }),
     subIndustry:z.string({
        required_error:"Please select a specilization "
    }),
    bio:z.string().max(500).optional(),
    experience:z
    .string()
    .transform((val)=>parseInt(val,10))
    .pipe(
        z
        .number()
        .min(0,"Experience must be at least 0 years")
        .max(50,"Experience cannot exceed 50 years")
    ),
    skills:z.string().transform((val)=>
    val
    ? val
        .split(",")
        .map((skill)=>skill.trim())
        .filter(Boolean)
        :undefined
),
})


// validation schema for the resume 



export const contactSchema=z.object({
    email:z.string().email("Invalid email address"),
    mobile:z.string().optional(),
    linkedin:z.string().optional(),
    twitter:z.string().optional(),
})

// Entry schema means work experirence somethign like this 
// refine is used to add some custom validation logic in the schema 

export const entrySchema=z.object({
    title:z.string().min(1,"Title is required"),
    organization:z.string().min(1,"Organization is required"),
    startDate:z.string().min(1,"Start date is requried "),
    endDate:z.string().optional(),
    description:z.string().min(1,"Description is required"),
    current:z.boolean().default(false)
}).refine((data)=>{
if(!data.current && !data.endDate){
    return false ; 
}
return true ; 
},
{
    message:"End date is required unless this is your current position ",
    path:["endDate"]

}


)


// Here we combine the two schema entry schema or contact schema 

export const resumeSchema=z.object({
    contactInfo:contactSchema,
    summary:z.string().min(1,"Professional summary is required"),
    skills:z.string().min(1,"Skill are requried"),
    experience:z.array(entrySchema),
    education:z.array(entrySchema),
    projects:z.array(entrySchema),


})

// schema for Cover-letter


export const coverLetterSchema=z.object({
   companyName:z.string().min(1,"Company name is requried"),
   jobTitle:z.string().min(1,"Job title is requried"),
   jobDescription:z.string().min(1,"Job description is requried"),

});