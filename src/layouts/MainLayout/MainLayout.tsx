import { Outlet } from "react-router";
import "./MainLayout.css";

function MainLayout() {
  return (
    <>
      <main className="main">
        <Outlet />
      </main>
    </>
  );
}

export default MainLayout;
