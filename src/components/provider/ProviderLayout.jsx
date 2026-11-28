import { Outlet } from "react-router-dom";

export default function ProviderLayout() {
  return (
    <div>
      {/* TODO: Build Provider Sidebar & Topbar here */}
      <Outlet />
    </div>
  );
}