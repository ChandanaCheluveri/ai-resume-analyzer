import { Button } from "@/components/ui/button";

import {
  useContext,
} from "react";

import {
  ThemeContext,
} from "../context/ThemeContext";

function Navbar() {

  const {
    theme,
    toggleTheme,
  } = useContext(ThemeContext);

  return (
    <nav className="flex items-center justify-between p-4 bg-black text-white shadow-lg">

      <h1 className="text-2xl font-bold">
        AI Resume Analyzer 🚀
      </h1>

      <Button
        variant="secondary"
        onClick={toggleTheme}
      >
        {theme === "light"
          ? " Dark"
          : " Light"}
      </Button>

    </nav>
  );
}

export default Navbar;