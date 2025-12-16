import prisma from "@/app/liv/prisma";
import { NextResponse } from "next/server";

export async function POST(req,res){
    try{

        const data=await req.json()
        console.log(data)
        const response = await prisma.user.create({
            data:{...data}
        })
        return NextResponse.json({status:"success",data:response})  
    }
    catch(e){
        return NextResponse.json({status:"fail"})
    }
}

export async function GET(req,res){
    try{
        const response =await prisma.user.findMany();
        return NextResponse.json({status:"success",data:response})
    }
    catch(e){
        return NextResponse.json({status:"fail"})
    }
}