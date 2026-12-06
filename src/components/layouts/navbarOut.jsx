import { Link,  } from "react-router";
import ThemeToggle from "./themeToggle";

function NavbarOut() {
    return (
        <nav className="flex justify-between items-center gap-12 bg-blue-100 px-5 py-5 text-xs font-semibold uppercase tracking-wide text-blue-800 sticky top-0 ">
            <div>
                <Link to="/">Logo</Link>
            </div>
            <div className="flex gap-12 p-4">
                <Link to="/">Home</Link>
                <Link to="/about" >About</Link>
                <Link to="/login">Login</Link>
                <Link to="/register">Register</Link>
            </div>
            <ThemeToggle/>
        </nav>
    );
}
export default NavbarOut;