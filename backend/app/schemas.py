from pydantic import BaseModel
from typing import Optional

class Todo(BaseModel):
    title: str
    description: Optional[str] = ""
    completed: bool = False
    priority: str = "Medium"
    category: str = "General"
    due_date: Optional[str] = None