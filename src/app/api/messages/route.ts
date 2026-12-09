import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { z } from "zod";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
const schema=z.object({projectId:z.string(),recipientId:z.string(),body:z.string().min(1).max(5000)});
export async function POST(request:Request){const session=await getServerSession(authOptions);if(!session)return NextResponse.json({error:"Login required."},{status:401});const parsed=schema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Message is required."},{status:400});const {projectId,recipientId,body}=parsed.data;const project=await db.project.findFirst({where:{id:projectId,OR:[{studentId:session.user.id},{proposals:{some:{developerId:session.user.id,status:"ACCEPTED"}}}]}});if(!project)return NextResponse.json({error:"You are not a participant in this project."},{status:403});if(recipientId===session.user.id)return NextResponse.json({error:"Cannot send a message to yourself."},{status:400});const message=await db.message.create({data:{projectId,senderId:session.user.id,recipientId,body}});await db.notification.create({data:{userId:recipientId,title:"New project message",body:"You have a new message about your project.",href:`/dashboard/${session.user.role.toLowerCase()}/messages`}});return NextResponse.json(message,{status:201});}
