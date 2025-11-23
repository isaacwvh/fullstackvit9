import React from "react";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";

function App() {
  return (
    <div className="bg-light min-vh-100">
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-md-8 col-lg-6">
            <div className="card shadow-sm">
              <div className="card-body">
                <h1 className="card-title text-center mb-4">
                  To-Do List
                </h1>

                {/* Form to add tasks */}
                <TaskForm />

                <hr />

                {/* List of tasks */}
                <TaskList />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default App;
