import { Navigate, Outlet } from "react-router";
import NavBar from "../components/navBar/navBar";
import Header from "../components/header/header";

function Layout() {
  if (!localStorage.getItem("token")) {
    return <Navigate to={"/login"} />;
  }
  return (
    <div className="grid grid-cols-[1fr_3fr] grid-rows-7 *:rounded-lg *:border-gray-400 *:border-[.5px] h-screen gap-2 p-3">
      <div className=" col-span-1 row-span-9">
        <NavBar />
      </div>
      <div className="  col-span-1 ">
        <Header />
      </div>
      <div className="row-span-8 p-4 overflow-y-auto">
        <Outlet />
      </div>
    </div>
  );
}

export default Layout;
