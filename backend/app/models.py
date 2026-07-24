def todo_helper(todo) -> dict:
    return {
        "id": str(todo["_id"]),
        "title": todo.get("title"),
        "description": todo.get("description", ""),
        "completed": todo.get("completed", False),
        "priority": todo.get("priority", "Medium"),
        "category": todo.get("category", "General"),
        "due_date": todo.get("due_date"),
        "created_at": todo.get("created_at")
    }