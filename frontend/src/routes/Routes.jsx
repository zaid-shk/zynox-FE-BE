import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import SignIn from "../pages/signIn/SignIn";
import Signup from "../pages/signUp/Signup";
import Landing from "../pages/landing/Landing";

const DashboardMain = lazy(() => import("../pages/dashboard/Dashboard"));
const Projects = lazy(() => import("../pages/dashboard/components/Projects"));
const Overview = lazy(() => import("../pages/dashboard/components/Overview"));
const Task = lazy(() => import("../pages/dashboard/components/Task"));
const Setting = lazy(() => import("../pages/dashboard/components/Setting"));
const ProjectDetails = lazy(
  () => import("../pages/dashboard/components/ProjectDetails"),
);
const TaskDetails = lazy(
  () => import("../pages/dashboard/components/TaskDetails"),
);
import ProtectedRoute from "./ProtectedRoute";
import PublicRoute from "./PublicRoute";

const Routess = () => {
  return (
    <div>
      <Suspense fallback={<div>Loading ...</div>}>
        <Routes>
          <Route element={<PublicRoute />}>
            <Route path="/login" element={<SignIn />} />
            <Route path="/register" element={<Signup />} />
          </Route>

          <Route path="/" element={<Landing />} />
          <Route element={<ProtectedRoute />}>
            <Route path="/dashboard" element={<DashboardMain />}>
              <Route index element={<Overview />} />
              <Route path="projects" element={<Projects />} />
              <Route path="projects/:projectId" element={<ProjectDetails />} />
              <Route path="tasks" element={<Task />} />
              <Route path="tasks/:taskId" element={<TaskDetails />} />
              <Route path="setting" element={<Setting />} />
            </Route>
          </Route>
        </Routes>
      </Suspense>
    </div>
  );
};

export default Routess;