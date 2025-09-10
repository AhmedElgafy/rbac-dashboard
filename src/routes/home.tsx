import { Navigate } from "react-router";
import Dashboard from "./dashboard";

export default function Home() {
  return <Navigate to={"/dashboard"} />;
}
