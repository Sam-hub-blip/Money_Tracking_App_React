import { useTheme } from "../../hooks/useTheme";

function ThemeToggle() {
    const { theme, toggleTheme } = useTheme();

    return (
            <button type="button" onClick={toggleTheme}
            className="h-10 w-10 rounded-lg border border-blue-200 bg-white hover:bg-blue-100 dark:border-slate-600 dark:bg-slate-900 "> {theme === "dark" ? "☀️" : "🌙"}</button>
        
    );
}
export default ThemeToggle;
