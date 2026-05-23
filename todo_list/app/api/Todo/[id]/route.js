import connectDB from "@/lib/database";
import Todo from "@/model/Todo.model";
import { NextResponse } from "next/server";


export async function GET(request, {params}){
    console.log("GET request received with params:", params);
    const {id} = await params; //Récupère l'id de la requête
    await connectDB();
    const todo = await Todo.findById(id); //Récupère le todo correspondant à l'id
    return NextResponse.json({
        todo: todo
    });
}