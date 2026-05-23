import connectDB from "@/lib/database";
import Todo from "@/model/Todo.model";
import { NextResponse } from "next/server";

export async function POST(request){
    const {title, description} = await request.json(); //Va dans l’objet JSON reçu et récupère title et description.
    await connectDB();
    const todo = await Todo.create({title, description});
    return NextResponse.json({
        message: "Todo created successfully",
        todo: todo
    });
}

/*
{
  "message": "Todo created successfully",
  "todo": {
    "_id": "123abc",
    "title": "Apprendre Next.js",
    "description": "Comprendre les API routes"
  }
}
*/

export async function GET(){
  await connectDB();
  const todos = await Todo.find();
  return NextResponse.json({
    todos: todos
  });
}

export async function DELETE(request){
  console.log("DELETE request received:", request);
  const id = request.nextUrl.searchParams.get("id"); //Récupère l'id de la requête
  await connectDB();
  await Todo.findByIdAndDelete(id); //Supprime le todo correspondant à l'id
  return NextResponse.json({
    message: "Todo deleted successfully"
  });
}


export async function PUT(request){
  const {id, title, description} = await request.json(); //Récupère l'id, le titre et la description de la requête
  await connectDB();
  const updateTodo = await Todo.findByIdAndUpdate(
    id,{
     title,
      description
    }, {new: true}
  )
  return NextResponse.json({
    message: "Todo updated successfully",
    todo: updateTodo
  });
}