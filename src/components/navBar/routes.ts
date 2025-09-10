interface RouteI {
  label: string;
  href: string;
}
export const Routes: RouteI[] = [
  { href: "/dashboard", label: "Dashboard" },
  { href: "/users", label: "Users" },
  { href: "/clients", label: "Clients" },
];
