import { useState, useEffect } from "react";

export function useTheme() {
  const [theme, setTheme] = useState(() => {
    return localStorage.getItem("weatherly-theme") || "light";
  });

  useEffect(() => {
    localStorage.setItem("weatherly-theme", theme);
  }, [theme]);

  return [theme, setTheme];
}