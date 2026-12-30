import React, { useState, useEffect } from "react";
import { useLocation } from "react-router-dom";
import { Menu, X } from "lucide-react";
import Brand from "./Brand";
import Navigation from "./Navigation";
import BookButton from "../BookButton";

export default function Header() {
  const [open, setOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setOpen(false), [location]);
  return (
    <header
      onKeyDown={(event) => {
        if (event.key === "Escape") setOpen(false);
      }}
    >
      <div className="wrap flex justify-between items-center">
        <Brand />
        <nav
          aria-label="Main"
          id="navigation"
          className={open ? "expanded" : ""}
        >
          <Navigation />
        </nav>
        <BookButton />
        <button
          aria-controls="navigation"
          aria-expanded={open}
          aria-label="Navigation"
          className="toggle"
          onClick={() => setOpen(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
    </header>
  );
}
