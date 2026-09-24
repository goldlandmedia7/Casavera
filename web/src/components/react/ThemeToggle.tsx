import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    // Read from data-theme set by the blocking script in Layout.astro
    const currentTheme = document.documentElement.getAttribute("data-theme") as "dark" | "light" | null;
    if (currentTheme) {
      setTheme(currentTheme);
    }
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === "dark" ? "light" : "dark";
    setTheme(newTheme);
    document.documentElement.setAttribute("data-theme", newTheme);
    localStorage.setItem("theme", newTheme);
  };

  return (
    <button
      onClick={toggleTheme}
      aria-label={`Switch to ${theme === "dark" ? "light" : "dark"} mode`}
      className="relative inline-flex h-8 w-16 items-center rounded-full border-2 border-line bg-ink-soft transition-colors focus:outline-none focus:ring-2 focus:ring-brass focus:ring-offset-2 focus:ring-offset-ink"
    >
      <span
        className={`absolute inset-0 flex h-full w-full items-center justify-between px-1.5 transition-opacity ${
          theme === "dark" ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="text-paper/50 text-[10px]">☼</span>
        <span className="text-paper text-xs mr-0.5">☽</span>
      </span>
      <span
        className={`absolute inset-0 flex h-full w-full items-center justify-between px-1.5 transition-opacity ${
          theme === "light" ? "opacity-100" : "opacity-0"
        }`}
      >
        <span className="text-ink text-[10px] ml-0.5">☼</span>
        <span className="text-ink/50 text-xs">☽</span>
      </span>
      
      <span
        className={`inline-block h-6 w-6 transform rounded-full bg-brass shadow-sm transition-transform ${
          theme === "light" ? "translate-x-1" : "translate-x-8"
        }`}
      />
    </button>
  );
}
