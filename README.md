## TODO APPLICATION
```
TODO
├─ README.md
├─ backend
│  ├─ app
│  │  ├─ database.py
│  │  ├─ main.py
│  │  ├─ models.py
│  │  ├─ routes
│  │  │  └─ todo.py
│  │  └─ schemas.py
│  ├─ .env
│  └─ requirements.txt
└─ frontend
   ├─ README.md
   ├─ eslint.config.js
   ├─ index.html
   ├─ package-lock.json
   ├─ package.json
   ├─ public
   │  ├─ favicon.svg
   │  └─ icons.svg
   ├─ src
   │  ├─ App.css
   │  ├─ App.jsx
   │  ├─ assets
   │  │  ├─ hero.png
   │  │  ├─ react.svg
   │  │  └─ vite.svg
   │  ├─ components
   │  │  ├─ TodoForm.jsx
   │  │  ├─ TodoItem.jsx
   │  │  └─ TodoList.jsx
   │  ├─ index.css
   │  ├─ main.jsx
   │  └─ services
   │     └─ api.js
   └─ vite.config.js

```

### how to run
```
mkdir todo-app
cd todo-app

mkdir backend
mkdir frontend

cd frontend

npm create vite@latest . -- --template react

npm install
npm install axios
```
```
# Terminal 1
cd backend
uvicorn app.main:app --reload

# Terminal 2
cd frontend
npm run dev
```