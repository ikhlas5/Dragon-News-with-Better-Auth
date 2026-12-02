"use client";

import { useTheme } from "next-themes";
import { MdDarkMode, MdSunny } from "react-icons/md";

export const ThemeSwitch=()=> {
  const { theme, setTheme } = useTheme();

  return (
    <button onClick={() => setTheme(theme ===  "dark" ? "light" : "dark")}>
        {theme === "dark" ? <MdSunny/> : <MdDarkMode/>}
    </button>
  );
}