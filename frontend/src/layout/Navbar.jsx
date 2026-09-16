import React, { useState } from "react";
import { Search, RotateCcwClock, Bell } from "lucide-react";
import { useUser, useProjects, useTasks } from "../hooks/redux";
import { useNavigate } from "react-router";

const Navbar = () => {
  const { avatar } = useUser();
  const projects = useProjects();
  const tasks = useTasks();
  const navigate = useNavigate();

  const [searchQuery, setSearchQuery] = useState("");
  console.log(projects, tasks);

  // Search Results
  const searchResults = [
    ...(Array.isArray(projects) ? projects : []).map((project) => ({
      id: project._id,
      title: project.projectName || project.title,
      type: "Project",
    })),

    ...(Array.isArray(tasks) ? tasks : []).map((task) => ({
      id: task._id,
      title: task.taskName || task.title || task.name,
      type: "Task",
    })),
  ].filter((item) =>
    item.title?.toLowerCase().includes(searchQuery.toLowerCase()),
  );
  const showResults = searchQuery.trim().length > 0;

  return (
    <header className="flex items-center justify-between gap-3 border-b-2 border-[#2b2c31] px-3 py-3">
      {/* Left */}
      <div className="flex min-w-0 flex-1 items-center gap-5">
        {/* Search */}
        <div className="relative w-full max-w-sm">
          <Search
            size={17}
            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-gray-400"
          />

          <input
            type="text"
            name="search"
            id="search"
            placeholder="Search tasks, projects..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full rounded-md border border-[#2b2c31] bg-[#15181e] px-2.5 py-2 pr-9 text-xs tracking-wider text-white outline-none placeholder:text-gray-500 focus:border-[#ADC6FF]"
          />

          {/* Search Results Dropdown */}
          {showResults && (
            <div className="absolute left-0 top-11 z-50 max-h-80 w-full overflow-y-auto rounded-lg border border-[#2b2c31] bg-[#1b1d26] p-2 shadow-xl">
              {searchResults.length > 0 ? (
                <div className="flex flex-col gap-1">
                  {searchResults.map((item, index) => (
                    <div
                      key={`${item.type}-${item.id}`}
                      onClick={() => {
                        if (item.type === "Task") {
                          navigate(`/dashboard/task/${item.id}`);
                        }

                        setSearchQuery("");
                      }}
                      className="flex cursor-pointer items-center justify-between rounded-md px-3 py-2.5 transition hover:bg-white/5"
                    >
                      <div className="min-w-0">
                        <p className="truncate text-sm text-gray-200">
                          {item.title}
                        </p>
                      </div>

                      <span className="ml-2 shrink-0 rounded bg-[#ADC6FF]/10 px-2 py-1 text-[10px] text-[#ADC6FF]">
                        {item.type}
                      </span>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="px-3 py-3 text-center text-xs text-gray-500">
                  No results found
                </p>
              )}
            </div>
          )}
        </div>

        {/* Links - desktop only */}
        <div className="hidden items-center gap-5 md:flex">
          <h3 className="cursor-pointer text-sm text-gray-400 hover:text-white">
            Changelog
          </h3>

          <h3 className="cursor-pointer text-sm text-gray-400 hover:text-white">
            API
          </h3>
        </div>
      </div>

      {/* Right */}
      <div className="flex shrink-0 items-center gap-2">
        {/* Upgrade */}
        <div className="hidden cursor-pointer items-center justify-center rounded-lg bg-[#32353C] px-2 py-1 text-xs text-[#ADC6FF] sm:flex">
          Upgrade
        </div>

        {/* Actions */}
        <div className="flex items-center gap-3 border-x-2 border-[#2b2c31] px-3">
          <Bell
            size={18}
            className="cursor-pointer text-gray-400 hover:text-white"
          />

          <RotateCcwClock
            size={18}
            className="cursor-pointer text-gray-400 hover:text-white"
          />
        </div>

        {/* Avatar */}
        <img
          className="h-8 w-8 cursor-pointer rounded-full object-cover object-center"
          src={avatar}
          alt="Profile"
        />
      </div>
    </header>
  );
};

export default Navbar;
