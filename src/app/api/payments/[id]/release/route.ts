import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { db } from "@/lib/db";
export async function POST(request:Request,{params}:{params:Promise<{id:string}>}){const session=await getServerSession(authOptions);if(!session||session.user.role!=="STUDENT")return NextResponse.json({error:"Student login required."},{status:401});const {id}=await params;const payment=await db.payment.findFirst({where:{id,payerId:session.user.id,status:"HELD"}});if(!payment)return NextResponse.json({error:"Held payment not found."},{status:404});await db.$transaction([db.payment.update({where:{id},data:{status:"RELEASED"}}),db.project.update({where:{id:payment.projectId},data:{status:"COMPLETED"}})]);return NextResponse.json({ok:true,message:"Demo escrow released. No real funds were transferred."});}
