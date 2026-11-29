import { Outlet } from "react-router-dom";

export default function AdminLayout() {
  return (
    <div>
      {/* TODO: Build Admin Sidebar & Topbar here */}
      <Outlet />
    </div>
  );
}