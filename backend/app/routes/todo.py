from fastapi import APIRouter
from app.database import todo_collection
from app.schemas import Todo
from app.models import todo_helper
from bson import ObjectId

router = APIRouter()


#create
@router.post("/")
async def create_todo(todo: Todo):

    result = await todo_collection.insert_one(
        todo.dict()
    )

    created = await todo_collection.find_one(
        {"_id": result.inserted_id}
    )

    return todo_helper(created)


#read all
@router.get("/")
async def get_todos():

    todos = []

    async for todo in todo_collection.find():
        todos.append(todo_helper(todo))

    return todos

#read one
@router.get("/{id}")
async def get_todo(id: str):

    todo = await todo_collection.find_one(
        {"_id": ObjectId(id)}
    )

    return todo_helper(todo)


#update
@router.put("/{id}")
async def update_todo(id: str, todo: Todo):

    await todo_collection.update_one(
        {"_id": ObjectId(id)},
        {"$set": todo.dict()}
    )

    updated = await todo_collection.find_one(
        {"_id": ObjectId(id)}
    )

    return todo_helper(updated)


#delete
@router.delete("/{id}")
async def delete_todo(id: str):

    await todo_collection.delete_one(
        {"_id": ObjectId(id)}
    )

    return {"message": "Todo deleted"}