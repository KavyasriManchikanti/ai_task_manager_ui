import { useState, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import axios from "axios";

function EditTask() {

  const navigate = useNavigate();
  const { id } = useParams();

  const [task, setTask] = useState({
  title: "",
  description: "",
  priority: "",
  status: "",
  dueDate: ""
});

useEffect(() => {

  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/");
    return;
  }

  fetchTask();

}, []);

const fetchTask = async () => {
  try {

    const token = localStorage.getItem("token");

const response = await axios.get(
  `http://localhost:8080/users/tasks/edit/${id}`,
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

    setTask(response.data);

  } catch (error) {
    console.log(error);
  }
};

  const handleChange = (e) => {
    setTask({
      ...task,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
  e.preventDefault();

  try {

    const token = localStorage.getItem("token");

await axios.put(
  `http://localhost:8080/users/tasks/edit/${id}`,
  task,
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

    alert("Task Updated Successfully");

    navigate("/dashboard");

  } catch (error) {

    console.log(error);

  }
};

  return (
    <div className="min-h-screen bg-gray-100 p-8">

      <div className="max-w-2xl mx-auto bg-white p-8 rounded-xl shadow">

        <h1 className="text-3xl font-bold mb-6">
          Edit Task
        </h1>

        <form onSubmit={handleSubmit}>

          <div className="mb-4">
            <label className="block mb-2">
              Title
            </label>

            <input
              type="text"
              name="title"
              value={task.title}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">
              Description
            </label>

            <textarea
              name="description"
              value={task.description}
              onChange={handleChange}
              className="w-full border p-3 rounded"
              rows="4"
            />
          </div>

          <div className="mb-4">
            <label className="block mb-2">
              Priority
            </label>

            <select
              name="priority"
              value={task.priority}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            >
              <option>LOW</option>
              <option>MEDIUM</option>
              <option>HIGH</option>
            </select>
          </div>

          <div className="mb-4">
            <label className="block mb-2">
              Status
            </label>

            <select
              name="status"
              value={task.status}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            >
              <option>TODO</option>
              <option>IN_PROGRESS</option>
              <option>DONE</option>
            </select>
          </div>

          <div className="mb-6">
            <label className="block mb-2">
              Due Date
            </label>

            <input
              type="date"
              name="dueDate"
              value={task.dueDate}
              onChange={handleChange}
              className="w-full border p-3 rounded"
            />
          </div>

          <div className="flex gap-4">

            <button
              type="submit"
              className="bg-green-600 text-white px-5 py-3 rounded"
            >
              Update Task
            </button>

            <button
              type="button"
              onClick={() => navigate("/dashboard")}
              className="bg-gray-500 text-white px-5 py-3 rounded"
            >
              Cancel
            </button>

          </div>

        </form>

      </div>

    </div>
  );
}

export default EditTask;