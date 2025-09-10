import { useEffect } from "react";
import { useAppDispatch, useAppSelector } from "../store/hooks";
import { fetchUsers } from "../store/userSlice";
import StatisticsItem from "../components/statistics/statisticsItem";
import { Button } from "../UIs/button";
import { useNavigate } from "react-router";

function Dashboard() {
  const {
    error: userError,
    loading: usersLoading,
    users,
  } = useAppSelector((state) => state.user);
  const user = useAppSelector((state) => state.authUser.user);
  const {
    clients,
    error: clientError,
    loading: clientLoading,
  } = useAppSelector((state) => state.clients);
  const navigator = useNavigate();

  return (
    <section className="p-4 space-y-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-[10rem] rounded-full overflow-hidden">
            <img className="object-cover" src={user?.photo} alt="user image" />
          </div>
          <div>
            <h1>Welcome, {user?.name}!</h1>
            <p>Here's summary of your application</p>
          </div>
        </div>
        <Button onClick={() => navigator("/editProfile")}>Edit profile</Button>
      </div>
      <div className="flex gap-4">
        {["Manager", "HR"].includes(user?.role || "") && (
          <StatisticsItem count={users.length} label="Users" />
        )}
        {["Manager", "Sales"].includes(user?.role || "") && (
          <StatisticsItem count={clients.length} label="Clients" />
        )}
      </div>
    </section>
  );
}

export default Dashboard;
