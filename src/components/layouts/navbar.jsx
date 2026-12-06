import { Link  } from "react-router";
import ThemeToggle from "./themeToggle";
function Navbar() {
    return (
        <nav className="flex justify-between items-center gap-12 bg-VIOLET-600 px-5 py-5 text-xs font-semibold uppercase tracking-wide text-blue-800 sticky top-0 ">
            <div>
                <Link to="/">Logo</Link>
            </div>
            <div className="flex gap-12 p-4">
                <Link to="/dashboard">Dashboard</Link>
                <Link to="/stats" >Stats</Link>
                <Link to="/history">History</Link>
                <Link to="/about">About</Link>
                <Link to="/profil">Profil</Link>
            </div>
            <ThemeToggle/>
        </nav>
    );
}
export default Navbar;