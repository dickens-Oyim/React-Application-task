import { useEffect, useState } from "react";
import "./index.css";

const baseUrl = "https://jsonplaceholder.typicode.com/todos";

const App = () => {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [submittedTask, setSubmittedTask] = useState({});
  const [todos, setTodos] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();

    const newTask = { title, description };

    fetch(baseUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(newTask),
    })
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed");
        }
        return response.json();
      })
      .then((data) => {
        setSubmittedTask(data);
        alert("Task submitted successfully");

        // Clear inputs so placeholders remain visible
        setTitle("");
        setDescription("");
      })
      .catch((error) => console.log(error));
  };

  useEffect(() => {
    fetch(baseUrl)
      .then((res) => {
        if (!res.ok) {
          throw new Error("Failed");
        }
        return res.json();
      })
      .then((data) => {
        setTodos(data);
        console.log("Data from API >> ", data);
      })
      .catch((error) => console.error(error));
  }, []);

  const tasks = [submittedTask, ...todos];

  return (
    <div className="min-h-screen bg-gray-950 text-gray-100 flex flex-col items-center justify-center p-6">
      <h1 className="text-5xl font-extrabold text-center text-indigo-500 mb-10 tracking-wide">
        Task Management Application
      </h1>

      <div className="w-full max-w-2xl bg-gray-900 p-8 rounded-xl shadow-lg">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div>
            <label htmlFor="title" className="block text-gray-300 font-semibold mb-2">
              Title of the Task
            </label>
            <input
              id="title"
              type="text"
              placeholder="Enter task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-gray-800 text-gray-200 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          <div>
            <label htmlFor="description" className="block text-gray-300 font-semibold mb-2">
              Description of the Task
            </label>
            <input
              id="description"
              type="text"
              placeholder="Enter task description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-700 bg-gray-800 text-gray-200 focus:ring-2 focus:ring-indigo-400 focus:outline-none"
            />
          </div>

          <button
            type="submit"
            className="w-full py-3 bg-indigo-600 text-white font-bold rounded-lg shadow-md hover:bg-indigo-700 transition duration-300"
          >
            Submit Task
          </button>
        </form>

        <div className="mt-10">
          <h2 className="text-2xl font-bold text-gray-200 mb-4">Submitted Task</h2>
          <div className="bg-gray-800 p-4 rounded-lg text-indigo-300 font-semibold">
            {submittedTask.title} : {submittedTask.description}
          </div>

          <h2 className="text-2xl font-bold text-gray-200 mt-6 mb-2">Data from API</h2>
          <ol className="bg-gray-800 p-4 rounded-lg text-green-400 font-semibold space-y-2">
            {tasks.map((task, index) => (
              <li key={index}>{task.title}</li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
};

export default App;
