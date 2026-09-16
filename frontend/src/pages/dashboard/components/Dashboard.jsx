import React from "react";
import Navbar from "../../../layout/Navbar";
import { Outlet } from "react-router";

const Dashboard = () => {
  return (
    <div className="h-screen overflow-hidden">
      <div className="relative h-16">
        <div className="absolute inset-0 z-50">
          <Navbar />
        </div>
      </div>

      <main className="h-[calc(100vh-64px)] overflow-y-auto pb-10">
        <Outlet />
      </main>
    </div>
  );
};

export default Dashboard;
