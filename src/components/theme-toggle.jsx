import { useTheme } from "./theme-provider";

export function ThemeToggle() {
  const { theme, setTheme } = useTheme();

  const toggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  return (
    <button onClick={toggle} className="p-2 border rounded">
      {theme === "dark" ? "☀️ Claro" : "🌙 Oscuro"}
    </button>
  );
}