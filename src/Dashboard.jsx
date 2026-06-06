import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import AuditTrailModal from "./AuditTrailModal"; 


function Dashboard() {
    const navigate = useNavigate();
  const [tasks, setTasks] = useState([]);
  const [auditTask, setAuditTask] = useState(null); // holds task when modal is open
  useEffect(() => {

  const token = localStorage.getItem("token");

  if (!token) {
    navigate("/");
  }

  fetchTasks();

}, []);

const fetchTasks = async () => {
  try {
    const token = localStorage.getItem("token");
    console.log("token is:",token);
const response = await axios.get(
  "http://localhost:8080/users/tasks/get",
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

    setTasks(response.data);

  } catch (error) {
    console.log(error);
  }
};




  const totalTasks = tasks.length;

  const pendingTasks = tasks.filter(
    task => task.status === "TODO"
  ).length;

  const inProgressTasks = tasks.filter(
    task => task.status === "IN_PROGRESS"
  ).length;

  const completedTasks = tasks.filter(
    task => task.status === "DONE"
  ).length;

 const handleDelete = async (id) => {
  try {

    const token = localStorage.getItem("token");
    console.log("token is:",token);

await axios.delete(
  `http://localhost:8080/users/tasks/delete/${id}`,
  {
    headers: {
      Authorization: `Bearer ${token}`
    }
  }
);

    fetchTasks();

  } catch (error) {
    console.log(error);
  }
};

  const handleEdit = (id) => {
    alert(`Edit Task ${id}`);
  };

const handleLogout = () => {
  localStorage.removeItem("token");
  localStorage.removeItem("email");
  navigate("/");
};

  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <div className="bg-white shadow-md px-8 py-4 flex justify-between items-center"
      onClick={() => navigate("/ai-generate")}>
        <h1 className="text-2xl font-bold text-blue-600">
          AI Task Manager
        </h1>

        <button onClick={handleLogout} className="bg-red-500 text-white px-4 py-2 rounded-lg">
          Logout
        </button>
      </div>

      <div className="p-8">

        <h2 className="text-3xl font-bold mb-6">
  Welcome {localStorage.getItem("email")} 👋
</h2>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500 mb-2">
              Total Tasks
            </h3>
            <p className="text-3xl font-bold">
              {totalTasks}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500 mb-2">
              Pending
            </h3>
            <p className="text-3xl font-bold text-yellow-500">
              {pendingTasks}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500 mb-2">
              In Progress
            </h3>
            <p className="text-3xl font-bold text-blue-500">
              {inProgressTasks}
            </p>
          </div>

          <div className="bg-white p-6 rounded-xl shadow">
            <h3 className="text-gray-500 mb-2">
              Completed
            </h3>
            <p className="text-3xl font-bold text-green-500">
              {completedTasks}
            </p>
          </div>

        </div>

        {/* Action Buttons */}
        <div className="flex gap-4 mb-8">

          <button   onClick={() => navigate("/create-task")}
  className="bg-blue-600 text-white px-5 py-3 rounded-lg"
>
            + Create Task
          </button>

          <button onClick={() => {
                   console.log("AI Button Clicked");
                   navigate("/ai-generate");}} className="bg-purple-600 text-white px-5 py-3 rounded-lg hover:bg-purple-700">
            AI Generate Task
          </button>

        </div>

        {/* Tasks Table */}
        <div className="bg-white rounded-xl shadow overflow-hidden">

          <div className="p-5 border-b">
            <h3 className="text-xl font-semibold">
              My Tasks
            </h3>
          </div>

          <table className="w-full">

            <thead className="bg-gray-100">

              <tr>
                <th className="text-left p-4">Title</th>
                <th className="text-left p-4">Priority</th>
                <th className="text-left p-4">Status</th>
                <th className="text-left p-4">Due Date</th>
                <th className="text-left p-4">Actions</th>
              </tr>

            </thead>

            <tbody>

              {tasks.map(task => (

                <tr
                  key={task.id}
                  className="border-b hover:bg-gray-50"
                >
                  <td className="p-4">
                    {task.title}
                  </td>

                  <td className="p-4">
                    {task.priority}
                  </td>

                  <td className="p-4">
                    {task.status}
                  </td>

                  <td className="p-4">
                    {task.dueDate}
                  </td>

                  <td className="p-4">

                    <button
  onClick={() => navigate(`/edit-task/${task.id}`)}
  className="bg-green-500 text-white px-3 py-1 rounded mr-2"
>
  Edit
</button>



                    <button
                      onClick={() => handleDelete(task.id)}
                      className="bg-red-500 text-white px-3 py-1 rounded ml-2"
                    >
                      Delete
                    </button>

                    <button
  onClick={() => setAuditTask(task)}
  className="bg-purple-500 text-white px-3 py-1 rounded mr-2"
>
  History
</button>

                  </td>

                </tr>

              ))}

            </tbody>

          </table>

        </div>

      </div>
      {/* ✅ Add it RIGHT HERE — before the final closing div */}
      {auditTask && (
        <AuditTrailModal
          task={auditTask}
          onClose={() => setAuditTask(null)}
        />
      )}

    </div>
  );
}

export default Dashboard;