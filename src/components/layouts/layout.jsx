// Layout.jsx — ta coquille actuelle d'App.jsx, déplacée ici
import { Outlet } from "react-router";
import { useAuth } from "../../hooks/useAuth";
import Navbar from "./navbar";
import NavbarOut from "./navbarOut";

function Layout() {
  const { user } = useAuth();
  return (
    <div className="bg-blue-50">
      <header>{user ? <Navbar /> : <NavbarOut />}</header>
      <main><Outlet /></main>
      <footer className="text-center text-blue-900">By Samuel  </footer>
    </div>
  );
}
export default Layout;