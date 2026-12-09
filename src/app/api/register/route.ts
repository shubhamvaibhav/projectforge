import { NextResponse } from "next/server";
import { z } from "zod";
import { hash } from "bcryptjs";
import { db } from "@/lib/db";
const schema=z.object({name:z.string().min(2).max(80),email:z.string().email(),password:z.string().min(8),role:z.enum(["STUDENT","DEVELOPER"])});
export async function POST(request:Request){const parsed=schema.safeParse(await request.json());if(!parsed.success)return NextResponse.json({error:"Please check your details and try again."},{status:400});const {name,email,password,role}=parsed.data;try{await db.user.create({data:{name,email,passwordHash:await hash(password,12),role}});return NextResponse.json({ok:true},{status:201});}catch{return NextResponse.json({error:"An account with that email already exists."},{status:409});}}
