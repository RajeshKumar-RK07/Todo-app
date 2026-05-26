# Full Stack Todo Application (C# .NET & React)

This is a complete Full Stack Todo Application built to satisfy the requirements for CRUD operations, search, category filtering, priority levels, and elegant exception handling. 

## Tech Stack
- **Backend**: C# .NET 8.0 Web API (Entity Framework Core, SQLite)
- **Frontend**: React.js (with custom modern CSS)

## Features Included
1. **CRUD Operations**: Create, read, update, and delete todo items.
2. **Search**: Filter your tasks by keyword.
3. **Priority Levels**: Categorize tasks by High, Medium, or Low priority.
4. **Categories**: Categorize tasks as 'Work' or 'Personal' and filter them using dedicated buttons.
5. **Exception Handling**: Global backend middleware catches exceptions gracefully, and the frontend handles and displays errors without crashing.
6. **Premium UI**: The React frontend features a beautiful, responsive dark-mode glassmorphism design.

## How to Run the Project

### 1. Run the Backend (C# .NET API)
1. Open a terminal and navigate to the `TodoApi` folder:
   ```bash
   cd TodoApi
   ```
2. Apply the database migrations (this creates the local SQLite database):
   ```bash
   dotnet ef database update
   ```
   *(Note: If you don't have the EF Core tools installed, you can install them via `dotnet tool install --global dotnet-ef`)*
3. Start the API server:
   ```bash
   dotnet run
   ```
   The backend will start on `http://localhost:5000` (or `https://localhost:5001`).

### 2. Run the Frontend (React App)
1. Open a **new** separate terminal and navigate to the `todo-client` folder:
   ```bash
   cd todo-client
   ```
2. Install the necessary NPM packages:
   ```bash
   npm install
   ```
3. Start the React application:
   ```bash
   npm start
   ```
   The application will automatically open in your browser at `http://localhost:3000`.

---
*Developed as a project submission.*
