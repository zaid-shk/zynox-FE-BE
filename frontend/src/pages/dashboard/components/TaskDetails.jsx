import React, { useState } from "react";
import {
  ArrowLeft,
  CalendarDays,
  Check,
  CircleAlert,
  Clock3,
  Edit3,
  MessageSquare,
  MoreHorizontal,
  Trash2,
  User,
  X,
  Save,
} from "lucide-react";
import { useNavigate, useParams } from "react-router";
import { useTasks } from "../../../hooks/redux";
import { deleteTaskApi, editTaskApi } from "../../../api/Tasks";
import { useDispatch } from "react-redux";
import { deleteTask, updateTask } from "../../../redux/slices/taskSlice";

const TaskDetails = () => {
  const navigate = useNavigate();
  const { taskId } = useParams();
  const dispatch = useDispatch();

  const tasks = useTasks();
  const task = tasks.find((item) => item._id === taskId);

  const [showEditModal, setShowEditModal] = useState(false);

  const [formData, setFormData] = useState({
    title: "",
    description: "",
    status: "",
    priority: "",
    dueDate: "",
  });

  console.log(formData);

  const tasksEdit = async (e) => {
    e.preventDefault();
    const editTasks = await editTaskApi(taskId, formData);
    console.log(editTasks);
    dispatch(updateTask(editTasks));

    // showEditModal(true);
  };

  const deleteTaskHandler = async () => {
    const DeleteTask = await deleteTaskApi(taskId);
    console.log(DeleteTask);
    dispatch(deleteTask(taskId));
    navigate('/dashboard/tasks')
    
  };

  // Task nahi mila
  if (!task) {
    return (
      <div className="flex min-h-full items-center justify-center px-4">
        <div className="text-center">
          <CircleAlert size={32} className="mx-auto text-gray-600" />

          <h2 className="mt-3 text-lg font-medium text-white">
            Task not found
          </h2>

          <p className="mt-1 text-sm text-gray-500">
            This task does not exist or has been removed.
          </p>

          <button
            type="button"
            onClick={() => navigate(-1)}
            className="mt-5 rounded-md bg-[#ADC6FF] px-4 py-2 text-sm font-medium text-black"
          >
            Go Back
          </button>
        </div>
      </div>
    );
  }

  const statusConfig = {
    todo: {
      label: "To Do",
      className: "bg-gray-500/10 text-gray-400",
      icon: Clock3,
    },

    "in-progress": {
      label: "In Progress",
      className: "bg-yellow-500/10 text-yellow-400",
      icon: Clock3,
    },

    completed: {
      label: "Completed",
      className: "bg-green-500/10 text-green-400",
      icon: Check,
    },
  };

  const priorityConfig = {
    high: "bg-red-500/10 text-red-400",
    medium: "bg-yellow-500/10 text-yellow-400",
    low: "bg-blue-500/10 text-blue-400",
  };

  const StatusIcon = statusConfig[task.status]?.icon || Clock3;

  // -----------------------------
  // Open Edit Modal
  // -----------------------------
  const openEditModal = () => {
    setFormData({
      title: task.title || "",
      description: task.description || "",
      status: task.status || "todo",
      priority: task.priority || "medium",
      dueDate: task.dueDate || "",
    });

    setShowEditModal(true);
  };

  // -----------------------------
  // Form Change
  // -----------------------------
  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // -----------------------------
  // Submit
  // -----------------------------
  const handleSubmit = (e) => {
    e.preventDefault();

    console.log("Task ID:", taskId);
    console.log("Updated Task:", formData);

    // API yaha connect karna
    //
    // const result = await updateTask(taskId, formData);
    // dispatch(updateTaskRedux(result));

    setShowEditModal(false);
  };

  return (
    <div className="min-h-full px-4 py-5 pb-20 sm:px-6 sm:py-6 md:px-8 lg:px-10 lg:py-8">
      {/* ================================================= */}
      {/* TOP BAR */}
      {/* ================================================= */}

      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-sm text-gray-400 transition hover:text-white"
        >
          <ArrowLeft size={17} />
          Back to Tasks
        </button>

        <div className="flex items-center gap-2">
          {/* EDIT */}
          <button
            type="button"
            onClick={openEditModal}
            className="flex h-9 items-center gap-2 rounded-md border border-[#2b2c31] px-3 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
          >
            <Edit3 size={15} />
            Edit
          </button>

          {/* DELETE */}
          <button
            type="button"
            onClick={deleteTaskHandler}
            className="flex h-9 items-center justify-center rounded-md border border-red-500/20 px-3 text-red-400 transition hover:bg-red-500/10"
          >
            <Trash2 size={15} />
          </button>
        </div>
      </div>

      {/* ================================================= */}
      {/* MAIN GRID */}
      {/* ================================================= */}

      <div className="mt-6 grid gap-5 lg:grid-cols-[1fr_320px]">
        {/* ================================================= */}
        {/* LEFT */}
        {/* ================================================= */}

        <div className="space-y-5">
          {/* TASK HEADER */}
          <div className="rounded-xl border border-white/10 bg-[#15181e] p-5 sm:p-6">
            <div className="flex items-start gap-3">
              {/* CHECKBOX */}
              <button
                type="button"
                className={`mt-1 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border ${
                  task.status === "completed"
                    ? "border-green-400 bg-green-400 text-black"
                    : "border-gray-600 hover:border-[#ADC6FF]"
                }`}
              >
                {task.status === "completed" && (
                  <Check size={13} strokeWidth={3} />
                )}
              </button>

              {/* CONTENT */}
              <div className="min-w-0 flex-1">
                <h1 className="text-xl font-semibold text-white sm:text-2xl">
                  {task.title}
                </h1>

                <p className="mt-3 max-w-3xl text-sm leading-6 text-gray-400">
                  {task.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2">
                  {/* STATUS */}
                  <span
                    className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium ${
                      statusConfig[task.status]?.className
                    }`}
                  >
                    <StatusIcon size={13} />

                    {statusConfig[task.status]?.label}
                  </span>

                  {/* PRIORITY */}
                  <span
                    className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize ${
                      priorityConfig[task.priority]
                    }`}
                  >
                    {task.priority} priority
                  </span>

                  {/* PROJECT */}
                  <span className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-gray-400">
                    {task.project?.projectName}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* ================================================= */}
          {/* SUBTASKS */}
          {/* ================================================= */}

          {/* <div className="rounded-xl border border-white/10 bg-[#15181e] p-5 sm:p-6">
            <div className="flex items-center justify-between">
              <div>
                <h2 className="font-medium text-white">
                  Subtasks
                </h2>

                <p className="mt-1 text-xs text-gray-500">
                  2 of 4 completed
                </p>
              </div>

              <span className="text-sm font-medium text-gray-400">
                50%
              </span>
            </div>

            <div className="mt-4 h-1.5 overflow-hidden rounded-full bg-white/5">
              <div className="h-full w-1/2 rounded-full bg-[#ADC6FF]" />
            </div>

            <div className="mt-5 space-y-2">
              {[
                "Create signup API",
                "Create login API",
                "Add JWT middleware",
                "Test protected routes",
              ].map((subtask, index) => (
                <div
                  key={subtask}
                  className="flex items-center gap-3 rounded-lg px-2 py-2.5 hover:bg-white/[0.03]"
                >
                  <button
                    type="button"
                    className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                      index < 2
                        ? "border-green-400 bg-green-400 text-black"
                        : "border-gray-600"
                    }`}
                  >
                    {index < 2 && (
                      <Check size={11} strokeWidth={3} />
                    )}
                  </button>

                  <span
                    className={`text-sm ${
                      index < 2
                        ? "text-gray-500 line-through"
                        : "text-gray-300"
                    }`}
                  >
                    {subtask}
                  </span>
                </div>
              ))}
            </div>
          </div> */}

          {/* ================================================= */}
          {/* ACTIVITY */}
          {/* ================================================= */}

          <div className="rounded-xl border border-white/10 bg-[#15181e] p-5 sm:p-6">
            <div className="flex items-center gap-2">
              <MessageSquare size={17} className="text-gray-400" />

              <h2 className="font-medium text-white">Activity</h2>
            </div>

            <div className="mt-5 space-y-5">
              {/* ACTIVITY 1 */}
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ADC6FF] text-[10px] font-semibold text-black">
                  MZ
                </div>

                <div>
                  <p className="text-sm text-gray-300">
                    <span className="font-medium text-white">
                      Mohammad Zaid
                    </span>{" "}
                    moved this task to{" "}
                    <span className="text-yellow-400">In Progress</span>
                  </p>

                  <p className="mt-1 text-xs text-gray-600">2 hours ago</p>
                </div>
              </div>

              {/* ACTIVITY 2 */}
              <div className="flex gap-3">
                <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#ADC6FF] text-[10px] font-semibold text-black">
                  MZ
                </div>

                <div>
                  <p className="text-sm text-gray-300">
                    <span className="font-medium text-white">
                      Mohammad Zaid
                    </span>{" "}
                    created this task
                  </p>

                  <p className="mt-1 text-xs text-gray-600">Sep 10, 2026</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* ================================================= */}
        {/* RIGHT SIDEBAR */}
        {/* ================================================= */}

        <div className="space-y-5">
          {/* DETAILS */}
          <div className="rounded-xl border border-white/10 bg-[#15181e] p-5">
            <h2 className="font-medium text-white">Details</h2>

            <div className="mt-5 space-y-5">
              {/* ASSIGNEE */}
              <div>
                <p className="text-xs text-gray-500">Assignee</p>

                <div className="mt-2 flex items-center gap-2">
                  <div className="flex h-8 w-8 items-center justify-center rounded-full bg-[#ADC6FF] text-[10px] font-semibold text-black">
                    {task.assignee || "MZ"}
                  </div>

                  <span className="text-sm text-gray-300">
                    {task.assigneeName || "Mohammad Zaid"}
                  </span>
                </div>
              </div>

              {/* DUE DATE */}
              <div>
                <p className="text-xs text-gray-500">Due Date</p>

                <div className="mt-2 flex items-center gap-2 text-sm text-gray-300">
                  <CalendarDays size={15} className="text-gray-500" />

                  {task.dueDate || "No due date"}
                </div>
              </div>

              {/* CREATED */}
              <div>
                <p className="text-xs text-gray-500">Created</p>

                <div className="mt-2 flex items-center gap-2 text-sm text-gray-300">
                  <Clock3 size={15} className="text-gray-500" />

                  {task.createdAt
                    ? new Date(task.createdAt).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })
                    : "Unknown"}
                </div>
              </div>

              {/* PROJECT */}
              <div>
                <p className="text-xs text-gray-500">Project</p>

                <div className="mt-2 text-sm text-[#ADC6FF]">
                  {task.project?.projectName}
                </div>
              </div>
            </div>
          </div>

          {/* QUICK ACTIONS */}
          <div className="rounded-xl border border-white/10 bg-[#15181e] p-5">
            <h2 className="font-medium text-white">Quick Actions</h2>

            <div className="mt-4 space-y-2">
              <button
                type="button"
                onClick={() => console.log("Mark completed:", taskId)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                <Check size={16} />
                Mark as completed
              </button>

              <button
                type="button"
                onClick={() => console.log("Change due date:", taskId)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                <CalendarDays size={16} />
                Change due date
              </button>

              <button
                type="button"
                onClick={() => console.log("Change assignee:", taskId)}
                className="flex w-full items-center gap-3 rounded-md px-3 py-2.5 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                <User size={16} />
                Change assignee
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* ================================================= */}
      {/* EDIT TASK MODAL */}
      {/* ================================================= */}

      {showEditModal && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm"
          onMouseDown={(e) => {
            if (e.target === e.currentTarget) {
              setShowEditModal(false);
            }
          }}
        >
          <div
            className="w-full max-w-lg overflow-hidden rounded-xl border border-white/10 bg-[#15181e] shadow-2xl"
            onMouseDown={(e) => e.stopPropagation()}
          >
            {/* MODAL HEADER */}
            <div className="flex items-center justify-between border-b border-white/10 px-5 py-4">
              <div>
                <h2 className="text-lg font-semibold text-white">Edit Task</h2>

                <p className="mt-0.5 text-xs text-gray-500">
                  Update task details
                </p>
              </div>

              <button
                type="button"
                onClick={() => setShowEditModal(false)}
                className="rounded-md p-1.5 text-gray-500 transition hover:bg-white/5 hover:text-white"
              >
                <X size={18} />
              </button>
            </div>

            {/* FORM */}
            <form onSubmit={tasksEdit} className="p-5">
              <div className="space-y-5">
                {/* TITLE */}
                <div>
                  <label className="text-sm font-medium text-gray-300">
                    Task Title
                  </label>

                  <input
                    type="text"
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    placeholder="Enter task title"
                    className="mt-2 h-10 w-full rounded-md border border-[#2b2c31] bg-[#111318] px-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#ADC6FF]"
                  />
                </div>

                {/* DESCRIPTION */}
                <div>
                  <label className="text-sm font-medium text-gray-300">
                    Description
                  </label>

                  <textarea
                    name="description"
                    value={formData.description}
                    onChange={handleChange}
                    rows={4}
                    placeholder="Enter task description"
                    className="mt-2 w-full resize-none rounded-md border border-[#2b2c31] bg-[#111318] px-3 py-2.5 text-sm leading-6 text-white outline-none placeholder:text-gray-600 focus:border-[#ADC6FF]"
                  />
                </div>

                {/* STATUS + PRIORITY */}
                <div className="grid grid-cols-2 gap-3">
                  {/* STATUS */}
                  <div>
                    <label className="text-sm font-medium text-gray-300">
                      Status
                    </label>

                    <select
                      name="status"
                      value={formData.status}
                      onChange={handleChange}
                      className="mt-2 h-10 w-full cursor-pointer rounded-md border border-[#2b2c31] bg-[#111318] px-3 text-sm text-gray-300 outline-none focus:border-[#ADC6FF]"
                    >
                      <option value="todo">To Do</option>

                      <option value="in-progress">In Progress</option>

                      <option value="completed">Completed</option>
                    </select>
                  </div>

                  {/* PRIORITY */}
                  <div>
                    <label className="text-sm font-medium text-gray-300">
                      Priority
                    </label>

                    <select
                      name="priority"
                      value={formData.priority}
                      onChange={handleChange}
                      className="mt-2 h-10 w-full cursor-pointer rounded-md border border-[#2b2c31] bg-[#111318] px-3 text-sm text-gray-300 outline-none focus:border-[#ADC6FF]"
                    >
                      <option value="low">Low</option>

                      <option value="medium">Medium</option>

                      <option value="high">High</option>
                    </select>
                  </div>
                </div>

                {/* DUE DATE */}
                <div>
                  <label className="text-sm font-medium text-gray-300">
                    Due Date
                  </label>

                  <div className="relative mt-2">
                    <CalendarDays
                      size={16}
                      className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
                    />

                    <input
                      type="date"
                      name="dueDate"
                      value={formData.dueDate}
                      onChange={handleChange}
                      className="h-10 w-full rounded-md border border-[#2b2c31] bg-[#111318] pl-9 pr-3 text-sm text-gray-300 outline-none focus:border-[#ADC6FF]"
                    />
                  </div>
                </div>
              </div>

              {/* FOOTER */}
              <div className="mt-6 flex justify-end gap-2 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setShowEditModal(false)}
                  className="h-9 rounded-md border border-[#2b2c31] px-4 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="flex h-9 items-center gap-2 rounded-md bg-[#ADC6FF] px-4 text-sm font-medium text-black transition hover:opacity-90"
                >
                  <Save size={15} />
                  Save Changes
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default TaskDetails;
