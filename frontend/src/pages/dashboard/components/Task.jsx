import React, { useEffect, useState } from "react";
import {
  Search,
  ListFilter,
  Plus,
  Check,
  Clock3,
  CircleAlert,
  MoreHorizontal,
  CalendarDays,
} from "lucide-react";
import { useNavigate } from "react-router";
import { useProjects, useTasks } from "../../../hooks/redux";
import { completeTaskApi, createTaskApi } from "../../../api/Tasks";
import { useDispatch } from "react-redux";
import { addTask, setTasks, updateTask } from "../../../redux/slices/taskSlice";

const Task = () => {
  const [checkedTasks, setCheckedTasks] = useState([]);
  const [filter, setFilter] = useState("all");
  const [search, setSearch] = useState("");
  const [isCreateTaskOpen, setIsCreateTaskOpen] = useState(false);
  const projects = useProjects();;
  const [taskForm, setTaskForm] = useState({
    title: "",
    description: "",
    priority: "medium",
    dueDate: "",
    status: "todo",
    projects: "",
  });

  const [openStatusTask, setOpenStatusTask] = useState(null);

  // Local status changes
  const [localStatuses, setLocalStatuses] = useState({});

  const navigate = useNavigate();
  const dispatch = useDispatch();

  const tasks = useTasks();

  console.log(tasks);

  // ------------------------------------------------
  // Status Config
  // ------------------------------------------------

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

  // ------------------------------------------------
  // Priority Config
  // ------------------------------------------------

  const priorityConfig = {
    high: "text-red-400 bg-red-500/10",
    medium: "text-yellow-400 bg-yellow-500/10",
    low: "text-blue-400 bg-blue-500/10",
  };

  // ------------------------------------------------
  // Get Current Status
  // ------------------------------------------------

  const getTaskStatus = (task) => {
    return localStatuses[task._id] || task.status || "todo";
  };

  // ------------------------------------------------
  // Change Status
  // ------------------------------------------------

  const changeStatus = async (taskId, newStatus) => {
    const updateStatus = await completeTaskApi(taskId, newStatus);
    console.log(updateStatus.data.taskstatus);
    dispatch(updateTask(updateStatus.data.taskstatus));

    setLocalStatuses((prev) => ({
      ...prev,
      [taskId]: newStatus,
    }));

    // Dropdown close
    setOpenStatusTask(null);

    // Baad me yaha API connect kar lena
    console.log("Change status:", taskId, newStatus);
  };

  // ------------------------------------------------
  // Close Dropdown on Outside Click
  // ------------------------------------------------

  useEffect(() => {
    const handleClickOutside = () => {
      setOpenStatusTask(null);
    };

    if (openStatusTask) {
      document.addEventListener("click", handleClickOutside);
    }

    return () => {
      document.removeEventListener("click", handleClickOutside);
    };
  }, [openStatusTask]);

  // ------------------------------------------------
  // Filter Tasks
  // ------------------------------------------------

  const filteredTasks = tasks.filter((task) => {
    const currentStatus = getTaskStatus(task);

    const matchesFilter = filter === "all" || currentStatus === filter;

    const matchesSearch = task.title
      .toLowerCase()
      .includes(search.toLowerCase());

    return matchesFilter && matchesSearch;
  });

  return (
    <div className="min-h-full px-4 py-5 pb-20 sm:px-6 sm:py-6 md:px-8 lg:px-10 lg:py-8">
      {/* ================================================= */}
      {/* HEADER */}
      {/* ================================================= */}

      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <h2 className="text-2xl font-semibold text-white sm:text-3xl">
            Tasks
          </h2>

          <p className="mt-1 text-sm text-gray-400 sm:text-base">
            Manage and track your tasks across projects
          </p>
        </div>

        <button
          type="button"
          onClick={() => setIsCreateTaskOpen(true)}
          className="flex h-9 items-center justify-center gap-2 rounded-md bg-[#ADC6FF] px-4 text-sm font-medium text-black transition hover:opacity-90"
        >
          <Plus size={17} />
          New Task
        </button>
      </div>
      {/* CREATE TASK MODAL */}
      {isCreateTaskOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 px-4 backdrop-blur-sm">
          <div className="w-full max-w-lg rounded-xl border border-white/10 bg-[#1b1d26] p-5 shadow-2xl sm:p-6">
            {/* HEADER */}
            <div className="mb-5 flex items-center justify-between">
              <div>
                <h2 className="text-xl font-semibold text-white">
                  Create New Task
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Add a new task to your workspace
                </p>
              </div>

              <button
                type="button"
                onClick={() => setIsCreateTaskOpen(false)}
                className="rounded-md p-2 text-gray-400 transition hover:bg-white/5 hover:text-white"
              >
                ✕
              </button>
            </div>

            {/* FORM */}
            <form
              onSubmit={async (e) => {
                e.preventDefault();

                console.log("New Task:", taskForm);
                const createTask = await createTaskApi(taskForm);
                console.log(createTask.data.task);
                dispatch(addTask(createTask.data.task));
                setIsCreateTaskOpen(false)

                // Yaha baad mein API connect kar lena
              }}
              className="space-y-4"
            >
              {/* PROJECT */}
              <div>
                <label className="mb-1.5 block text-sm text-gray-300">
                  Select Project
                </label>

                <select
                  value={taskForm.projects}
                  onChange={(e) =>
                    setTaskForm({
                      ...taskForm,
                      projects: e.target.value,
                    })
                  }
                  required
                  className="w-full rounded-md border border-[#2b2c31] bg-[#15181e] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-[#ADC6FF]"
                >
                  <option value="">Choose a project</option>

                  {Array.isArray(projects) &&
                    projects.map((project) => (
                      <option key={project._id} value={project._id}>
                        {project.projectName || project.title}
                      </option>
                    ))}
                </select>
              </div>
              {/* TITLE */}
              <div>
                <label className="mb-1.5 block text-sm text-gray-300">
                  Task Title
                </label>

                <input
                  type="text"
                  placeholder="e.g. Design login page"
                  value={taskForm.title}
                  onChange={(e) =>
                    setTaskForm({
                      ...taskForm,
                      title: e.target.value,
                    })
                  }
                  required
                  className="w-full rounded-md border border-[#2b2c31] bg-[#15181e] px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#ADC6FF]"
                />
              </div>

              {/* DESCRIPTION */}
              <div>
                <label className="mb-1.5 block text-sm text-gray-300">
                  Description
                </label>

                <textarea
                  rows={3}
                  placeholder="Describe your task..."
                  value={taskForm.description}
                  onChange={(e) =>
                    setTaskForm({
                      ...taskForm,
                      description: e.target.value,
                    })
                  }
                  className="w-full resize-none rounded-md border border-[#2b2c31] bg-[#15181e] px-3 py-2.5 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#ADC6FF]"
                />
              </div>
              {/* STATUS */}
              <div>
                <label className="mb-1.5 block text-sm text-gray-300">
                  Status
                </label>

                <select
                  value={taskForm.status}
                  onChange={(e) =>
                    setTaskForm({
                      ...taskForm,
                      status: e.target.value,
                    })
                  }
                  className="w-full rounded-md border border-[#2b2c31] bg-[#15181e] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-[#ADC6FF]"
                >
                  <option value="todo">To Do</option>
                  <option value="in-progress">In Progress</option>
                  <option value="completed">Completed</option>
                </select>
              </div>

              {/* PRIORITY + DUE DATE */}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {/* PRIORITY */}
                <div>
                  <label className="mb-1.5 block text-sm text-gray-300">
                    Priority
                  </label>

                  <select
                    value={taskForm.priority}
                    onChange={(e) =>
                      setTaskForm({
                        ...taskForm,
                        priority: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-[#2b2c31] bg-[#15181e] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-[#ADC6FF]"
                  >
                    <option value="low">Low</option>
                    <option value="medium">Medium</option>
                    <option value="high">High</option>
                  </select>
                </div>

                {/* DUE DATE */}
                <div>
                  <label className="mb-1.5 block text-sm text-gray-300">
                    Due Date
                  </label>

                  <input
                    type="date"
                    value={taskForm.dueDate}
                    onChange={(e) =>
                      setTaskForm({
                        ...taskForm,
                        dueDate: e.target.value,
                      })
                    }
                    className="w-full rounded-md border border-[#2b2c31] bg-[#15181e] px-3 py-2.5 text-sm text-gray-300 outline-none focus:border-[#ADC6FF]"
                  />
                </div>
              </div>

              {/* ACTIONS */}
              <div className="flex justify-end gap-3 border-t border-white/10 pt-4">
                <button
                  type="button"
                  onClick={() => setIsCreateTaskOpen(false)}
                  className="rounded-md px-4 py-2 text-sm text-gray-400 transition hover:bg-white/5 hover:text-white"
                >
                  Cancel
                </button>

                <button
                  type="submit"
                  className="rounded-md bg-[#ADC6FF] px-4 py-2 text-sm font-medium text-black transition hover:opacity-90"
                >
                  Create Task
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* ================================================= */}
      {/* STATS */}
      {/* ================================================= */}

      <div className="mt-6 grid grid-cols-2 gap-3 sm:grid-cols-4">
        <div className="rounded-xl border border-white/10 bg-[#15181e] p-4">
          <p className="text-xs text-gray-500">Total Tasks</p>

          <p className="mt-1 text-2xl font-semibold text-white">
            {tasks.length}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#15181e] p-4">
          <p className="text-xs text-gray-500">To Do</p>

          <p className="mt-1 text-2xl font-semibold text-white">
            {tasks.filter((task) => getTaskStatus(task) === "todo").length}
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#15181e] p-4">
          <p className="text-xs text-gray-500">In Progress</p>

          <p className="mt-1 text-2xl font-semibold text-white">
            {
              tasks.filter((task) => getTaskStatus(task) === "in-progress")
                .length
            }
          </p>
        </div>

        <div className="rounded-xl border border-white/10 bg-[#15181e] p-4">
          <p className="text-xs text-gray-500">Completed</p>

          <p className="mt-1 text-2xl font-semibold text-white">
            {tasks.filter((task) => getTaskStatus(task) === "completed").length}
          </p>
        </div>
      </div>

      {/* ================================================= */}
      {/* TOOLBAR */}
      {/* ================================================= */}

      <div className="mt-6 flex flex-col gap-3 sm:flex-row">
        {/* Search */}

        <div className="relative flex-1">
          <Search
            size={17}
            className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-500"
          />

          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search tasks..."
            className="h-10 w-full rounded-md border border-[#2b2c31] bg-[#15181e] pl-9 pr-3 text-sm text-white outline-none placeholder:text-gray-600 focus:border-[#ADC6FF]"
          />
        </div>

        {/* Filter */}

        <div className="relative">
          <select
            value={filter}
            onChange={(e) => setFilter(e.target.value)}
            className="h-10 w-full cursor-pointer appearance-none rounded-md border border-[#2b2c31] bg-[#15181e] px-3 pr-9 text-sm text-gray-300 outline-none focus:border-[#ADC6FF] sm:w-44"
          >
            <option value="all">All Tasks</option>

            <option value="todo">To Do</option>

            <option value="in-progress">In Progress</option>

            <option value="completed">Completed</option>
          </select>

          <ListFilter
            size={16}
            className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
          />
        </div>
      </div>

      {/* ================================================= */}
      {/* TASK LIST */}
      {/* ================================================= */}

      <div className="mt-5 space-y-3">
        {filteredTasks.length === 0 ? (
          <div className="flex min-h-[250px] items-center justify-center rounded-xl border border-dashed border-[#2b2c31] bg-[#15181e]">
            <div className="text-center">
              <CircleAlert size={28} className="mx-auto text-gray-600" />

              <h3 className="mt-3 font-medium text-white">No tasks found</h3>

              <p className="mt-1 text-sm text-gray-500">
                Try changing your search or filter.
              </p>
            </div>
          </div>
        ) : (
          filteredTasks.map((task) => {
            const taskStatus = getTaskStatus(task);

            const currentStatus = statusConfig[taskStatus] || statusConfig.todo;

            const StatusIcon = currentStatus.icon;

            return (
              <div
                key={task._id}
                className="group rounded-xl border border-white/10 bg-[#15181e] p-4 transition hover:border-white/20"
                onClick={() => navigate(`/dashboard/tasks/${task._id}`)}
              >
                <div className="flex items-start gap-3">
                  {/* ================================================= */}
                  {/* CHECKBOX */}
                  {/* ================================================= */}

                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();

                      setCheckedTasks((prev) =>
                        prev.includes(task._id)
                          ? prev.filter((id) => id !== task._id)
                          : [...prev, task._id],
                      );
                    }}
                    className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border transition ${
                      taskStatus === "completed" ||
                      checkedTasks.includes(task._id)
                        ? "border-green-400 bg-green-400 text-black"
                        : "border-gray-600 hover:border-[#ADC6FF]"
                    }`}
                  >
                    {(taskStatus === "completed" ||
                      checkedTasks.includes(task._id)) && (
                      <Check size={12} strokeWidth={3} />
                    )}
                  </button>

                  {/* ================================================= */}
                  {/* CONTENT */}
                  {/* ================================================= */}

                  <div className="min-w-0 flex-1">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0">
                        <h3
                          className={`font-medium ${
                            taskStatus === "completed"
                              ? "text-gray-500 line-through"
                              : "text-white"
                          }`}
                        >
                          {task.title}
                        </h3>

                        <p className="mt-1 line-clamp-1 text-sm text-gray-500">
                          {task.description}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                        }}
                        className="hidden shrink-0 rounded-md p-1.5 text-gray-500 hover:bg-white/5 hover:text-white sm:block"
                      >
                        <MoreHorizontal size={18} />
                      </button>
                    </div>

                    {/* ================================================= */}
                    {/* META */}
                    {/* ================================================= */}

                    <div className="mt-4 flex flex-wrap items-center gap-2">
                      {/* ================================================= */}
                      {/* STATUS DROPDOWN */}
                      {/* ================================================= */}

                      <div className="relative">
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();

                            setOpenStatusTask((prev) =>
                              prev === task._id ? null : task._id,
                            );
                          }}
                          className={`flex items-center gap-1.5 rounded-md px-2.5 py-1 text-xs font-medium transition hover:opacity-80 ${currentStatus.className}`}
                        >
                          <StatusIcon size={13} />

                          {currentStatus.label}

                          <svg
                            width="12"
                            height="12"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            className="ml-0.5"
                          >
                            <path d="m6 9 6 6 6-6" />
                          </svg>
                        </button>

                        {/* STATUS MENU */}

                        {openStatusTask === task._id && (
                          <div
                            className="absolute left-0 top-full z-50 mt-1 w-36 overflow-hidden rounded-lg border border-white/10 bg-[#15181e] p-1 shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                          >
                            {/* TODO */}

                            <button
                              type="button"
                              onClick={() => changeStatus(task._id, "todo")}
                              className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs transition ${
                                taskStatus === "todo"
                                  ? "bg-white/5 text-white"
                                  : "text-gray-400 hover:bg-white/5 hover:text-white"
                              }`}
                            >
                              <Clock3 size={13} />
                              To Do
                            </button>

                            {/* IN PROGRESS */}

                            <button
                              type="button"
                              onClick={() =>
                                changeStatus(task._id, "in-progress")
                              }
                              className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs transition ${
                                taskStatus === "in-progress"
                                  ? "bg-white/5 text-white"
                                  : "text-gray-400 hover:bg-white/5 hover:text-white"
                              }`}
                            >
                              <Clock3 size={13} />
                              In Progress
                            </button>

                            {/* COMPLETED */}

                            <button
                              type="button"
                              onClick={() =>
                                changeStatus(task._id, "completed")
                              }
                              className={`flex w-full items-center gap-2 rounded-md px-2.5 py-2 text-left text-xs transition ${
                                taskStatus === "completed"
                                  ? "bg-white/5 text-white"
                                  : "text-gray-400 hover:bg-white/5 hover:text-white"
                              }`}
                            >
                              <Check size={13} />
                              Completed
                            </button>
                          </div>
                        )}
                      </div>

                      {/* ================================================= */}
                      {/* PRIORITY */}
                      {/* ================================================= */}

                      <span
                        className={`rounded-md px-2.5 py-1 text-xs font-medium capitalize ${
                          priorityConfig[task.priority]
                        }`}
                      >
                        {task.priority}
                      </span>

                      {/* ================================================= */}
                      {/* PROJECT */}
                      {/* ================================================= */}

                      <span className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-gray-400">
                        {task.project?.projectName}
                      </span>

                      {/* ================================================= */}
                      {/* DATE */}
                      {/* ================================================= */}

                      <span className="flex items-center gap-1.5 text-xs text-gray-500">
                        <CalendarDays size={13} />

                        {task.dueDate || "No due date"}
                      </span>

                      {/* ================================================= */}
                      {/* ASSIGNEE */}
                      {/* ================================================= */}

                      <span className="ml-auto flex h-7 w-7 items-center justify-center rounded-full bg-[#ADC6FF] text-[10px] font-semibold text-black">
                        {task.assignee}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })
        )}
      </div>
    </div>
  );
};

export default Task;
