import { useContext, useState } from "react";
import AuthContext from "../context/AuthContext";
import ProfileModal from "../components/ProfileModal";
import { Plus, Search, LogOut, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

export default function Dashboard() {
  const auth = useContext(AuthContext);

  const user = auth?.user || {};
  const logout = auth?.logout || (() => {});

  const [tasks, setTasks] = useState([]);
  const [search, setSearch] = useState("");

  const [showTaskModal, setShowTaskModal] = useState(false);
  const [showProfileModal, setShowProfileModal] = useState(false);

  const [title, setTitle] = useState("");
  const [status, setStatus] = useState("To Do");
  const [priority, setPriority] = useState("Medium");

  const [userData, setUserData] = useState(user);

  // ================= ADD TASK =================
  const handleAddTask = () => {
    if (!title.trim()) return;

    const newTask = {
      _id: Date.now(),
      title,
      status,
      priority,
    };

    setTasks((prev) => [...prev, newTask]);
    setTitle("");
    setStatus("To Do");
    setPriority("Medium");
    setShowTaskModal(false);

    toast.success("Task added successfully");
  };

  // ================= DELETE TASK =================
  const handleDeleteTask = (id) => {
    setTasks((prev) => prev.filter((task) => task._id !== id));
    toast.success("Task deleted");
  };

  // ================= COMPLETE TASK =================
  const handleCompleteTask = (id) => {
    setTasks((prev) =>
      prev.map((task) =>
        task._id === id ? { ...task, status: "Done" } : task,
      ),
    );

    toast.success("🎉 Task Completed!");
  };

  // ================= SEARCH FILTER =================
  const filteredTasks = tasks.filter((task) =>
    task.title.toLowerCase().includes(search.toLowerCase()),
  );

  const getBadgeColor = (type, value) => {
    if (type === "status") {
      if (value === "To Do") return "bg-yellow-100 text-yellow-700";
      if (value === "In Progress") return "bg-blue-100 text-blue-700";
      if (value === "Done") return "bg-green-100 text-green-700";
    }

    if (type === "priority") {
      if (value === "Low") return "bg-gray-200 text-gray-700";
      if (value === "Medium") return "bg-orange-100 text-orange-700";
      if (value === "High") return "bg-red-100 text-red-700";
    }

    return "";
  };

  return (
    <div className="min-h-screen bg-gray-100">
      {/* NAVBAR */}
      <div className="flex justify-between items-center px-8 py-4 bg-white shadow">
        <div className="flex items-center gap-3">
          <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white w-10 h-10 rounded-lg flex items-center justify-center">
            <CheckCircle2 size={20} />
          </div>
          <h1 className="text-xl font-bold">TaskFlow</h1>
        </div>

        <div className="flex items-center gap-4">
          <span className="font-medium">{userData?.name}</span>
          <button
            onClick={logout}
            className="flex items-center gap-2 text-red-500"
          >
            <LogOut size={16} /> Logout
          </button>
        </div>
      </div>

      <div className="flex gap-8 p-8">
        {/* PROFILE */}
        <div className="w-80 bg-white p-6 rounded-2xl shadow-md">
          <div className="flex justify-between mb-4">
            <h2 className="font-semibold">Profile</h2>
            <button
              onClick={() => setShowProfileModal(true)}
              className="text-blue-600 text-sm"
            >
              Edit
            </button>
          </div>

          <div className="flex items-center gap-4">
            <div className="bg-blue-100 text-blue-600 w-14 h-14 rounded-full flex items-center justify-center font-bold">
              {userData?.name?.charAt(0)}
            </div>

            <div>
              <p className="font-medium">{userData?.name}</p>
              <p className="text-sm text-gray-500">{userData?.email}</p>
              {userData?.bio && (
                <p className="text-sm mt-1 text-gray-600">{userData.bio}</p>
              )}
            </div>
          </div>
        </div>

        {/* TASK SECTION */}
        <div className="flex-1">
          <div className="bg-white p-6 rounded-2xl shadow-md">
            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
              <h2 className="font-semibold text-lg">Tasks</h2>

              <button
                onClick={() => setShowTaskModal(true)}
                className="flex items-center gap-2 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-4 py-2 rounded-lg hover:opacity-90"
              >
                <Plus size={16} /> Add New Task
              </button>
            </div>

            {/* SEARCH */}
            <div className="flex items-center gap-3 border p-2 rounded-lg mb-6">
              <Search size={16} className="text-gray-400" />
              <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="flex-1 outline-none"
              />
            </div>

            {/* TASK LIST */}
            {filteredTasks.length === 0 ? (
              <div className="text-center text-gray-400 py-16">
                No tasks found.
              </div>
            ) : (
              <div className="space-y-4">
                {filteredTasks.map((task) => (
                  <div
                    key={task._id}
                    className="p-4 border rounded-xl flex justify-between items-center"
                  >
                    <div>
                      <p
                        className={`font-medium ${
                          task.status === "Done"
                            ? "line-through text-gray-400"
                            : ""
                        }`}
                      >
                        {task.title}
                      </p>

                      <div className="flex gap-3 mt-2">
                        <span
                          className={`px-3 py-1 text-xs rounded-full ${getBadgeColor(
                            "status",
                            task.status,
                          )}`}
                        >
                          {task.status}
                        </span>

                        <span
                          className={`px-3 py-1 text-xs rounded-full ${getBadgeColor(
                            "priority",
                            task.priority,
                          )}`}
                        >
                          {task.priority}
                        </span>

                        {task.status === "Done" && (
                          <span className="text-green-600 text-xs font-medium">
                            ✅ Task Completed
                          </span>
                        )}
                      </div>
                    </div>

                    <div className="flex gap-3">
                      {task.status !== "Done" && (
                        <button
                          onClick={() => handleCompleteTask(task._id)}
                          className="text-green-600 text-sm"
                        >
                          Complete
                        </button>
                      )}

                      <button
                        onClick={() => handleDeleteTask(task._id)}
                        className="text-red-500 text-sm"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* TASK MODAL */}
      {showTaskModal && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center">
          <div className="bg-white p-6 rounded-2xl w-96 shadow-xl space-y-4">
            <h2 className="font-semibold text-lg">Add New Task</h2>

            <input
              type="text"
              placeholder="Task title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full border p-2 rounded-lg"
            />

            <select
              value={status}
              onChange={(e) => setStatus(e.target.value)}
              className="w-full border p-2 rounded-lg"
            >
              <option>To Do</option>
              <option>In Progress</option>
              <option>Done</option>
            </select>

            <select
              value={priority}
              onChange={(e) => setPriority(e.target.value)}
              className="w-full border p-2 rounded-lg"
            >
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>

            <div className="flex justify-end gap-3 pt-2">
              <button
                onClick={() => setShowTaskModal(false)}
                className="text-gray-600"
              >
                Cancel
              </button>

              <button
                onClick={handleAddTask}
                className="bg-blue-600 text-white px-4 py-2 rounded-lg"
              >
                Add
              </button>
            </div>
          </div>
        </div>
      )}

      {showProfileModal && (
        <ProfileModal
          user={userData}
          onClose={() => setShowProfileModal(false)}
          onUpdate={setUserData}
        />
      )}
    </div>
  );
}
