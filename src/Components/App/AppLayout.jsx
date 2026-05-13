import Navbar from "./Navbar";
import Topbar from "./Topbar";
import { Outlet } from "react-router-dom";
const AppLayout = () => {
  return (
    <div className="h-screen w-full bg-black relative flex ">
      <Navbar />
      <div className="flex flex-col flex-1 h-full">
        <Topbar />

        <main className="border-l border-t   flex-1 border-[#29292D] 11 relative">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default AppLayout;
